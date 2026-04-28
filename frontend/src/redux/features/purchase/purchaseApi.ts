import { baseApi } from "@/redux/baseApi";

export const purchaseApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addPurchase: builder.mutation({
      query: (data) => ({
        url: `/purchase/add`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["purchase"],
    }),

    getAllPurchase: builder.query({
      query: (query) => ({
        url: "/purchase/all",
        method: "GET",
        params: query,
      }),
      providesTags: ["purchase"],
    }),

    getPurchaseById: builder.query({
      query: (id) => ({
        url: `/purchase/${id}`,
        method: "GET",
      }),
      providesTags: ["purchase"],
    }),

    editPurchase: builder.mutation({
      query: ({ id, formattedData }) => ({
        url: `/purchase/update/${id}`,
        method: "PUT",
        body: formattedData,
      }),
      invalidatesTags: ["purchase"],
    }),

    updatePurchaseStatus: builder.mutation({
      query: ({ id, status }) => ({
        url: `/purchase/update/status/${id}`,
        method: "PUT",
        body: { status },
      }),
      invalidatesTags: ["purchase"],
    }),

    deletePurchase: builder.mutation({
      query: (id) => ({
        url: `/purchase/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["purchase"],
    }),

    getAllSupplierDue: builder.query({
      query: (query) => ({
        url: "/purchase/supplier/due/all",
        method: "GET",
        params: query,
      }),
      providesTags: ["purchase"],
    }),
  }),
});

export const {
  useAddPurchaseMutation,
  useGetAllPurchaseQuery,
  useDeletePurchaseMutation,
  useGetPurchaseByIdQuery,
  useEditPurchaseMutation,
  useUpdatePurchaseStatusMutation,

  useGetAllSupplierDueQuery,
} = purchaseApi;
