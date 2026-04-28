import { baseApi } from "@/redux/baseApi";

export const expenseApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addExpense: builder.mutation({
      query: (newData) => ({
        url: "/expense/add",
        method: "POST",
        body: newData,
      }),
      invalidatesTags: ["expense"],
    }),
    getAllExpense: builder.query({
      query: (query) => ({
        url: "/expense/all",
        method: "GET",
        params: query,
      }),
      providesTags: ["expense"],
    }),
    getExpenseById: builder.query({
      query: (id) => ({
        url: `/expense/${id}`,
        method: "GET",
      }),
      providesTags: ["expense"],
    }),
    updateExpense: builder.mutation({
      query: ({ id, newData }) => ({
        url: `/expense/update/${id}`,
        method: "PUT",
        body: newData,
      }),
      invalidatesTags: ["expense"],
    }),
    deleteExpense: builder.mutation({
      query: (id) => ({
        url: `/expense/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["expense"],
    }),
  }),
});

export const {
  useAddExpenseMutation,
  useGetAllExpenseQuery,
  useGetExpenseByIdQuery,
  useUpdateExpenseMutation,
  useDeleteExpenseMutation,
} = expenseApi;
