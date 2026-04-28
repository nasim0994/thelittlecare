import { baseApi } from "@/redux/baseApi";

export const transactionApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addTransaction: builder.mutation({
      query: (newData) => ({
        url: "/transaction/add",
        method: "POST",
        body: newData,
      }),
      invalidatesTags: ["transaction"],
    }),
    getAllTransaction: builder.query({
      query: (query) => ({
        url: "/transaction/all",
        method: "GET",
        params: query,
      }),
      providesTags: ["transaction"],
    }),
    getTransactionById: builder.query({
      query: (id) => ({
        url: `/transaction/${id}`,
        method: "GET",
      }),
      providesTags: ["transaction"],
    }),
    updateTransaction: builder.mutation({
      query: ({ id, newData }) => ({
        url: `/transaction/update/${id}`,
        method: "PUT",
        body: newData,
      }),
      invalidatesTags: ["transaction"],
    }),
    deleteTransaction: builder.mutation({
      query: (id) => ({
        url: `/transaction/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["transaction"],
    }),
  }),
});

export const {
  useAddTransactionMutation,
  useGetAllTransactionQuery,
  useGetTransactionByIdQuery,
  useUpdateTransactionMutation,
  useDeleteTransactionMutation,
} = transactionApi;
