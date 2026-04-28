import httpStatus from 'http-status';
import AppError from '../../errors/AppError';
import { CourierConfig } from '../courierConfig/courierConfigModel';
import { Order } from '../order/orderModel';
import mongoose from 'mongoose';
import { IOrder } from '../order/orderInterface';
import { sendSMSByMimSMS } from '../../utils/sendSMSByMimSMS';

export const sendSteadfastService = async (
  data: { orderId: string; myShippingCost: number }[],
) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    // 1. Get courier configuration
    const courierInfo = await CourierConfig.findOne().session(session);
    const steadfastInfo = courierInfo?.steadfast;

    if (!steadfastInfo) {
      throw new AppError(
        httpStatus.NOT_FOUND,
        'Steadfast courier config not found',
      );
    }

    if (!steadfastInfo?.api_key || !steadfastInfo?.secret_key) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        'Steadfast API key and Account Number are required',
      );
    }

    const apiKey = steadfastInfo?.api_key;
    const secretKey = steadfastInfo?.secret_key;

    const orderIds = data.map((item) => item.orderId);
    // 2. Fetch orders
    const orders = await Order.find({ _id: { $in: orderIds } })
      .populate('customer', 'name phone')
      .session(session);

    if (!orders.length) {
      throw new AppError(httpStatus.NOT_FOUND, 'No orders found for given IDs');
    }

    // 3. Format orders for API
    const formattedOrders = orders.map((order) => ({
      invoice: order?.invoiceNumber + '-' + new Date().getTime(),
      cod_amount: order?.totalPrice || 0,
      recipient_name: order?.customer?.name,
      recipient_phone: order?.customer?.phone,
      recipient_address: order?.shippingInfo?.address || 'N/A',
      note: order?.shippingInfo?.note || 'N/A',
    }));

    // 4. Send to Steadfast API
    const response = await fetch(
      'https://portal.packzy.com/api/v1/create_order/bulk-order',
      {
        method: 'POST',
        headers: {
          'Api-Key': apiKey,
          'Secret-Key': secretKey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formattedOrders),
      },
    );

    const result = await response.json();

    if (result?.status === 200) {
      await Promise.all(
        result?.data?.map((order: any) =>
          Order.findOneAndUpdate(
            { invoiceNumber: order?.invoice?.split('-')[0] },
            {
              status: 'shipped',
              tracking_code: order?.tracking_code,
              courierBy: 'Steadfast',
            },
            { session },
          ),
        ),
      );

      // update orders with myShippingCost
      await Promise.all(
        data.map(({ orderId, myShippingCost }) =>
          Order.findByIdAndUpdate(orderId, { myShippingCost }, { session }),
        ),
      );

      await session.commitTransaction();
      session.endSession();

      // send sms
      try {
        await Promise.all(
          orders?.map((order) =>
            sendSMSByMimSMS({
              phone: order.customer?.phone,
              message: `Dear ${order.customer?.name}, your order ${order.invoiceNumber} has been shipped via Steadfast from thelittlecare. Tracking Code: ${order.tracking_code}. Thank you for shopping with us!`,
            }),
          ),
        );
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error('SMS send failed:', error);
      }

      return result;
    }

    throw new AppError(
      httpStatus.BAD_REQUEST,
      result?.message || 'Failed to create orders with Steadfast',
    );

    return '';
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};

// Get Pathao access token
async function getPathaoAccessToken({
  API_CLIENT_ID,
  API_CLIENT_SECRET,
  API_USERNAME,
  API_PASSWORD,
  API_BASE_URL,
}: {
  API_CLIENT_ID: string;
  API_CLIENT_SECRET: string;
  API_USERNAME: string;
  API_PASSWORD: string;
  API_BASE_URL: string;
}) {
  try {
    console.log('Attempting to get Pathao access token...');

    const authData = {
      client_id: API_CLIENT_ID,
      client_secret: API_CLIENT_SECRET,
      username: API_USERNAME,
      password: API_PASSWORD,
      grant_type: 'password',
    };

    const response = await fetch(`${API_BASE_URL}/aladdin/api/v1/issue-token`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(authData),
    });

    const result = await response.json();

    if (result?.access_token) {
      console.log('Pathao access token obtained successfully');
      return result.access_token;
    } else {
      console.error('Pathao auth failed:', result);
      throw new AppError(
        httpStatus.BAD_REQUEST,
        result?.error || result?.message || 'Failed to get Pathao access token',
      );
    }
  } catch (error) {
    console.error('Pathao authentication error:', error);
    throw new AppError(httpStatus.UNAUTHORIZED, 'Pathao authentication failed');
  }
}

