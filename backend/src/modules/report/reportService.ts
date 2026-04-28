import { Order } from '../order/orderModel';
import { Product } from '../product/product/productModel';
import { Purchase } from '../purchase/purchaseModel';

export const getSalesReportService = async (query: Record<string, unknown>) => {
  const { search, startDate, endDate, page = 1, limit = 50 } = query;

  const matchConditions: any = {};

  // Filter by date range if provided
  if (startDate || endDate) {
    matchConditions.date = {};

    if (startDate) {
      const start = new Date(startDate as string);
      start.setUTCHours(0, 0, 0, 0);
      matchConditions.date.$gte = start;
    }

    if (endDate) {
      const end = new Date(endDate as string);
      end.setUTCHours(23, 59, 59, 999);
      matchConditions.date.$lte = end;
    }
  }

  const pipeline: any[] = [
    { $match: matchConditions },

    // Unwind products array to process each item
    { $unwind: '$products' },

    // Join with Product collection
    {
      $lookup: {
        from: 'products',
        localField: 'products.productId',
        foreignField: '_id',
        as: 'productDetails',
      },
    },
    { $unwind: '$productDetails' },

    // Filter by product title if provided
    ...(search
      ? [
          {
            $match: {
              'productDetails.title': {
                $regex: search,
                $options: 'i',
              },
            },
          },
        ]
      : []),

    // Group by product
    {
      $group: {
        _id: '$products.productId',
        product: { $first: '$productDetails' },
        totalSale: { $sum: '$products.quantity' },
        totalSaleAmount: {
          $sum: {
            $subtract: [
              { $multiply: ['$products.price', '$products.quantity'] },
              {
                $multiply: [
                  { $ifNull: ['$products.discount', 0] },
                  '$products.quantity',
                ],
              },
            ],
          },
        },
      },
    },

    // Project only required fields
    {
      $project: {
        _id: 0,
        product: {
          _id: 1,
          title: 1,
          thumbnail: 1,
        },
        totalSale: 1,
        totalSaleAmount: 1,
      },
    },
  ];

  const totalResults = (await Order.aggregate(pipeline)).length;

  const skipStage = { $skip: (Number(page) - 1) * Number(limit) };
  const limitStage = { $limit: Number(limit) };
  const totalPages = Math.ceil(totalResults / Number(limit));

  pipeline.push(skipStage, limitStage);

  const report = await Order.aggregate(pipeline);

  return {
    data: report,
    meta: {
      total: totalResults,
      page: Number(page),
      limit: Number(limit),
      pages: totalPages,
    },
  };
};

export const getPurchaseReportService = async (
  query: Record<string, unknown>,
) => {
  const { search, startDate, endDate, page = 1, limit = 50 } = query;

  const matchConditions: any = {};

  // Filter by date range if provided
  if (startDate || endDate) {
    matchConditions.date = {};

    if (startDate) {
      const start = new Date(startDate as string);
      start.setUTCHours(0, 0, 0, 0);
      matchConditions.date.$gte = start;
    }

    if (endDate) {
      const end = new Date(endDate as string);
      end.setUTCHours(23, 59, 59, 999);
      matchConditions.date.$lte = end;
    }
  }

  const pipeline: any[] = [
    { $match: matchConditions },

    // Unwind products array to process each item
    { $unwind: '$products' },

    // Join with Product collection
    {
      $lookup: {
        from: 'products',
        localField: 'products.product',
        foreignField: '_id',
        as: 'productDetails',
      },
    },
    { $unwind: '$productDetails' },

    // Filter by product title if provided
    ...(search
      ? [
          {
            $match: {
              'productDetails.title': {
                $regex: search,
                $options: 'i',
              },
            },
          },
        ]
      : []),

    // Group by product
    {
      $group: {
        _id: '$products.product',
        product: { $first: '$productDetails' },
        totalPurchase: { $sum: '$products.quantity' },
        totalPurchaseAmount: {
          $sum: {
            $multiply: ['$products.purchasePrice', '$products.quantity'],
          },
        },
      },
    },

    // Project only required fields
    {
      $project: {
        _id: 0,
        product: {
          _id: 1,
          title: 1,
          thumbnail: 1,
        },
        totalPurchase: 1,
        totalPurchaseAmount: 1,
      },
    },
  ];

  // Calculate total results before pagination
  const totalResults = (await Purchase.aggregate(pipeline)).length;

  const skipStage = { $skip: (Number(page) - 1) * Number(limit) };
  const limitStage = { $limit: Number(limit) };
  const totalPages = Math.ceil(totalResults / Number(limit));

  // Apply pagination
  pipeline.push(skipStage, limitStage);

  const report = await Purchase.aggregate(pipeline);

  return {
    data: report,
    meta: {
      total: totalResults,
      page: Number(page),
      limit: Number(limit),
      pages: totalPages,
    },
  };
};

