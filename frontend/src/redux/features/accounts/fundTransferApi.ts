import { baseApi } from "@/redux/baseApi";

export const fundTransferApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addFundTransfer: builder.mutation({
      query: (newData) => ({
        url: "/fund-transfer/add",
        method: "POST",
        body: newData,
      }),
      invalidatesTags: ["fundTransfer"],
    }),
    getAllFundTransfer: builder.query({
      query: (query) => ({
        url: "/fund-transfer/all",
        method: "GET",
        params: query,
      }),
      providesTags: ["fundTransfer"],
    }),
    getFundTransferById: builder.query({
      query: (id) => ({
        url: `/fund-transfer/${id}`,
        method: "GET",
      }),
      providesTags: ["fundTransfer"],
    }),
    updateFundTransfer: builder.mutation({
      query: ({ id, data }) => ({
        url: `/fund-transfer/update/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["fundTransfer"],
    }),
    deleteFundTransfer: builder.mutation({
      query: (id) => ({
        url: `/fund-transfer/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["fundTransfer"],
    }),
  }),
});

export const {
  useAddFundTransferMutation,
  useGetAllFundTransferQuery,
  useGetFundTransferByIdQuery,
  useUpdateFundTransferMutation,
  useDeleteFundTransferMutation,
} = fundTransferApi;
