import httpStatus from 'http-status';
import AppError from '../../errors/AppError';
import { IPurchaseReturn } from './purchaseReturnInterface';
import { PurchaseReturn } from './purchaseReturnModel';
import QueryBuilder from '../../builders/QueryBuilder';
import mongoose from 'mongoose';
import { Product } from '../product/product/productModel';
import { Purchase } from '../purchase/purchaseModel';

export const addPurchaseReturnService = async (data: IPurchaseReturn) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { products, purchase: purchaseId } = data;

    // 1. Update Stock for Returned Products
    for (const item of products) {
      const product = await Product.findById(item.product).session(session);

      if (!product) {
        throw new AppError(
          httpStatus.NOT_FOUND,
          `Product not found with ID ${item.product}`,
        );
      }

      const quantityToReduce = item.quantity;
      product.stock = (product.stock || 0) - quantityToReduce;

      if (product.stock < 0) {
        throw new AppError(
          httpStatus.BAD_REQUEST,
          `Insufficient stock for product ID: ${item.product}`,
        );
      }

      await product.save({ session });
    }

    // 2. Get Original Purchase Info
    const originalPurchase =
      await Purchase.findById(purchaseId).session(session);
    if (!originalPurchase) {
      throw new AppError(httpStatus.NOT_FOUND, 'Original purchase not found');
    }

    const {
      vat,
      vatType,
      discount,
      discountType,
      totalAmount: oldTotalAmount,
      paidAmount,
    } = originalPurchase;

    // 3. Calculate Return Subtotal
    const returnSubtotal = products.reduce((acc, item) => {
      return acc + item.returnRate * item.quantity;
    }, 0);

    // 4. Calculate VAT on return (same style as purchase)
    const returnVatAmount =
      vatType === 'percentage'
        ? (returnSubtotal * vat) / 100
        : (vat / oldTotalAmount) * returnSubtotal;

    // 5. Total with VAT
    const returnTotalWithVat = returnSubtotal + returnVatAmount;

    // 6. Calculate Discount on return
    const returnDiscountAmount =
      discountType === 'percentage'
        ? (returnTotalWithVat * discount) / 100
        : (discount / oldTotalAmount) * returnTotalWithVat;

    // 7. Final return amount
    const returnTotalAmount = returnTotalWithVat - returnDiscountAmount;

    // 8. Update original purchase
    const newTotalAmount = oldTotalAmount - returnTotalAmount;
    const newDueAmount = newTotalAmount - paidAmount;

    // Update `products.quantity` for returned items
    for (const item of products) {
      await Purchase.updateOne(
        { _id: purchaseId, 'products.product': item.product },
        {
          $inc: {
            'products.$.quantity': -item.quantity,
          },
        },
        { session },
      );
    }

    originalPurchase.totalAmount = parseFloat(
      Math.max(newTotalAmount, 0).toFixed(2),
    );
    originalPurchase.dueAmount = parseFloat(
      Math.max(newDueAmount, 0).toFixed(2),
    );

    await originalPurchase.save({ session });

    // 9. Create PurchaseReturn last, after all calculations
    const purchaseReturn = await PurchaseReturn.create(
      [
        {
          ...data,
          totalAmount: parseFloat(returnTotalAmount.toFixed(2)),
        },
      ],
      { session },
    );

    // 10. Commit transaction
    await session.commitTransaction();
    session.endSession();

    return purchaseReturn[0];
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};

export const getAllPurchaseReturnService = async (
  query: Record<string, unknown>,
) => {
  const result = new QueryBuilder(
    PurchaseReturn.find().populate('supplier'),
    query,
  )
    .sort()
    .paginate()
    .filter();

  const meta = await result.countTotal();
  const data = await result.modelQuery;

  return {
    meta,
    data,
  };
};

export const getSinglePurchaseReturnService = async (id: string) => {
  const result = await PurchaseReturn.findById(id).populate(
    'supplier purchase products.product',
    'invoice products.product products.quantity name address title purchasePrice sellingPrice stock',
  );
  return result;
};