// all active product count and value
export const getDashboardProductReportService = async () => {
  const products = await Product.find({ isActive: true }).select(
    'price stock isVariant variants',
  );

  const totalActiveProducts = products?.length;
  let totalProductValue = 0;

  products.forEach((product) => {
    // If product has variants
    if (product.isVariant && product.variants && product.variants.length > 0) {
      product.variants.forEach((variant) => {
        if (variant.price && variant.stock) {
          totalProductValue += variant.price * variant.stock;
        }
      });
    } else {
      // Non-variant product
      if (product.price && product.stock) {
        totalProductValue += product.price * product.stock;
      }
    }
  });

  return {
    totalActiveProducts,
    totalProductValue,
  };
};

export const getDashboardOrderReportService = async () => {
  // 1. Total Orders
  const totalOrders = await Order.countDocuments();

  // 2. Last 7 days date range
  const today = new Date();
  const lastWeek = new Date();
  lastWeek.setDate(today.getDate() - 7);

  // 3. Previous 7 days range
  const previousWeekStart = new Date();
  previousWeekStart.setDate(today.getDate() - 14);

  const previousWeekEnd = new Date();
  previousWeekEnd.setDate(today.getDate() - 7);

  // Last week order count
  const lastWeekOrders = await Order.countDocuments({
    createdAt: { $gte: lastWeek, $lte: today },
  });

  // Previous week order count
  const previousWeekOrders = await Order.countDocuments({
    createdAt: { $gte: previousWeekStart, $lte: previousWeekEnd },
  });

  // 4. Calculate growth %
  let lastWeekGrowthPercent = 0;

  if (previousWeekOrders === 0) {
    // If last week had orders but previous week had none → 100% growth
    lastWeekGrowthPercent = lastWeekOrders > 0 ? 100 : 0;
  } else {
    lastWeekGrowthPercent =
      ((lastWeekOrders - previousWeekOrders) / previousWeekOrders) * 100;
  }

  return {
    totalOrders,
    lastWeekOrders,
    previousWeekOrders,
    lastWeekGrowthPercent: Number(lastWeekGrowthPercent.toFixed(2)),
  };
};

export const getDashboardSalesReportService = async () => {
  // === Date Ranges ===
  const today = new Date();

  const lastWeek = new Date();
  lastWeek.setDate(today.getDate() - 7);

  const previousWeekStart = new Date();
  previousWeekStart.setDate(today.getDate() - 14);

  const previousWeekEnd = new Date();
  previousWeekEnd.setDate(today.getDate() - 7);

  // ==============================
  // 1. Total Sales (all time)
  // ==============================
  const totalSalesAgg = await Order.aggregate([
    {
      $group: {
        _id: null,
        total: { $sum: '$totalPrice' },
      },
    },
  ]);

  const totalSales = totalSalesAgg.length ? totalSalesAgg[0].total : 0;

  // ==============================
  // 2. Last week sales
  // ==============================
  const lastWeekSalesAgg = await Order.aggregate([
    {
      $match: {
        createdAt: { $gte: lastWeek, $lte: today },
      },
    },
    {
      $group: {
        _id: null,
        total: { $sum: '$totalPrice' },
      },
    },
  ]);

  const lastWeekSales = lastWeekSalesAgg.length ? lastWeekSalesAgg[0].total : 0;

  // ==============================
  // 3. Previous week sales
  // ==============================
  const prevWeekSalesAgg = await Order.aggregate([
    {
      $match: {
        createdAt: { $gte: previousWeekStart, $lte: previousWeekEnd },
      },
    },
    {
      $group: {
        _id: null,
        total: { $sum: '$totalPrice' },
      },
    },
  ]);

  const previousWeekSales = prevWeekSalesAgg.length
    ? prevWeekSalesAgg[0].total
    : 0;

  // ==============================
  // 4. Percentage Growth Calculation
  // ==============================
  let lastWeekSalesGrowthPercent = 0;

  if (previousWeekSales === 0) {
    lastWeekSalesGrowthPercent = lastWeekSales > 0 ? 100 : 0;
  } else {
    lastWeekSalesGrowthPercent =
      ((lastWeekSales - previousWeekSales) / previousWeekSales) * 100;
  }

  return {
    totalSales,
    lastWeekSales,
    previousWeekSales,
    lastWeekSalesGrowthPercent: Number(lastWeekSalesGrowthPercent.toFixed(1)),
  };
};

