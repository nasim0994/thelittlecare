import { Router } from 'express';
const router = Router();
import { roleRoute } from '../modules/role/roleRoute';
import { userRoute } from '../modules/user/userRoute';
import { authRoute } from '../modules/auth/authRoute';

import { categoryRoute } from '../modules/product/category/categoryRoute';
import { subCategoryRoute } from '../modules/product/subCategory/subCategoryRoute';
import { subSubCategoryRoute } from '../modules/product/subSubCategory/subSubCategoryRoute';
import { brandRoute } from '../modules/product/brand/brandRoute';
import { colorRoute } from '../modules/product/color/colorRoute';
import { tagsRoute } from '../modules/product/tags/tagsRoute';

import { productRoute } from '../modules/product/product/productRoute';
import { reviewRoute } from '../modules/review/reviewRoute';
import { orderRoute } from '../modules/order/orderRoute';
import { couponRoute } from '../modules/coupon/couponRoute';
import { shippingConfigRoute } from '../modules/shippingConfig/shippingConfigRoute';

import { customerRoute } from '../modules/customer/customerRoute';

import { seoRoute } from '../modules/seo/seoRoute';
import { logoRoute } from '../modules/logo/logoRoute';
import { faviconRoute } from '../modules/favicon/faviconRoute';
import { bannerRoute } from '../modules/banner/bannerRoute';
import { aboutRoute } from '../modules/about/aboutRoute';
import { contactRoute } from '../modules/contact/contactRoute';
import { pagesRoute } from '../modules/page/pageRoute';
import { companyInfoRoute } from '../modules/companyInfo/companyInfoRoute';
import { campaignBannerRoute } from '../modules/campaignBanner/campaignBannerRoute';

import { smsConfigRoute } from '../modules/smsConfig/smsConfigRoute';
import { supplierRoute } from '../modules/supplier/supplierRoute';
import { purchaseRoute } from '../modules/purchase/purchaseRoute';
import { flashSaleRoute } from '../modules/flashSale/flashSaleRoute';
import { shopBannerRoute } from '../modules/shopBanner/shopBannerRoute';
import { faqRoute } from '../modules/faq/faqRoute';
import { manualPaymentRoute } from '../modules/manualPayment/manualPaymentRoute';
import { paymentGatewayRoute } from '../modules/paymentGetway/paymentGatewayRoute';
import { smtpConfigRoute } from '../modules/smtpConfig/smtpConfigRoute';
import { courierConfigRoute } from '../modules/courierConfig/courierConfigRoute';
import { popupNoticeRoute } from '../modules/popupNotification/popupNoticeRoute';
import { manualPaymentHistoryRoute } from '../modules/manualPaymentHistory/manualPaymentHistoryRoute';
import { reportRoute } from '../modules/report/reportRoutes';
import { courierRoute } from '../modules/courier/courierRoute';
import { paymentMethodRoute } from '../modules/accounts/paymentMethod/paymentMethodRoute';
import { assetCategoryRoute } from '../modules/accounts/asset/assetCategory/assetCategoryRoute';
import { assetRoute } from '../modules/accounts/asset/asset/assetRoute';
import { expenseCategoryRoute } from '../modules/accounts/expense/expenseCategory/expenseCategoryRoute';
import { expenseRoute } from '../modules/accounts/expense/expense/expenseRoute';
import { investmentRoute } from '../modules/accounts/investment/investmentRoute';
import { incomeRoute } from '../modules/accounts/income/incomeRoute';
import { transactionRoute } from '../modules/accounts/transaction/transactionRoute';
import { fundTransferRoute } from '../modules/accounts/fundTransfer/fundTransferRoute';
import { fraudCheckRoute } from '../modules/fraudCheck/fraudCheckRoute';
import { fundRoute } from '../modules/accounts/fund/fundRoute';
import { featureRoute } from '../modules/feature/featureRoute';
import { headlineRoute } from '../modules/headline/headlineRoute';
import { incompleteOrderRoute } from '../modules/incompleteOrder/incompleteOrderRoute';
import { blogRoute } from '../modules/blog/blogRoute';

