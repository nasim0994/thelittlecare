import mongoose from 'mongoose';
import { Customer } from '../customer/customerModel';
import { IOrder } from './orderInterface';
import { Order } from './orderModel';
import { Product } from '../product/product/productModel';
import QueryBuilder from '../../builders/QueryBuilder';
import AppError from '../../errors/AppError';
import httpStatus from 'http-status';
import { Coupon } from '../coupon/couponModel';
import { ManualPaymentHistory } from '../manualPaymentHistory/manualPaymentHistoryModel';
import { PaymentMethod } from '../accounts/paymentMethod/paymentMethodModel';
import { Transaction } from '../accounts/transaction/transactionModel';
import { sendEmail } from '../../utils/sendEmail';
import { sendSMSByMimSMS } from '../../utils/sendSMSByMimSMS';

async function updateStock(
  productId: string | mongoose.Types.ObjectId,
  quantity: number,
  sku?: string,
  session?: any,
  isRestore: boolean = false,
) {
  const product = await Product.findById(productId).session(session);
  if (!product) throw new Error('Product not found');

  const isBackOrderAllowed = product.isBackOrderable;

  // Handle main product stock
  if (isRestore) {
    product.stock += quantity;
  } else {
    if (!isBackOrderAllowed && product.stock < quantity) {
      throw new Error('Insufficient stock available');
    }
    product.stock -= quantity;
  }

  // Handle variant stock if exists
  if (product.isVariant && product.variants?.length) {
    if (!sku) throw new Error('SKU must be provided for variant stock update');

    const selectedVariant = product.variants.find((v) => v.sku === sku);
    if (!selectedVariant)
      throw new Error('Variant not found for the specified SKU');

    if (isRestore) {
      selectedVariant.stock += quantity;
    } else {
      if (!isBackOrderAllowed && selectedVariant.stock < quantity) {
        throw new Error('Insufficient stock available for the variant');
      }
      selectedVariant.stock -= quantity;
    }

    product.markModified('variants');
  }

  await product.save({ session });
}

