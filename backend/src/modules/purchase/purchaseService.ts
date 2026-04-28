import httpStatus from 'http-status';
import AppError from '../../errors/AppError';
import { IPurchase } from './purchaseInterface';
import { Purchase } from './purchaseModel';
import mongoose from 'mongoose';
import { Product } from '../product/product/productModel';
import QueryBuilder from '../../builders/QueryBuilder';
import { PaymentMethod } from '../accounts/paymentMethod/paymentMethodModel';
import { Transaction } from '../accounts/transaction/transactionModel';

export const addPurchaseService = async (data: IPurchase) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  const { products, vat, vatType, discount, discountType, paidAmount } = data;

  if (!products || !Array.isArray(products) || products.length === 0) {
    throw new AppError(httpStatus.BAD_REQUEST, 'Products are required!');
  }

  // Calculate products total
  const productsTotal = products.reduce((acc: number, item: any) => {
    return acc + item.purchasePrice * item.quantity;
  }, 0);

  // Calculate VAT
  const vatAmount =
    vatType === 'percentage' ? (productsTotal * vat) / 100 : vat;

  const totalAmountWithVat = productsTotal + vatAmount;

  // Calculate Discount
  const discountAmount =
    discountType === 'percentage'
      ? (totalAmountWithVat * discount) / 100
      : discount;

  // Final Total Amount
  const totalAmount = productsTotal + vatAmount - discountAmount;
  const dueAmount = totalAmount - paidAmount;

  // update product stock
  for (const item of products) {
    const product = await Product.findById(item.product).session(session);

    if (!product) {
      throw new AppError(
        httpStatus.NOT_FOUND,
        `Product not found: ${item?.productTitle}`,
      );
    }

    if (product?.variants && product?.variants?.length > 0) {
      if (!item?.sku) {
        throw new AppError(
          httpStatus.BAD_REQUEST,
          `SKU is required for product: ${item.productTitle}`,
        );
      }

      const variant = product?.variants?.find((v) => v.sku === item.sku);

      if (!variant) {
        throw new AppError(
          httpStatus.NOT_FOUND,
          `Variant not found: ${item?.sku} for product: ${item?.productTitle}`,
        );
      }

      // Stock update
      variant.stock = (variant.stock || 0) + item.quantity;
      product.stock = product?.variants?.reduce(
        (total, v) => total + (v.stock || 0),
        0,
      );
    } else {
      product.stock = (product.stock || 0) + item.quantity;
    }

    await product.save({ session });
  }

  // payment method balance update
  const paymentMethodFromDB = await PaymentMethod.findById(
    data.paymentMethod,
  ).session(session);

  if (!paymentMethodFromDB) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      'Payment method not found with this id!',
    );
  }

  paymentMethodFromDB.balance = (paymentMethodFromDB.balance || 0) - paidAmount;
  await paymentMethodFromDB.save({ session });

  // Create purchase
  const newPurchaseData = {
    ...data,
    totalAmount: parseFloat(totalAmount.toFixed(2)),
    dueAmount: parseFloat(dueAmount.toFixed(2)),
    invoice: Math.floor(Math.random() * 1000000),
  };

  const [createdPurchase] = await Purchase.create([newPurchaseData], {
    session,
  });

  // Create Transaction
  await Transaction.create(
    [
      {
        date: data?.date,
        refModel: 'Purchase',
        refId: createdPurchase?._id,
        paymentMethod: data?.paymentMethod,
        amount: paidAmount,
        type: 'debit',
        note: '',
      },
    ],
    { session },
  );

  await session.commitTransaction();
  session.endSession();

  return createdPurchase;
};

export const getAllPurchaseService = async (query: Record<string, unknown>) => {
  const result = new QueryBuilder(
    Purchase.find().populate(
      'supplier products.product paymentMethod',
      'name address title price',
    ),
    query,
  )
    .search(['invoice', 'supplier.name'])
    .filter()
    .sort()
    .paginate()
    .fields();

  const meta = await result.countTotal();
  const data = await result.modelQuery;

  return {
    meta,
    data,
  };
};

