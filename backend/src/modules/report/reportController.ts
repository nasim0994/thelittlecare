import { catchAsync } from '../../utils/catchAsync';
import {
  getDailyOrdersReportService,
  getDashboardOrderReportService,
  getDashboardProductReportService,
  getDashboardPurchaseReportService,
  getDashboardSalesReportService,
  getOrderCountByStatusService,
  getPurchaseReportService,
  getSalesReportService,
  getShippingRevenueService,
  getTopCategoriesBySalesService,
  getTopCustomersService,
  getTopProductsBySalesService,
  getTotalDiscountAmountService,
  getTotalOrderPurchaseAmountService,
} from './reportService';

export const getSalesReportController = catchAsync(async (req, res) => {
  const { meta, data } = await getSalesReportService(req.query);

  res.status(200).json({
    success: true,
    message: 'All Sales report get successfully',
    meta,
    data,
  });
});

export const getPurchaseReportController = catchAsync(async (req, res) => {
  const { meta, data } = await getPurchaseReportService(req.query);

  res.status(200).json({
    success: true,
    message: 'All Purchase report get successfully',
    meta,
    data,
  });
});

export const getDashboardProductReportController = catchAsync(
  async (req, res) => {
    const result = await getDashboardProductReportService();

    res.status(200).json({
      success: true,
      message: 'Dashboard product report get successfully',
      data: result,
    });
  },
);

export const getDashboardOrderReportController = catchAsync(
  async (req, res) => {
    const result = await getDashboardOrderReportService();

    res.status(200).json({
      success: true,
      message: 'Dashboard order report get successfully',
      data: result,
    });
  },
);

export const getDashboardSalesReportController = catchAsync(
  async (req, res) => {
    const result = await getDashboardSalesReportService();

    res.status(200).json({
      success: true,
      message: 'Dashboard sales report get successfully',
      data: result,
    });
  },
);

export const getDashboardPurchaseReportController = catchAsync(
  async (req, res) => {
    const result = await getDashboardPurchaseReportService();

    res.status(200).json({
      success: true,
      message: 'Dashboard purchase report get successfully',
      data: result,
    });
  },
);

export const getTopCategoriesBySalesController = catchAsync(
  async (req, res) => {
    const result = await getTopCategoriesBySalesService();

    res.status(200).json({
      success: true,
      message: 'Top categories by sales report get successfully',
      data: result,
    });
  },
);

export const getTopProductsBySalesController = catchAsync(async (req, res) => {
  const result = await getTopProductsBySalesService();

  res.status(200).json({
    success: true,
    message: 'Top products by sales report get successfully',
    data: result,
  });
});

export const getTopCustomersController = catchAsync(async (req, res) => {
  const result = await getTopCustomersService();

  res.status(200).json({
    success: true,
    message: 'Top products by sales report get successfully',
    data: result,
  });
});

export const getDailyOrdersReportController = catchAsync(async (req, res) => {
  const result = await getDailyOrdersReportService();

  res.status(200).json({
    success: true,
    message: 'Daily orders report fetched successfully',
    data: result,
  });
});

export const getTotalDiscountAmountController = catchAsync(async (req, res) => {
  const result = await getTotalDiscountAmountService();

  res.status(200).json({
    success: true,
    message: 'Total discount amount fetched successfully',
    data: result,
  });
});

export const getShippingRevenueController = catchAsync(async (req, res) => {
  const result = await getShippingRevenueService();

  res.status(200).json({
    success: true,
    message: 'Shipping revenue fetched successfully',
    data: result,
  });
});

export const getTotalOrderPurchaseAmountController = catchAsync(
  async (req, res) => {
    const result = await getTotalOrderPurchaseAmountService();

    res.status(200).json({
      success: true,
      message: 'Total order purchase amount fetched successfully',
      data: result,
    });
  },
);

export const getOrderCountByStatusController = catchAsync(async (req, res) => {
  const result = await getOrderCountByStatusService();

  res.status(200).json({
    success: true,
    message: 'Total order count by status fetched successfully',
    data: result,
  });
});