export const addOrderService = async (data: IOrder) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { posPayments } = data;

    // check all payments.method isExist in DB
    let isExistPaymentMethod;
    let totalPaidAmount = 0;

    if (data?.orderType == 'pos' && posPayments && posPayments.length > 0) {
      for (const pay of posPayments) {
        isExistPaymentMethod = await PaymentMethod.findById(pay.method).session(
          session,
        );
        if (!isExistPaymentMethod) {
          throw new AppError(httpStatus.NOT_FOUND, 'Payment method not found');
        }
        totalPaidAmount += pay.amount || 0;
      }
    }

    const lastOrder = await Order.findOne()
      .sort({ createdAt: -1 })
      .session(session);
    let invoiceNumber: string;

    if (!lastOrder) {
      invoiceNumber = '00001';
    } else {
      const lastNumber = parseInt(lastOrder.invoiceNumber);
      const newNumber = lastNumber + 1;
      invoiceNumber = newNumber.toString().padStart(5, '0');
    }

    let customerId;
    const isExistCustomer = await Customer.findOne({
      phone: data?.customer?.phone,
    }).session(session);

    if (!isExistCustomer) {
      const newCustomer = await Customer.create(
        [
          {
            ...data?.customer,
            address: data?.shippingInfo?.address || '',
            password: data?.customer?.phone,
            source: data?.customer?.source,
          },
        ],
        { session },
      );

      customerId = newCustomer[0]?._id;
    } else {
      customerId = isExistCustomer?._id;
    }

    const totalPrice = data?.products?.reduce((acc, product) => {
      const productTotal =
        (product?.price - (product?.price * (product?.discount || 0)) / 100) *
        product?.quantity;

      return acc + productTotal;
    }, 0);

    for (const product of data.products) {
      const { productId, quantity, sku } = product;
      await updateStock(productId, quantity, sku, session);
    }

    let couponDiscount = 0;

    if (data?.couponCode) {
      const isExistCoupon = await Coupon.findOne({
        code: data?.couponCode,
      }).session(session);
      if (!isExistCoupon)
        throw new AppError(httpStatus.NOT_FOUND, 'Coupon not found !');
      if (!isExistCoupon?.isActive)
        throw new AppError(httpStatus.BAD_REQUEST, 'Coupon is not active !');

      if (Number(totalPrice) < Number(isExistCoupon?.minimumShopping)) {
        throw new AppError(
          httpStatus.BAD_REQUEST,
          `Minimum shopping amount is ${isExistCoupon?.minimumShopping}`,
        );
      }

      const couponStartDate = new Date(`${isExistCoupon.startDate}`);
      const couponEndDate = new Date(`${isExistCoupon.endDate}`);
      const currentDate = new Date();

      if (currentDate < couponStartDate) {
        throw new AppError(httpStatus.BAD_REQUEST, 'Coupon is not yet valid !');
      }
      if (currentDate > couponEndDate) {
        throw new AppError(httpStatus.BAD_REQUEST, 'Coupon has expired !');
      }

      if (isExistCoupon?.discountType === 'flat') {
        couponDiscount = isExistCoupon.discount;
      } else if (isExistCoupon?.discountType === 'percentage') {
        couponDiscount = (totalPrice * isExistCoupon.discount) / 100;
      }
    }

    const finalTotalPrice =
      totalPrice +
      data?.shippingCharge -
      (data?.posDiscount || 0) -
      couponDiscount;

    const orderData = {
      ...data,
      invoiceNumber,
      customer: customerId,
      totalPrice: finalTotalPrice,
      couponCode: data?.couponCode || undefined,
      couponDiscount,
      paymentMethod: data?.paymentInfo?.paymentMethod?._id,
      posPayments,
      dueAmount: finalTotalPrice - totalPaidAmount,
    };

    const [result] = await Order.create([orderData], { session });

    if (data?.paymentInfo?.paymentMethod?.type === 'manual') {
      await ManualPaymentHistory.create(
        [
          {
            date: new Date(),
            order: result?._id,
            accountNumber: data?.paymentInfo?.manualAccountNumber,
            transactionId: data?.paymentInfo?.manualTransactionId,
            paymentMethod: data?.paymentInfo?.paymentMethod?._id,
          },
        ],
        { session },
      );
    }

    if (data?.orderType == 'pos' && posPayments && posPayments.length > 0) {
      for (const pay of posPayments) {
        const paymentMethodId = pay?.method;
        const transactionAmount = pay?.amount;

        // create transaction
        await Transaction.create(
          [
            {
              date: new Date(),
              refModel: 'Order',
              refId: result?._id,
              paymentMethod: paymentMethodId,
              amount: transactionAmount,
              type: 'credit',
              note: '',
            },
          ],
          { session },
        );

        // Payment Method Update (balance increase)
        await PaymentMethod.findByIdAndUpdate(
          paymentMethodId,
          { $inc: { balance: transactionAmount } },
          { session },
        );
      }
    }

    if (result) {
      // delete incomplete orders for the customer
      const phone = data?.customer?.phone;
      const targetDate = data?.date || new Date();
      const dateString = targetDate.toISOString().split('T')[0];

      // Delete only orders where date matches exactly (time ignored)
      await mongoose.model('IncompleteOrder').deleteMany({
        'customer.phone': phone,
        $expr: {
          $eq: [
            { $dateToString: { format: '%Y-%m-%d', date: '$date' } },
            dateString,
          ],
        },
      });
    }

    await session.commitTransaction();
    session.endSession();

    // send email to admin about new order
    if (result) {
      try {
        const emailData = {
          subject: 'Create an new Order',
          body: `<!DOCTYPE html>
                  <html>
                  <head>
                    <style>
                      body {
                        font-family: Arial, sans-serif;
                        background-color: #f8f9fa;
                        color: #333;
                        padding: 20px;
                      }
                      .container {
                        max-width: 600px;
                        margin: auto;
                        background-color: #ffffff;
                        border-radius: 8px;
                        box-shadow: 0 0 10px rgba(0,0,0,0.1);
                        padding: 20px;
                      }
                      .header {
                        font-size: 20px;
                        font-weight: bold;
                        margin-bottom: 10px;
                        color: #007bff;
                      }
                      .content {
                        font-size: 16px;
                        line-height: 1.5;
                      }
                      .order-details {
                        margin-top: 20px;
                        border-top: 1px solid #ddd;
                        padding-top: 10px;
                      }
                      .btn {
                        display: inline-block;
                        margin-top: 20px;
                        padding: 10px 20px;
                        background-color: #28a745;
                        color: white;
                        text-decoration: none;
                        border-radius: 5px;
                      }
                    </style>
                  </head>
                  <body>
                    <div class="container">
                      <div class="header">নতুন অর্ডার এসেছে!</div>
                      <div class="content">
                        প্রিয় অ্যাডমিন,<br><br>
                        একটি নতুন অর্ডার সম্পন্ন হয়েছে। বিস্তারিত তথ্য নিচে দেওয়া হলো:
                        
                        <div class="order-details">
                          <strong>অর্ডার আইডি:</strong> ${result?._id}<br>
                          <strong>ইনভয়েস নম্বর :</strong> ${result?.invoiceNumber}<br>
                          <strong>গ্রাহক নাম:</strong> ${data?.customer?.name}<br>
                          <strong>গ্রাহক নম্বর :</strong> ${data?.customer?.phone}<br>
                          <strong>মোট মূল্য:</strong> ${result?.totalPrice}<br>
                          <strong>পেমেন্ট স্ট্যাটাস:</strong> ${result?.status}<br>
                          <strong>পেমেন্ট মেথড:</strong> ${result?.paymentMethod}<br>
                        </div>

                        <a href=${process.env.FRONTEND_URL}/admin/order/view/${result?._id} class="btn">অর্ডারটি দেখুন</a>
                      </div>
                    </div>
                  </body>
                  </html>`,
        };

        await sendEmail(emailData);
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error('Email send failed:', error);
      }
    }

    // send sms to customer
    if (result) {
      try {
        const phone = data?.customer?.phone;
        const message = `Dear ${data?.customer?.name},\n\nthank you for choosing Sheloox!\n\nYour order ${result?.invoiceNumber} has been successfully placed. Total amount ${result?.totalPrice} BDT will be collected via ${result?.paymentMethod}.`;

        await sendSMSByMimSMS({ phone, message });
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error('SMS send failed:', error);
      }
    }

    return result;
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};

