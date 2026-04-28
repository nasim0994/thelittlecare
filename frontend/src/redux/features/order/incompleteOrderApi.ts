import { baseApi } from "@/redux/baseApi";

export const incompleteOrderApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addIncompleteOrder: builder.mutation({
      query: (data) => ({
        url: "/incompleteOrder/add",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["incompleteOrder"],
    }),
    getAllIncompleteOrder: builder.query({
      query: (query) => ({
        url: "/incompleteOrder/all",
        method: "GET",
        params: query,
      }),
      providesTags: ["incompleteOrder"],
    }),
    getIncompleteOrderById: builder.query({
      query: (id) => ({
        url: `/incompleteOrder/${id}`,
        method: "GET",
      }),
      providesTags: ["incompleteOrder"],
    }),
    updateIncompleteOrder: builder.mutation({
      query: ({ id, data }) => ({
        url: `/incompleteOrder/update/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["incompleteOrder"],
    }),
    deleteIncompleteOrder: builder.mutation({
      query: (id) => ({
        url: `/incompleteOrder/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["incompleteOrder"],
    }),
    deleteMultiIncompleteOrder: builder.mutation({
      query: (ids) => ({
        url: `/incompleteOrder/delete/multi`,
        method: "DELETE",
        body: { ids },
      }),
      invalidatesTags: ["incompleteOrder"],
    }),
  }),
});

export const {
  useAddIncompleteOrderMutation,
  useGetAllIncompleteOrderQuery,
  useGetIncompleteOrderByIdQuery,
  useUpdateIncompleteOrderMutation,
  useDeleteIncompleteOrderMutation,
  useDeleteMultiIncompleteOrderMutation,
} = incompleteOrderApi;
