import { baseApi } from "@/redux/baseApi";

export const expenseCategoryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addExpenseCategory: builder.mutation({
      query: (newData) => ({
        url: "/expense-category/add",
        method: "POST",
        body: newData,
      }),
      invalidatesTags: ["expenseCategory"],
    }),
    getAllExpenseCategory: builder.query({
      query: (query) => ({
        url: "/expense-category/all",
        method: "GET",
        params: query,
      }),
      providesTags: ["expenseCategory"],
    }),
    getExpenseCategoryById: builder.query({
      query: (id) => ({
        url: `/expense-category/${id}`,
        method: "GET",
      }),
      providesTags: ["expenseCategory"],
    }),
    updateExpenseCategory: builder.mutation({
      query: ({ id, data }) => ({
        url: `/expense-category/update/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["expenseCategory"],
    }),
    deleteExpenseCategory: builder.mutation({
      query: (id) => ({
        url: `/expense-category/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["expenseCategory"],
    }),
  }),
});

export const {
  useAddExpenseCategoryMutation,
  useGetAllExpenseCategoryQuery,
  useGetExpenseCategoryByIdQuery,
  useUpdateExpenseCategoryMutation,
  useDeleteExpenseCategoryMutation,
} = expenseCategoryApi;
