import { baseApi } from "@/redux/baseApi";

export const subCategoryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addSubCategory: builder.mutation({
      query: (data) => ({
        url: "/subCategory/add",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["subCategory"],
    }),
    getAllSubCategory: builder.query({
      query: (query) => ({
        url: "/subCategory/all",
        method: "GET",
        params: query,
      }),
      providesTags: ["subCategory"],
    }),
    getSubCategoryById: builder.query({
      query: (id) => ({
        url: `/subCategory/${id}`,
        method: "GET",
      }),
      providesTags: ["subCategory"],
    }),
    updateSubCategory: builder.mutation({
      query: ({ id, data }) => ({
        url: `/subCategory/update/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["subCategory"],
    }),
    deleteSubCategory: builder.mutation({
      query: (id) => ({
        url: `/subCategory/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["subCategory"],
    }),
  }),
});

export const {
  useAddSubCategoryMutation,
  useGetAllSubCategoryQuery,
  useGetSubCategoryByIdQuery,
  useUpdateSubCategoryMutation,
  useDeleteSubCategoryMutation,
} = subCategoryApi;
