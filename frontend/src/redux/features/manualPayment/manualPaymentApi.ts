import { baseApi } from "@/redux/baseApi";

export const manualPaymentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addManualPayment: builder.mutation({
      query: (data) => ({
        url: "/manualPayment/add",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["manualPayment"],
    }),
    getAllManualPayment: builder.query({
      query: (query) => ({
        url: "/manualPayment/all",
        method: "GET",
        params: query,
      }),
      providesTags: ["manualPayment"],
    }),
    getManualPaymentById: builder.query({
      query: (id) => ({
        url: `/manualPayment/${id}`,
        method: "GET",
      }),
      providesTags: ["manualPayment"],
    }),
    updateManualPayment: builder.mutation({
      query: ({ id, data }) => ({
        url: `/manualPayment/update/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["manualPayment"],
    }),
    deleteManualPayment: builder.mutation({
      query: (id) => ({
        url: `/manualPayment/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["manualPayment"],
    }),
  }),
});

export const {
  useAddManualPaymentMutation,
  useGetAllManualPaymentQuery,
  useGetManualPaymentByIdQuery,
  useUpdateManualPaymentMutation,
  useDeleteManualPaymentMutation,
} = manualPaymentApi;
