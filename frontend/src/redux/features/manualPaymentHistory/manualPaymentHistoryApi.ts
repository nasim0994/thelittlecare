import { baseApi } from "@/redux/baseApi";

export const manualPaymentHistoryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllManualPaymentHistory: builder.query({
      query: (query) => ({
        url: "/manual-payment-history/all",
        method: "GET",
        params: query,
      }),
      providesTags: ["manualPaymentHistory"],
    }),
    getManualPaymentHistoryById: builder.query({
      query: (id) => ({
        url: `/manual-payment-history/${id}`,
        method: "GET",
      }),
      providesTags: ["manualPaymentHistory"],
    }),
    updateManualPaymentHistory: builder.mutation({
      query: ({ id, data }) => ({
        url: `/manual-payment-history/update/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["manualPaymentHistory", "order"],
    }),
    updateManualPaymentHistoryStatus: builder.mutation({
      query: ({ id, data }) => ({
        url: `/manual-payment-history/update/status/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["manualPaymentHistory", "order"],
    }),
    deleteManualPaymentHistory: builder.mutation({
      query: (id) => ({
        url: `/manual-payment-history/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["manualPaymentHistory", "order"],
    }),
  }),
});

export const {
  useGetAllManualPaymentHistoryQuery,
  useGetManualPaymentHistoryByIdQuery,
  useUpdateManualPaymentHistoryMutation,
  useDeleteManualPaymentHistoryMutation,
  useUpdateManualPaymentHistoryStatusMutation,
} = manualPaymentHistoryApi;