export const updatePurchaseReturnService = async (
  id: string,
  data: IPurchaseReturn,
) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const oldReturn = await PurchaseReturn.findById(id).session(session);
    if (!oldReturn) {
      throw new AppError(httpStatus.NOT_FOUND, 'Purchase return not found');
    }

    const purchaseId = oldReturn.purchase;

    // Step 1: Revert previous return (stock and purchase quantity)
    for (const item of oldReturn.products) {
      const product = await Product.findById(item.product).session(session);
      if (product) {
        product.stock = (product.stock || 0) + item.quantity;
        await product.save({ session });
      }

      await Purchase.updateOne(
        { _id: purchaseId, 'products.product': item.product },
        {
          $inc: {
            'products.$.quantity': item.quantity,
          },
        },
        { session },
      );
    }

    // Step 2: Apply new return (deduct stock and purchase quantity)
    for (const item of data.products) {
      const product = await Product.findById(item.product).session(session);
      if (!product) {
        throw new AppError(
          httpStatus.NOT_FOUND,
          `Product not found with ID ${item.product}`,
        );
      }

      product.stock = (product.stock || 0) - item.quantity;
      if (product.stock < 0) {
        throw new AppError(
          httpStatus.BAD_REQUEST,
          `Insufficient stock for product ID: ${item.product}`,
        );
      }

      await product.save({ session });
    }

    // Step 3: Recalculate Purchase amounts
    const purchase = await Purchase.findById(purchaseId).session(session);
    if (!purchase) {
      throw new AppError(httpStatus.NOT_FOUND, 'Original purchase not found');
    }

    const {
      vat,
      vatType,
      discount,
      discountType,
      totalAmount: oldTotalAmount,
      paidAmount,
    } = purchase;

    const returnSubtotal = data.products.reduce((acc, item) => {
      return acc + item.returnRate * item.quantity;
    }, 0);

    const returnVatAmount =
      vatType === 'percentage'
        ? (returnSubtotal * vat) / 100
        : (vat / oldTotalAmount) * returnSubtotal;

    const returnTotalWithVat = returnSubtotal + returnVatAmount;

    const returnDiscountAmount =
      discountType === 'percentage'
        ? (returnTotalWithVat * discount) / 100
        : (discount / oldTotalAmount) * returnTotalWithVat;

    const oldReturnTotalAmount = oldReturn.totalAmount || 0;
    const returnTotalAmount = returnTotalWithVat - returnDiscountAmount;
    const returnFinalTotal = returnTotalAmount - oldReturnTotalAmount;
    const newTotalAmount = oldTotalAmount - returnFinalTotal;
    const newDueAmount = newTotalAmount - paidAmount;

    purchase.totalAmount = parseFloat(Math.max(newTotalAmount, 0).toFixed(2));
    purchase.dueAmount = parseFloat(Math.max(newDueAmount, 0).toFixed(2));

    await purchase.save({ session });

    for (const item of data.products) {
      await Purchase.updateOne(
        { _id: purchaseId, 'products.product': item.product },
        {
          $inc: {
            'products.$.quantity': -item.quantity,
          },
        },
        { session },
      );
    }

    // Step 4: Update PurchaseReturn document
    const result = await PurchaseReturn.findByIdAndUpdate(
      id,
      {
        ...data,
        totalAmount: parseFloat(returnTotalAmount.toFixed(2)),
      },
      {
        new: true,
        session,
      },
    );

    await session.commitTransaction();
    session.endSession();

    return result;
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};

export const deletePurchaseReturnService = async (returnId: string) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    // 1. Find existing return
    const purchaseReturn =
      await PurchaseReturn.findById(returnId).session(session);
    if (!purchaseReturn) {
      throw new AppError(httpStatus.NOT_FOUND, 'Purchase return not found');
    }

    const {
      products,
      purchase: purchaseId,
      totalAmount: returnTotalAmount,
    } = purchaseReturn;

    // 2. Restore stock for each returned product
    for (const item of products) {
      const product = await Product.findById(item.product).session(session);
      if (!product) {
        throw new AppError(
          httpStatus.NOT_FOUND,
          `Product not found: ${item.product}`,
        );
      }

      product.stock = (product.stock || 0) + item.quantity;
      await product.save({ session });
    }

    // 3. Restore purchase info
    const purchase = await Purchase.findById(purchaseId).session(session);
    if (!purchase) {
      throw new AppError(httpStatus.NOT_FOUND, 'Original purchase not found');
    }

    // 4. Increase quantity back in purchase products
    for (const item of products) {
      await Purchase.updateOne(
        { _id: purchaseId, 'products.product': item.product },
        {
          $inc: {
            'products.$.quantity': item.quantity,
          },
        },
        { session },
      );
    }

    // 5. Update totalAmount & dueAmount
    const newTotalAmount = purchase.totalAmount + returnTotalAmount;
    const newDueAmount = newTotalAmount - purchase.paidAmount;

    purchase.totalAmount = parseFloat(newTotalAmount.toFixed(2));
    purchase.dueAmount = parseFloat(Math.max(newDueAmount, 0).toFixed(2));
    await purchase.save({ session });

    // 6. Finally delete the purchase return
    await PurchaseReturn.findByIdAndDelete(returnId).session(session);

    // Commit transaction
    await session.commitTransaction();
    session.endSession();

    return { message: 'Purchase return deleted successfully' };
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};
