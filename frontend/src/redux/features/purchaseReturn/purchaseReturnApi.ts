import { baseApi } from "@/redux/baseApi";

export const purchaseReturnApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addPurchaseReturn: builder.mutation({
      query: (data) => ({
        url: `/purchase-return/add`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["purchaseReturn"],
    }),

    getAllPurchaseReturn: builder.query({
      query: (query) => ({
        url: "/purchase-return/all",
        method: "GET",
        params: query,
      }),
      providesTags: ["purchaseReturn"],
    }),

    getPurchaseReturnById: builder.query({
      query: (id) => ({
        url: `/purchase-return/${id}`,
        method: "GET",
      }),
      providesTags: ["purchaseReturn"],
    }),

    editPurchaseReturn: builder.mutation({
      query: ({ id, data }) => ({
        url: `/purchase-return/update/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["purchaseReturn"],
    }),

    deletePurchaseReturn: builder.mutation({
      query: (id) => ({
        url: `/purchase-return/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["purchaseReturn"],
    }),
  }),
});

export const {
  useAddPurchaseReturnMutation,
  useGetAllPurchaseReturnQuery,
  useDeletePurchaseReturnMutation,
  useGetPurchaseReturnByIdQuery,
  useEditPurchaseReturnMutation,
} = purchaseReturnApi;
