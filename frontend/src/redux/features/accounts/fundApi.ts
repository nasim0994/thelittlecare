import { baseApi } from "@/redux/baseApi";

export const fundApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addFund: builder.mutation({
      query: (newData) => ({
        url: "/fund/add",
        method: "POST",
        body: newData,
      }),
      invalidatesTags: ["fund"],
    }),
    getAllFund: builder.query({
      query: (query) => ({
        url: "/fund/all",
        method: "GET",
        params: query,
      }),
      providesTags: ["fund"],
    }),
    getFundById: builder.query({
      query: (id) => ({
        url: `/fund/${id}`,
        method: "GET",
      }),
      providesTags: ["fund"],
    }),
    updateFund: builder.mutation({
      query: ({ id, newData }) => ({
        url: `/fund/update/${id}`,
        method: "PUT",
        body: newData,
      }),
      invalidatesTags: ["fund"],
    }),
    deleteFund: builder.mutation({
      query: (id) => ({
        url: `/fund/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["fund"],
    }),
  }),
});

export const {
  useAddFundMutation,
  useGetAllFundQuery,
  useGetFundByIdQuery,
  useUpdateFundMutation,
  useDeleteFundMutation,
} = fundApi;