export const getAllOrdersService = async (query: Record<string, unknown>) => {
  const OrderQuery = new QueryBuilder(
    Order.find().populate(
      'customer products.productId posPayments.method',
      'name phone thumbnail title slug purchasePrice variants barcode',
    ),
    query,
  )
    .search(['invoiceNumber'])
    .filter()
    .sort()
    .paginate()
    .fields();

  const meta = await OrderQuery.countTotal();
  const data = await OrderQuery.modelQuery;

  return {
    meta,
    data,
  };
};

export const getOrderByIdService = async (query: string) => {
  let filter: any = { invoiceNumber: query };

  if (mongoose.Types.ObjectId.isValid(query)) {
    filter = { $or: [{ _id: query }, { invoiceNumber: query }] };
  }

  const order = await Order.findOne(filter)
    .populate('customer')
    .populate('products.productId')
    .populate('posPayments.method', 'name type');

  if (!order) {
    throw new Error('Order not found');
  }

  return order;
};

export const updateOrderService = async (id: string, data: Partial<IOrder>) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const existingOrder = await Order.findById(id).session(session);
    if (!existingOrder)
      throw new AppError(httpStatus.NOT_FOUND, 'Order not found');

    const newProducts = data?.products || existingOrder?.products;

    // 1. Calculate new total price based on updated products
    const totalPrice = newProducts?.reduce((acc, product) => {
      const productTotal =
        (product?.price - (product?.price * (product?.discount || 0)) / 100) *
        product?.quantity;
      return acc + productTotal;
    }, 0);

    let couponDiscount = 0;
    let couponCode = existingOrder?.couponCode;

    // 2. If coupon exists, validate and recalculate discount
    if (couponCode) {
      const isExistCoupon = await Coupon.findOne({ code: couponCode }).session(
        session,
      );

      const couponStartDate = new Date(`${isExistCoupon?.startDate}`);
      const couponEndDate = new Date(`${isExistCoupon?.endDate}`);
      const currentDate = new Date();

      if (
        !isExistCoupon ||
        !isExistCoupon?.isActive ||
        Number(totalPrice) < Number(isExistCoupon?.minimumShopping) ||
        currentDate < couponStartDate ||
        currentDate > couponEndDate
      ) {
        couponDiscount = 0;
        couponCode = '';
      } else {
        if (isExistCoupon?.discountType === 'flat') {
          couponDiscount = isExistCoupon.discount;
        } else if (isExistCoupon?.discountType === 'percentage') {
          couponDiscount = (totalPrice * isExistCoupon.discount) / 100;
        }
      }
    }

    // 3. Compare old products and new products to update stock
    const oldProducts = existingOrder?.products;
    const oldProductMap = new Map(
      oldProducts?.map((p) => [p.productId.toString(), p.quantity]),
    );
    const newProductMap = new Map(
      newProducts?.map(
        (p) => [p.productId.toString(), p.quantity] as [string, number],
      ),
    );

    for (const newProduct of newProducts) {
      const productId = newProduct.productId.toString();
      const oldQty = oldProductMap.get(productId) || 0;
      const newQty = newProduct.quantity;

      const diff = newQty - oldQty;

      if (diff !== 0) {
        await updateStock(
          productId,
          Math.abs(diff),
          newProduct.sku,
          session,
          diff < 0,
        );
      }
    }

    for (const oldProduct of oldProducts) {
      const productId = oldProduct.productId.toString();
      if (!newProductMap.has(productId)) {
        await updateStock(
          productId,
          oldProduct.quantity,
          oldProduct.sku,
          session,
          true,
        );
      }
    }

    // 4. Build final updated data
    const updatedOrderData = {
      ...existingOrder.toObject(),
      ...data,
      products: newProducts,
      couponCode,
      couponDiscount,
      totalPrice:
        totalPrice +
        (data?.shippingCharge || existingOrder?.shippingCharge) -
        (data?.posDiscount || 0) -
        couponDiscount,
      updatedAt: new Date(),
    };

    await Order.findByIdAndUpdate(id, updatedOrderData, {
      new: true,
    }).session(session);

    await session.commitTransaction();
    session.endSession();

    return { message: 'Order updated successfully' };
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};