export const sendPathaoService = async (data: IOrder[]) => {
  try {
    const courierConfig = await CourierConfig.findOne();

    const API_BASE_URL =
      courierConfig?.pathao?.url || 'https://api-hermes.pathao.com';
    const API_CLIENT_ID = courierConfig?.pathao?.clientId;
    const API_CLIENT_SECRET = courierConfig?.pathao?.clientSecret;
    const API_USERNAME = courierConfig?.pathao?.username;
    const API_PASSWORD = courierConfig?.pathao?.password;
    const STORE_ID = courierConfig?.pathao?.storeId;
    const DELIVERY_TYPE = courierConfig?.pathao?.deliveryType || '48';
    const ITEM_TYPE = courierConfig?.pathao?.itemType || '2';
    const DEFAULT_WEIGHT = courierConfig?.pathao?.defaultWeight || '0.5';

    if (
      !API_CLIENT_ID ||
      !API_CLIENT_SECRET ||
      !API_USERNAME ||
      !API_PASSWORD ||
      !STORE_ID ||
      !API_BASE_URL
    ) {
      throw new Error('Pathao API credentials are not fully configured');
    }

    // Get access token
    const accessToken = await getPathaoAccessToken({
      API_CLIENT_ID,
      API_CLIENT_SECRET,
      API_USERNAME,
      API_PASSWORD,
      API_BASE_URL,
    });

    const results = [];
    let successCount = 0;
    let failedCount = 0;

    const normalizeBDPhone = (phone?: string) => {
      if (!phone) throw new Error('Phone number is required');

      // string বানিয়ে trim
      let cleaned = String(phone).trim();

      // শেষের extra space / hidden char remove
      cleaned = cleaned.replace(/\s+/g, '');

      // non-digit remove (+, -, etc)
      cleaned = cleaned.replace(/\D/g, '');

      // +8801XXXXXXXXX or 8801XXXXXXXXX → 01XXXXXXXXX
      if (cleaned.startsWith('8801')) {
        cleaned = cleaned.slice(2);
      }

      // only 10 digit হলে সামনে 0 যোগ
      if (cleaned.length === 10 && cleaned.startsWith('1')) {
        cleaned = '0' + cleaned;
      }

      // final validation
      if (!/^01\d{9}$/.test(cleaned)) {
        return ''; // invalid হলে empty পাঠাও
      }

      return cleaned;
    };

    // Process orders one by one
    for (const order of data) {
      try {
        const pathaoOrder = {
          store_id: parseInt(STORE_ID),
          merchant_order_id: order?.invoiceNumber,
          recipient_name: order?.customer?.name || 'Customer',
          recipient_phone: normalizeBDPhone(order?.customer?.phone),
          recipient_address: order?.shippingInfo?.address || 'N/A',
          special_instruction: order.shippingInfo?.note || '',
          amount_to_collect: Math.round(order?.totalPrice),
          item_quantity:
            order.products?.reduce(
              (sum, product) => sum + product.quantity,
              0,
            ) || 1,
          item_description:
            order?.products
              ?.map(
                (p) =>
                  `${(p.productId as any)?.title || 'Product'} ${
                    p.sku ? '(' + p.sku + ')' : ''
                  }`,
              )
              .join(', ') || 'Order items',

          delivery_type: parseInt(DELIVERY_TYPE || '48'),
          item_type: parseInt(ITEM_TYPE || '2'),
          item_weight: parseFloat(DEFAULT_WEIGHT || '0.5'),
        };

        // Send single order to Pathao
        const response = await fetch(`${API_BASE_URL}/aladdin/api/v1/orders`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(pathaoOrder),
        });

        const result = await response.json();

        if (result?.code === 200 && result?.data?.consignment_id) {
          await Order.findOneAndUpdate(
            { invoiceNumber: order.invoiceNumber },
            {
              status: 'shipped',
              tracking_code: result?.data?.consignment_id,
              courierBy: 'Pathao',
              myShippingCost: result?.data?.delivery_fee || 0,
            },
          );

          successCount++;
          results.push({
            invoiceNumber: order.invoiceNumber,
            status: 'success',
            consignment_id: result.data.consignment_id,
            delivery_fee: result.data.delivery_fee,
            message: 'Order created successfully',
          });

          // send sms
          try {
            const phone = order?.customer?.phone;
            const message = `Dear ${order.customer?.name} great news!,\n\n your order ${order.invoiceNumber} has been shipped via Pathao Courier from thelittlecare. Tracking Code: https://merchant.pathao.com/tracking?consignment_id=${result?.data?.consignment_id}&phone=${normalizeBDPhone(order?.customer?.phone)} .`;

            await sendSMSByMimSMS({ phone, message });
          } catch (error) {
            // eslint-disable-next-line no-console
            console.error('SMS send failed:', error);
          }
        } else {
          failedCount++;
          results.push({
            invoiceNumber: order.invoiceNumber,
            status: 'failed',
            message: result?.message || 'Failed to create order',
            error: result,
          });
        }
      } catch (error) {
        console.error(`Error processing order ${order.invoiceNumber}:`, error);
        failedCount++;
        results.push({
          invoiceNumber: order.invoiceNumber,
          status: 'error',
          message: 'An error occurred while processing the order',
          error,
        });
      }
    }

    // Return comprehensive results
    return {
      totalOrders: data.length,
      successCount,
      failedCount,
      results,
    };
  } catch (error) {
    console.error('Pathao processing error:', error);
    throw error;
  }
};
