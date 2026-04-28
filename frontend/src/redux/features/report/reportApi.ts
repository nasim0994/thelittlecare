import { baseApi } from "@/redux/baseApi";

export const reportApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getSalesReport: builder.query({
      query: (query) => ({
        url: "/report/sales",
        params: query,
      }),
      providesTags: ["report"],
    }),
    getPurchaseReport: builder.query({
      query: (query) => ({
        url: "/report/purchase",
        params: query,
      }),
      providesTags: ["report"],
    }),
    getDashboardProductReport: builder.query({
      query: () => ({
        url: "/report/dashboard-product",
      }),
      providesTags: ["report"],
    }),
    getDashboardOrderReport: builder.query({
      query: () => ({
        url: "/report/dashboard-order",
      }),
      providesTags: ["report"],
    }),
    getDashboardSalesReport: builder.query({
      query: () => ({
        url: "/report/dashboard-sales",
      }),
      providesTags: ["report"],
    }),
    getDashboardPurchaseReport: builder.query({
      query: () => ({
        url: "/report/dashboard-purchase",
      }),
      providesTags: ["report"],
    }),
    getDashboardTopCategories: builder.query({
      query: () => ({
        url: "/report/top-categories-by-sales",
      }),
      providesTags: ["report"],
    }),
    getDashboardTopProducts: builder.query({
      query: () => ({
        url: "/report/top-products-by-sales",
      }),
      providesTags: ["report"],
    }),
    getDashboardTopCustomers: builder.query({
      query: () => ({
        url: "/report/top-customers",
      }),
      providesTags: ["report"],
    }),
    getDailyOrdersReport: builder.query({
      query: () => ({
        url: "/report/daily-orders",
      }),
      providesTags: ["report"],
    }),
    getTotalDiscountAmount: builder.query({
      query: () => ({
        url: "/report/total-discount-amount",
      }),
      providesTags: ["report"],
    }),
    getShippingRevenue: builder.query({
      query: () => ({
        url: "/report/shipping-revenue",
      }),
      providesTags: ["report"],
    }),
    getTotalOrderPurchaseAmount: builder.query({
      query: () => ({
        url: "/report/total-order-purchase-amount",
      }),
      providesTags: ["report"],
    }),
    getOrderCountByStatus: builder.query({
      query: () => ({
        url: "/report/order-count-by-status",
      }),
      providesTags: ["report"],
    }),
  }),
});

export const {
  useGetSalesReportQuery,
  useGetPurchaseReportQuery,
  useGetDashboardProductReportQuery,
  useGetDashboardOrderReportQuery,
  useGetDashboardSalesReportQuery,
  useGetDashboardPurchaseReportQuery,
  useGetDashboardTopCategoriesQuery,
  useGetDashboardTopProductsQuery,
  useGetDashboardTopCustomersQuery,
  useGetDailyOrdersReportQuery,
  useGetTotalDiscountAmountQuery,
  useGetShippingRevenueQuery,
  useGetTotalOrderPurchaseAmountQuery,
  useGetOrderCountByStatusQuery,
} = reportApi;