export const getSinglePurchaseService = async (id: string) => {
  const result = await Purchase.findById(id).populate(
    'supplier products.product paymentMethod',
  );
  return result;
};

export const updatePurchaseService = async (id: string, data: IPurchase) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const existingPurchase = await Purchase.findById(id).session(session);
    if (!existingPurchase)
      throw new AppError(httpStatus.NOT_FOUND, 'Purchase not found!');

    const {
      products,
      vat,
      vatType,
      discount,
      discountType,
      paidAmount,
      paymentMethod,
    } = data;

    if (!products || !Array.isArray(products) || products.length === 0) {
      throw new AppError(httpStatus.BAD_REQUEST, 'Products are required!');
    }

    // 1️⃣ Rollback stock from existing purchase
    for (const item of existingPurchase.products) {
      const product = await Product.findById(item.product).session(session);
      if (!product) continue;

      if (
        product.isVariant &&
        product.variants &&
        product.variants.length > 0 &&
        item.sku
      ) {
        const variant = product.variants.find((v) => v.sku === item.sku);
        if (variant) {
          variant.stock = (variant.stock || 0) - item.quantity;
          product.stock = product.variants.reduce(
            (total, v) => total + (v.stock || 0),
            0,
          );
        }
      } else {
        product.stock = (product.stock || 0) - item.quantity;
      }

      await product.save({ session });
    }

    // Rollback old payment method balance
    const oldPaymentMethod = await PaymentMethod.findById(
      existingPurchase.paymentMethod,
    ).session(session);

    if (oldPaymentMethod) {
      oldPaymentMethod.balance += existingPurchase.paidAmount;
      await oldPaymentMethod.save({ session });
    }

    // Delete existing transactions
    await Transaction.deleteMany(
      {
        refModel: 'Purchase',
        refId: id,
      },
      { session },
    );

    // 2️⃣ Calculate totals for new purchase
    const productsTotal = products.reduce(
      (acc: number, item: any) => acc + item.purchasePrice * item.quantity,
      0,
    );
    const vatAmount =
      vatType === 'percentage' ? (productsTotal * vat) / 100 : vat;
    const totalAmountWithVat = productsTotal + vatAmount;
    const discountAmount =
      discountType === 'percentage'
        ? (totalAmountWithVat * discount) / 100
        : discount;
    const totalAmount = productsTotal + vatAmount - discountAmount;
    const dueAmount = totalAmount - paidAmount;

    // 3️⃣ Update stock with new purchase data
    for (const item of products) {
      const product = await Product.findById(item.product).session(session);

      if (!product) {
        throw new AppError(
          httpStatus.NOT_FOUND,
          `Product not found: ${item.productTitle}`,
        );
      }

      if (
        product.isVariant &&
        product.variants &&
        product.variants.length > 0
      ) {
        if (!item.sku)
          throw new AppError(
            httpStatus.BAD_REQUEST,
            `SKU is required for product: ${item.productTitle}`,
          );

        const variant = product.variants.find((v) => v.sku === item.sku);
        if (!variant)
          throw new AppError(
            httpStatus.NOT_FOUND,
            `Variant not found: ${item.sku} for product: ${item.productTitle}`,
          );

        variant.stock = (variant.stock || 0) + item.quantity;
        product.stock = product.variants.reduce(
          (total, v) => total + (v.stock || 0),
          0,
        );
      } else {
        product.stock = (product.stock || 0) + item.quantity;
      }

      await product.save({ session });
    }

    // Update new payment method balance
    const newPaymentMethod =
      await PaymentMethod.findById(paymentMethod).session(session);

    if (!newPaymentMethod)
      throw new AppError(httpStatus.NOT_FOUND, 'Payment method not found!');

    newPaymentMethod.balance -= paidAmount;
    await newPaymentMethod.save({ session });

    // Create new transaction
    await Transaction.create(
      [
        {
          date: data?.date,
          refModel: 'Purchase',
          refId: existingPurchase?._id,
          paymentMethod: paymentMethod,
          amount: paidAmount,
          type: 'debit',
          note: '',
        },
      ],
      { session },
    );

    // 4️⃣ Update purchase
    const updatePurchaseData = {
      ...data,
      totalAmount: parseFloat(totalAmount.toFixed(2)),
      dueAmount: parseFloat(dueAmount.toFixed(2)),
    };

    const result = await Purchase.findByIdAndUpdate(id, updatePurchaseData, {
      new: true,
      session,
    });

    await session.commitTransaction();
    session.endSession();

    return result;
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};

