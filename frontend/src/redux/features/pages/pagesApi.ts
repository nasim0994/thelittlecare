import { baseApi } from "@/redux/baseApi";

export const pagesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addPages: builder.mutation({
      query: (data) => ({
        url: "/pages/add",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["pages"],
    }),
    getAllPages: builder.query({
      query: (query) => ({
        url: "/pages/all",
        method: "GET",
        params: query,
      }),
      providesTags: ["pages"],
    }),
    getPagesById: builder.query({
      query: (id) => ({
        url: `/pages/${id}`,
        method: "GET",
      }),
      providesTags: ["pages"],
    }),
    updatePages: builder.mutation({
      query: ({ id, data }) => ({
        url: `/pages/update/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["pages"],
    }),
    deletePages: builder.mutation({
      query: (id) => ({
        url: `/pages/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["pages"],
    }),
  }),
});

export const {
  useAddPagesMutation,
  useGetAllPagesQuery,
  useGetPagesByIdQuery,
  useUpdatePagesMutation,
  useDeletePagesMutation,
} = pagesApi;
