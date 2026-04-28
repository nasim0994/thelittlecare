import { baseApi } from "@/redux/baseApi";

export const paymentMethodApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addPaymentMethod: builder.mutation({
      query: (data) => ({
        url: `/payment-method/add`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["paymentMethod"],
    }),

    getAllPaymentMethod: builder.query({
      query: (query) => ({
        url: "/payment-method/all",
        method: "GET",
        params: query,
      }),
      providesTags: ["paymentMethod"],
    }),

    getPaymentMethodById: builder.query({
      query: (id) => ({
        url: `/payment-method/${id}`,
        method: "GET",
      }),
      providesTags: ["paymentMethod"],
    }),

    editPaymentMethod: builder.mutation({
      query: ({ id, data }) => ({
        url: `/payment-method/update/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["paymentMethod"],
    }),

    deletePaymentMethod: builder.mutation({
      query: (id) => ({
        url: `/payment-method/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["paymentMethod"],
    }),
  }),
});

export const {
  useAddPaymentMethodMutation,
  useGetAllPaymentMethodQuery,
  useDeletePaymentMethodMutation,
  useGetPaymentMethodByIdQuery,
  useEditPaymentMethodMutation,
} = paymentMethodApi;
