import { baseApi } from "@/redux/baseApi";

export const subSubCategoryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addSubSubCategory: builder.mutation({
      query: (data) => ({
        url: "/subSubCategory/add",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["subSubCategory"],
    }),
    getAllSubSubCategory: builder.query({
      query: (query) => ({
        url: "/subSubCategory/all",
        method: "GET",
        params: query,
      }),
      providesTags: ["subSubCategory"],
    }),
    getSubSubCategoryById: builder.query({
      query: (id) => ({
        url: `/subSubCategory/${id}`,
        method: "GET",
      }),
      providesTags: ["subSubCategory"],
    }),
    updateSubSubCategory: builder.mutation({
      query: ({ id, data }) => ({
        url: `/subSubCategory/update/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["subSubCategory"],
    }),
    deleteSubSubCategory: builder.mutation({
      query: (id) => ({
        url: `/subSubCategory/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["subSubCategory"],
    }),
  }),
});

export const {
  useAddSubSubCategoryMutation,
  useGetAllSubSubCategoryQuery,
  useGetSubSubCategoryByIdQuery,
  useUpdateSubSubCategoryMutation,
  useDeleteSubSubCategoryMutation,
} = subSubCategoryApi;
