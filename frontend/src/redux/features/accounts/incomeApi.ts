import { baseApi } from "@/redux/baseApi";

export const incomeApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addIncome: builder.mutation({
      query: (newData) => ({
        url: "/income/add",
        method: "POST",
        body: newData,
      }),
      invalidatesTags: ["income"],
    }),
    getAllIncome: builder.query({
      query: (query) => ({
        url: "/income/all",
        method: "GET",
        params: query,
      }),
      providesTags: ["income"],
    }),
    getIncomeById: builder.query({
      query: (id) => ({
        url: `/income/${id}`,
        method: "GET",
      }),
      providesTags: ["income"],
    }),
    updateIncome: builder.mutation({
      query: ({ id, newData }) => ({
        url: `/income/update/${id}`,
        method: "PUT",
        body: newData,
      }),
      invalidatesTags: ["income"],
    }),
    deleteIncome: builder.mutation({
      query: (id) => ({
        url: `/income/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["income"],
    }),
  }),
});

export const {
  useAddIncomeMutation,
  useGetAllIncomeQuery,
  useGetIncomeByIdQuery,
  useUpdateIncomeMutation,
  useDeleteIncomeMutation,
} = incomeApi;