const moduleRoutes = [
  {
    path: '/auth',
    route: authRoute,
    permissionRoute: false,
  },
  {
    path: '/user',
    route: userRoute,
    permissionRoute: true,
  },
  {
    path: '/role',
    route: roleRoute,
    permissionRoute: true,
  },
  {
    path: '/supplier',
    route: supplierRoute,
    permissionRoute: true,
  },
  {
    path: '/customer',
    route: customerRoute,
    permissionRoute: true,
  },

  // e-commerce
  {
    path: '/category',
    route: categoryRoute,
    permissionRoute: true,
  },
  {
    path: '/subCategory',
    route: subCategoryRoute,
    permissionRoute: true,
  },
  {
    path: '/subSubCategory',
    route: subSubCategoryRoute,
    permissionRoute: true,
  },
  {
    path: '/brand',
    route: brandRoute,
    permissionRoute: true,
  },
  {
    path: '/color',
    route: colorRoute,
    permissionRoute: true,
  },
  {
    path: '/tags',
    route: tagsRoute,
    permissionRoute: true,
  },
  {
    path: '/product',
    route: productRoute,
    permissionRoute: true,
  },
  {
    path: '/purchase',
    route: purchaseRoute,
    permissionRoute: true,
  },
  {
    path: '/order',
    route: orderRoute,
    permissionRoute: true,
  },
  {
    path: '/incompleteOrder',
    route: incompleteOrderRoute,
    permissionRoute: true,
  },
  {
    path: '/courier',
    route: courierRoute,
    permissionRoute: true,
  },
  {
    path: '/review',
    route: reviewRoute,
    permissionRoute: true,
  },

  // accounts
  {
    path: '/payment-method',
    route: paymentMethodRoute,
    permissionRoute: true,
  },
  {
    path: '/fund',
    route: fundRoute,
    permissionRoute: true,
  },
  {
    path: '/transaction',
    route: transactionRoute,
    permissionRoute: true,
  },
  {
    path: '/fund-transfer',
    route: fundTransferRoute,
    permissionRoute: true,
  },
  {
    path: '/asset-category',
    route: assetCategoryRoute,
    permissionRoute: true,
  },
  {
    path: '/asset',
    route: assetRoute,
    permissionRoute: true,
  },
  {
    path: '/expense-category',
    route: expenseCategoryRoute,
    permissionRoute: true,
  },
  {
    path: '/expense',
    route: expenseRoute,
    permissionRoute: true,
  },
  {
    path: '/income',
    route: incomeRoute,
    permissionRoute: true,
  },
  {
    path: '/investment',
    route: investmentRoute,
    permissionRoute: true,
  },

  // frontend setting
  {
    path: '/logo',
    route: logoRoute,
    permissionRoute: true,
  },
  {
    path: '/favicon',
    route: faviconRoute,
    permissionRoute: true,
  },
  {
    path: '/about',
    route: aboutRoute,
    permissionRoute: true,
  },
  {
    path: '/contact',
    route: contactRoute,
    permissionRoute: true,
  },
  {
    path: '/pages',
    route: pagesRoute,
    permissionRoute: true,
  },
  {
    path: '/faq',
    route: faqRoute,
    permissionRoute: true,
  },
  {
    path: '/feature',
    route: featureRoute,
    permissionRoute: true,
  },
  {
    path: '/headline',
    route: headlineRoute,
    permissionRoute: true,
  },
  {
    path: '/blogs',
    route: blogRoute,
    permissionRoute: true,
  },

  // promo
  {
    path: '/coupon',
    route: couponRoute,
    permissionRoute: true,
  },
  {
    path: '/flash-sale',
    route: flashSaleRoute,
    permissionRoute: true,
  },

  // report
  {
    path: '/report',
    route: reportRoute,
    permissionRoute: true,
  },

  // e-commerce setting
  {
    path: '/companyInfo',
    route: companyInfoRoute,
    permissionRoute: true,
  },
  {
    path: '/shippingConfig',
    route: shippingConfigRoute,
    permissionRoute: true,
  },

  // banner
  {
    path: '/banner',
    route: bannerRoute,
    permissionRoute: true,
  },
  {
    path: '/campaignBanner',
    route: campaignBannerRoute,
    permissionRoute: true,
  },
  {
    path: '/shopBanner',
    route: shopBannerRoute,
    permissionRoute: true,
  },

  // payment method
  {
    path: '/manualPayment',
    route: manualPaymentRoute,
    permissionRoute: true,
  },
  {
    path: '/manual-payment-history',
    route: manualPaymentHistoryRoute,
    permissionRoute: true,
  },
  // payment gateway
  {
    path: '/paymentGateway',
    route: paymentGatewayRoute,
    permissionRoute: true,
  },
  // sms config
  {
    path: '/sms-config',
    route: smsConfigRoute,
    permissionRoute: true,
  },
  {
    path: '/smtp-config',
    route: smtpConfigRoute,
    permissionRoute: true,
  },
  // courier config
  {
    path: '/courier-config',
    route: courierConfigRoute,
    permissionRoute: true,
  },
  // fraud check
  {
    path: '/fraud-check',
    route: fraudCheckRoute,
    permissionRoute: true,
  },
  // popup notice
  {
    path: '/notice',
    route: popupNoticeRoute,
    permissionRoute: true,
  },

  // seo setting
  {
    path: '/seo',
    route: seoRoute,
    permissionRoute: true,
  },
];

moduleRoutes.forEach((route) => router.use(route.path, route.route));

router.get('/permission-routes/all', (req, res) => {
  const routes = moduleRoutes
    .filter((route) => route.permissionRoute)
    .map((route) => route.path.replace('/', ''));

  res.json({
    success: true,
    message: 'All routes get success',
    data: routes,
  });
});

export default router;