export const getDashboardPurchaseReportService = async () => {
  // 1. Total Purchase Count
  const totalPurchases = await Purchase.countDocuments();

  // 2. Total Purchase Amount (sum of totalAmount field)
  const totalPurchaseAmountAgg = await Purchase.aggregate([
    {
      $group: {
        _id: null,
        totalPurchaseAmount: { $sum: '$totalAmount' },
      },
    },
  ]);

  const totalPurchaseAmount =
    totalPurchaseAmountAgg.length > 0
      ? totalPurchaseAmountAgg[0].totalPurchaseAmount
      : 0;

  return {
    totalPurchases,
    totalPurchaseAmount,
  };
};

export const getTopCategoriesBySalesService = async () => {
  const result = await Order.aggregate([
    // 1. Unwind order products
    { $unwind: '$products' },

    // 2. Join Product info
    {
      $lookup: {
        from: 'products',
        localField: 'products.productId',
        foreignField: '_id',
        as: 'productInfo',
      },
    },
    { $unwind: '$productInfo' },

    // 3. Group by category → total sales amount
    {
      $group: {
        _id: '$productInfo.category',
        totalSales: {
          $sum: {
            $multiply: ['$products.price', '$products.quantity'],
          },
        },
      },
    },

    // 4. Join category to get name
    {
      $lookup: {
        from: 'categories',
        localField: '_id',
        foreignField: '_id',
        as: 'categoryInfo',
      },
    },
    { $unwind: '$categoryInfo' },

    // 5. Format output
    {
      $project: {
        _id: 0,
        categoryId: '$categoryInfo._id',
        name: '$categoryInfo.name',
        totalSales: 1,
      },
    },

    // 6. Sort by sales desc
    { $sort: { totalSales: -1 } },

    // 7. Limit 5
    { $limit: 5 },
  ]);

  return result;
};

export const getTopProductsBySalesService = async () => {
  const result = await Order.aggregate([
    // 1. Unwind products array
    { $unwind: '$products' },

    // 2. Group by productId
    {
      $group: {
        _id: '$products.productId',
        totalQuantitySold: { $sum: '$products.quantity' },
        totalSalesAmount: {
          $sum: {
            $multiply: ['$products.price', '$products.quantity'],
          },
        },
      },
    },

    // 3. Join product information
    {
      $lookup: {
        from: 'products',
        localField: '_id',
        foreignField: '_id',
        as: 'productInfo',
      },
    },
    { $unwind: '$productInfo' },

    // 4. Pick required fields
    {
      $project: {
        _id: 0,
        productId: '$productInfo._id',
        title: '$productInfo.title',
        slug: '$productInfo.slug',
        totalQuantitySold: 1,
        totalSalesAmount: 1,
      },
    },

    // 5. Sort by sales amount (descending)
    { $sort: { totalSalesAmount: -1 } },

    // 6. Limit top 5
    { $limit: 5 },
  ]);

  return result;
};

export const getTopCustomersService = async () => {
  const result = await Order.aggregate([
    // 1. Group by customer to calculate total orders & total spending
    {
      $group: {
        _id: '$customer',
        totalOrders: { $sum: 1 },
        totalSpent: {
          $sum: '$totalPrice',
        },
      },
    },

    // 2. Join customer info
    {
      $lookup: {
        from: 'customers',
        localField: '_id',
        foreignField: '_id',
        as: 'customerInfo',
      },
    },
    { $unwind: '$customerInfo' },

    // 3. Select fields
    {
      $project: {
        _id: 0,
        customerId: '$customerInfo._id',
        name: '$customerInfo.name',
        phone: '$customerInfo.phone',
        totalOrders: 1,
        totalSpent: 1,
      },
    },

    // 4. Sort by spending highest → lowest
    { $sort: { totalSpent: -1 } },

    // 5. Limit top 5
    { $limit: 5 },
  ]);

  return result;
};