export const deletePurchaseService = async (id: string) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  const isExist = await Purchase.findById(id).session(session);
  if (!isExist) throw new AppError(httpStatus.NOT_FOUND, 'Purchase not found!');

  const { products, paymentMethod, paidAmount } = isExist;

  for (const item of products) {
    const product = await Product.findById(item.product).session(session);

    if (!product) {
      throw new AppError(
        httpStatus.NOT_FOUND,
        `Product not found: ${item?.productTitle}`,
      );
    }

    if (product?.variants && product?.variants?.length > 0) {
      if (!item?.sku) {
        throw new AppError(
          httpStatus.BAD_REQUEST,
          `SKU is required for product: ${item.productTitle}`,
        );
      }

      const variant = product?.variants?.find((v) => v.sku === item.sku);

      if (!variant) {
        throw new AppError(
          httpStatus.NOT_FOUND,
          `Variant not found: ${item?.sku} for product: ${item?.productTitle}`,
        );
      }

      // Stock update
      variant.stock = (variant.stock || 0) - item.quantity;
      product.stock = product?.variants?.reduce(
        (total, v) => total - (v.stock || 0),
        0,
      );
    } else {
      product.stock = (product.stock || 0) - item.quantity;
    }

    await product.save({ session });
  }

  if (paymentMethod && paidAmount > 0) {
    const method = await PaymentMethod.findById(paymentMethod).session(session);

    if (!method) {
      throw new AppError(
        httpStatus.NOT_FOUND,
        `Payment Method not found for this purchase`,
      );
    }

    // Because money was reduced earlier — now we add it back
    method.balance = method.balance + paidAmount;

    await method.save({ session });
  }

  // Delete related transactions
  await Transaction.deleteMany(
    { refModel: 'Purchase', refId: id },
    { session },
  );

  // await Transaction.deleteMany(
  //   {
  //     refModel: 'Purchase',
  //     refId: existingPurchase._id,
  //   },
  //   { session },
  // );

  const result = await Purchase.findByIdAndDelete(id, { session });

  await session.commitTransaction();
  session.endSession();
  return result;
};

export const getAllSupplierDueReportService = async (
  query: Record<string, unknown>,
) => {
  const limit = Number(query.limit) || 10;
  const page = Number(query.page) || 1;
  const skip = (Number(page) - 1) * Number(limit) || 0;

  const totalRecords = await Purchase.aggregate([
    { $group: { _id: '$supplier' } },
    { $count: 'total' },
  ]);

  const total = totalRecords[0]?.total || 0;
  const totalPages = Math.ceil(total / Number(limit));

  const result = await Purchase.aggregate([
    {
      $group: {
        _id: '$supplier',
        totalPurchase: { $sum: '$totalAmount' },
        totalPaid: { $sum: '$paidAmount' },
        totalDue: { $sum: '$dueAmount' },
      },
    },
    {
      $lookup: {
        from: 'suppliers',
        localField: '_id',
        foreignField: '_id',
        as: 'supplierDetails',
      },
    },
    { $unwind: '$supplierDetails' },
    {
      $project: {
        supplier: '$supplierDetails',
        totalPurchase: 1,
        totalPaid: 1,
        totalDue: 1,
      },
    },
    { $skip: Number(skip) },
    { $limit: Number(limit) },
  ]);

  // If no result is found
  if (!result || result.length === 0) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      'No data found for this supplier.',
    );
  }

  return {
    meta: {
      page,
      limit,
      total,
      pages: totalPages,
    },
    data: result,
  };
};