export const updateOrderStatusService = async (
  id: string,
  data: { status: string; myShippingCost: number },
) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  const { status, myShippingCost } = data;

  try {
    const order = await Order.findById(id).session(session);
    if (!order) throw new AppError(httpStatus.NOT_FOUND, 'Order not found');

    const oldStatus = order?.status;

    // Statuses that consume stock
    const activeStatuses = [
      'pending',
      'confirm',
      'readyToShip',
      'shipped',
      'delivered',
    ];
    // Statuses that release stock
    const returnStatuses = ['cancelled', 'returned'];

    // Determine if stock should increase
    const shouldIncreaseStock =
      activeStatuses.includes(oldStatus) && returnStatuses.includes(status);

    // Determine if stock should decrease
    const shouldDecreaseStock =
      returnStatuses.includes(oldStatus) && activeStatuses.includes(status);

    if (shouldIncreaseStock) {
      for (const item of order.products) {
        const { productId, quantity, sku } = item;

        const product = await Product.findById(productId).session(session);
        if (!product) continue;

        product.stock += quantity;

        if (product.isVariant && product?.variants?.length) {
          const selectedVariant = product.variants.find(
            (variant: any) => variant.sku === sku,
          );
          if (selectedVariant) {
            selectedVariant.stock += quantity;
            product.markModified('variants');
          }
        }

        await product.save({ session });
      }
    }

    if (shouldDecreaseStock) {
      for (const item of order.products) {
        const { productId, quantity, sku } = item;

        const product = await Product.findById(productId).session(session);
        if (!product) continue;

        if (product.stock < quantity) {
          throw new AppError(
            httpStatus.BAD_REQUEST,
            'Insufficient stock for product update',
          );
        }

        product.stock -= quantity;

        if (product.isVariant && product?.variants?.length) {
          const selectedVariant = product.variants.find(
            (variant: any) => variant.sku === sku,
          );
          if (selectedVariant) {
            if (selectedVariant.stock < quantity) {
              throw new AppError(
                httpStatus.BAD_REQUEST,
                `Insufficient stock for variant SKU: ${sku}`,
              );
            }
            selectedVariant.stock -= quantity;
            product.markModified('variants');
          }
        }

        await product.save({ session });
      }
    }

    if (
      status == 'pending' ||
      status == 'confirm' ||
      status == 'readyToShip' ||
      status == 'cancelled' ||
      status == 'returned'
    ) {
      order.tracking_code = '';
      order.courierBy = '';
    }

    if (status == 'delivered') {
      order.isPaid = true;
      order.dueAmount = 0;
    } else if (status == 'shipped') {
      order.courierBy = 'manual';
    } else {
      order.isPaid = false;

      if (order?.posPayments && order?.posPayments?.length > 0) {
        const totalPaidAmount = order?.posPayments?.reduce(
          (acc, payment) => acc + (payment?.amount || 0),
          0,
        );

        order.dueAmount = order?.totalPrice - totalPaidAmount;
      } else {
        order.dueAmount = order?.totalPrice;
      }
    }

    // Finally update the order status
    order.status = status;
    order.myShippingCost = myShippingCost;
    await order.save({ session });

    await session.commitTransaction();
    session.endSession();

    return order;
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};

