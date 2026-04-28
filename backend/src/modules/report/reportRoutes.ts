import express from 'express';
import {
  getDailyOrdersReportController,
  getDashboardOrderReportController,
  getDashboardProductReportController,
  getDashboardPurchaseReportController,
  getDashboardSalesReportController,
  getOrderCountByStatusController,
  getPurchaseReportController,
  getSalesReportController,
  getShippingRevenueController,
  getTopCategoriesBySalesController,
  getTopCustomersController,
  getTopProductsBySalesController,
  getTotalDiscountAmountController,
  getTotalOrderPurchaseAmountController,
} from './reportController';
import { verifyPermission } from '../../middlewares/verifyPermission';
const Router = express.Router();

Router.get(
  '/sales',
  verifyPermission('report', 'read'),
  getSalesReportController,
);
Router.get(
  '/purchase',
  verifyPermission('report', 'read'),
  getPurchaseReportController,
);
Router.get(
  '/dashboard-product',
  verifyPermission('report', 'read'),
  getDashboardProductReportController,
);
Router.get(
  '/dashboard-order',
  verifyPermission('report', 'read'),
  getDashboardOrderReportController,
);
Router.get(
  '/dashboard-sales',
  verifyPermission('report', 'read'),
  getDashboardSalesReportController,
);
Router.get(
  '/dashboard-purchase',
  verifyPermission('report', 'read'),
  getDashboardPurchaseReportController,
);
Router.get(
  '/top-categories-by-sales',
  verifyPermission('report', 'read'),
  getTopCategoriesBySalesController,
);
Router.get(
  '/top-products-by-sales',
  verifyPermission('report', 'read'),
  getTopProductsBySalesController,
);
Router.get(
  '/top-customers',
  verifyPermission('report', 'read'),
  getTopCustomersController,
);
Router.get(
  '/daily-orders',
  verifyPermission('report', 'read'),
  getDailyOrdersReportController,
);
Router.get(
  '/total-discount-amount',
  verifyPermission('report', 'read'),
  getTotalDiscountAmountController,
);
Router.get(
  '/shipping-revenue',
  verifyPermission('report', 'read'),
  getShippingRevenueController,
);
Router.get(
  '/total-order-purchase-amount',
  verifyPermission('report', 'read'),
  getTotalOrderPurchaseAmountController,
);
Router.get('/order-count-by-status', getOrderCountByStatusController);

export const reportRoute = Router;
