import { baseApi } from "@/redux/baseApi";

export const paymentGatewayApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addPaymentGateway: builder.mutation({
      query: (data) => ({
        url: `/paymentGateway/add`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["paymentGateway"],
    }),

    getPaymentGateway: builder.query({
      query: () => ({
        url: "/paymentGateway",
      }),
      providesTags: ["paymentGateway"],
    }),

    updatePaymentGateway: builder.mutation({
      query: ({ data, id }) => ({
        url: `/paymentGateway/update/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["paymentGateway"],
    }),
  }),
});

export const {
  useAddPaymentGatewayMutation,
  useGetPaymentGatewayQuery,
  useUpdatePaymentGatewayMutation,
} = paymentGatewayApi;