export const deleteOrderService = async (id: string) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const order = await Order.findById(id).session(session);
    if (!order) throw new AppError(httpStatus.NOT_FOUND, 'Order not found');

    // Restore stock for each product in the order
    if (order?.status !== 'cancelled' && order?.status !== 'returned') {
      for (const item of order.products) {
        const { productId, quantity, sku } = item;

        const product = await Product.findById(productId).session(session);
        if (!product) continue;

        // Restore main stock
        product.stock += quantity;

        // If product has variants
        if (product.isVariant && product?.variants?.length) {
          const selectedVariant = product.variants.find(
            (variant: any) => variant.sku === sku,
          );
          if (selectedVariant) {
            selectedVariant.stock += quantity;
            product.markModified('variants');
          }
        }

        await product.save({ session });
      }
    }

    // Delete the order
    await Order.findByIdAndDelete(id).session(session);

    await session.commitTransaction();
    session.endSession();

    return { message: 'Order deleted and stock restored successfully' };
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};

export const deleteMultiOrderService = async (ids: string[]) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    for (const id of ids) {
      const order = await Order.findById(id).session(session);
      if (!order) continue;

      // Restore stock if not already cancelled or returned
      if (order.status !== 'cancelled' && order.status !== 'returned') {
        for (const item of order.products) {
          const { productId, quantity, sku } = item;

          const product = await Product.findById(productId).session(session);
          if (!product) continue;

          // Restore main stock
          product.stock += quantity;

          // Handle variant-wise stock update
          if (product.isVariant && product.variants?.length) {
            const selectedVariant = product.variants.find(
              (variant: any) => variant.sku === sku,
            );
            if (selectedVariant) {
              selectedVariant.stock += quantity;
              product.markModified('variants');
            }
          }

          await product.save({ session });
        }
      }

      // Delete the order
      await Order.findByIdAndDelete(id).session(session);
    }

    await session.commitTransaction();
    session.endSession();

    return { message: 'Orders deleted and stock restored successfully' };
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};

export const trackOrderService = async (query: Record<string, unknown>) => {
  const { invoiceNumber, phone } = query;

  if (!invoiceNumber || !phone)
    throw new AppError(
      httpStatus.NOT_FOUND,
      'Invoice number and phone are required',
    );

  const customer = await Customer.findOne({ phone });
  if (!customer) {
    throw new AppError(httpStatus.NOT_FOUND, 'Customer not found');
  }

  const order = await Order.findOne({
    invoiceNumber,
    customer: customer._id,
  });

  if (!order) throw new AppError(httpStatus.NOT_FOUND, 'Order not found');

  return order;
};
