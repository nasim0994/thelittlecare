import { baseApi } from "@/redux/baseApi";

export const couponApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addCoupon: builder.mutation({
      query: (data) => ({
        url: "/coupon/add",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["coupon"],
    }),
    getAllCoupon: builder.query({
      query: (query) => ({
        url: "/coupon/all",
        method: "GET",
        params: query,
      }),
      providesTags: ["coupon"],
    }),
    getCouponById: builder.query({
      query: (id) => ({
        url: `/coupon/${id}`,
        method: "GET",
      }),
      providesTags: ["coupon"],
    }),
    updateCoupon: builder.mutation({
      query: ({ id, data }) => ({
        url: `/coupon/update/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["coupon"],
    }),
    deleteCoupon: builder.mutation({
      query: (id) => ({
        url: `/coupon/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["coupon"],
    }),
    applyCoupon: builder.mutation({
      query: (data) => ({
        url: "/coupon/apply",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["coupon"],
    }),
    checkCoupon: builder.query({
      query: (data) => ({
        url: `/coupon/check?coupon=${data.coupon}&totalShopping=${data.totalShopping}`,
        method: "GET",
      }),
      providesTags: ["coupon"],
    }),
  }),
});

export const {
  useAddCouponMutation,
  useGetAllCouponQuery,
  useGetCouponByIdQuery,
  useUpdateCouponMutation,
  useDeleteCouponMutation,
  useApplyCouponMutation,
  useCheckCouponQuery,
} = couponApi;
