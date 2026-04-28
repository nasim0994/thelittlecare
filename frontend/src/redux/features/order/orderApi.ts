import { baseApi } from "@/redux/baseApi";

export const orderApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addOrder: builder.mutation({
      query: (data) => ({
        url: "/order/add",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["order"],
    }),
    getAllOrder: builder.query({
      query: (query) => ({
        url: "/order/all",
        method: "GET",
        params: query,
      }),
      providesTags: ["order"],
    }),
    getOrderById: builder.query({
      query: (id) => ({
        url: `/order/${id}`,
        method: "GET",
      }),
      providesTags: ["order"],
    }),
    trackOrder: builder.query({
      query: (query) => ({
        url: `/order/track`,
        method: "GET",
        params: query,
      }),
      providesTags: ["order"],
    }),
    updateOrder: builder.mutation({
      query: ({ id, data }) => ({
        url: `/order/update/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["order"],
    }),
    deleteOrder: builder.mutation({
      query: (id) => ({
        url: `/order/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["order"],
    }),
    deleteMultiOrder: builder.mutation({
      query: (ids) => ({
        url: `/order/delete/multi`,
        method: "DELETE",
        body: { ids },
      }),
      invalidatesTags: ["order"],
    }),

    updateOrderStatus: builder.mutation({
      query: ({ id, data }) => ({
        url: `/order/update/status/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["order"],
    }),
  }),
});

export const {
  useAddOrderMutation,
  useGetAllOrderQuery,
  useGetOrderByIdQuery,
  useUpdateOrderMutation,
  useDeleteOrderMutation,
  useLazyTrackOrderQuery,
  useUpdateOrderStatusMutation,
  useDeleteMultiOrderMutation,
} = orderApi;