export const getDailyOrdersReportService = async () => {
  const today = new Date();
  const last30Days = new Date();
  last30Days.setDate(today.getDate() - 30);

  // 1. Aggregate orders by date
  const rawData = await Order.aggregate([
    {
      $match: {
        createdAt: { $gte: last30Days, $lte: today },
      },
    },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
        totalOrders: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  // Convert rawData -> key/value map for fast lookup
  const ordersMap: Record<string, number> = {};
  rawData.forEach((item) => {
    ordersMap[item._id] = item.totalOrders;
  });

  // 2. Generate all dates for last 30 days with default 0
  const finalData: { date: string; totalOrders: number }[] = [];

  for (let d = new Date(last30Days); d <= today; d.setDate(d.getDate() + 1)) {
    const dateStr = d.toISOString().split('T')[0];

    finalData.push({
      date: dateStr,
      totalOrders: ordersMap[dateStr] || 0,
    });
  }

  return finalData;
};

export const getTotalDiscountAmountService = async () => {
  const orders = await Order.find({});

  let totalDiscount = 0;

  for (const order of orders) {
    let productDiscount = 0;

    for (const item of order.products) {
      const discountPercent = item.discount || 0;
      const price = item.price || 0;
      const quantity = item.quantity || 0;

      productDiscount += (price * quantity * discountPercent) / 100;
    }

    const couponDiscount = order.couponDiscount || 0;
    const posDiscount = order.posDiscount || 0;

    totalDiscount += productDiscount + couponDiscount + posDiscount;
  }

  return totalDiscount;
};

export const getShippingRevenueService = async () => {
  const orders = await Order.find({});

  let totalRevenue = 0;

  for (const order of orders) {
    const shippingCharge = order.shippingCharge || 0;
    const myShippingCost = order.myShippingCost || 0;

    totalRevenue += shippingCharge - myShippingCost;
  }

  return totalRevenue;
};

export const getTotalOrderPurchaseAmountService = async () => {
  const orders = await Order.find({}).populate('products.productId');

  let totalPurchaseAmount = 0;

  for (const order of orders) {
    for (const item of order.products) {
      const productId = item.productId?._id.toString();
      const orderQty = item.quantity;
      const sku = item.sku || null; // Variant SKU

      if (!productId) continue;

      // 1️⃣ Load product
      const product: any = await Product.findById(productId);
      if (!product) continue;

      // 2️⃣ Load all purchases for this product + sku
      const purchases = await Purchase.find({
        'products.product': productId,
      });

      let totalPurchasedQty = 0;
      let totalPurchasedCost = 0;

      for (const p of purchases) {
        for (const pItem of p.products) {
          if (pItem.product.toString() === productId) {
            if (sku && pItem.sku !== sku) continue; // SKU match
            totalPurchasedQty += pItem.quantity;
            totalPurchasedCost += pItem.quantity * pItem.purchasePrice;
          }
        }
      }

      // 3️⃣ Total sold for this variant
      const soldAgg = await Order.aggregate([
        { $unwind: '$products' },
        { $match: { 'products.productId': product._id, 'products.sku': sku } },
        { $group: { _id: null, total: { $sum: '$products.quantity' } } },
      ]);
      const totalSoldQty = soldAgg[0]?.total || 0;

      // 4️⃣ Initial stock for this variant
      let variantStock = 0;
      if (product.variants && sku) {
        const v = product.variants.find((v: any) => v.sku === sku);
        variantStock = v?.stock || 0;
      } else {
        variantStock = product.stock || 0;
      }

      const initialStock = variantStock - totalPurchasedQty + totalSoldQty;
      const totalAvailableStock =
        initialStock + totalPurchasedQty - totalSoldQty;

      if (totalAvailableStock <= 0) continue;

      // 5️⃣ FIFO / Weighted average
      let remainingStock = totalAvailableStock;
      let totalCostForStock = 0;

      // a) initial stock
      if (remainingStock > 0 && initialStock > 0) {
        let initialPrice = 0;
        if (product.variants && sku) {
          const v = product.variants.find((v: any) => v.sku === sku);
          initialPrice = v?.purchasePrice || product.price || 0;
        } else {
          initialPrice = product.purchasePrice || product.price || 0;
        }

        const take = Math.min(remainingStock, initialStock);
        totalCostForStock += take * initialPrice;
        remainingStock -= take;
      }

      // b) purchases
      if (remainingStock > 0 && totalPurchasedQty > 0) {
        const avgPurchasePrice = totalPurchasedCost / totalPurchasedQty;
        totalCostForStock += remainingStock * avgPurchasePrice;
      }

      const avgCostPerUnit = totalCostForStock / totalAvailableStock;

      totalPurchaseAmount += avgCostPerUnit * orderQty;
    }
  }

  return Math.round(totalPurchaseAmount);
};

export const getOrderCountByStatusService = async () => {
  const result = await Order.aggregate([
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 },
      },
    },
    {
      $project: {
        _id: 0,
        status: '$_id',
        count: 1,
      },
    },
  ]);
  return result;
};
