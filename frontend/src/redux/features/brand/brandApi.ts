import { baseApi } from "@/redux/baseApi";

export const brandApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addBrand: builder.mutation({
      query: (data) => ({
        url: "/brand/add",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["brand"],
    }),
    getAllBrand: builder.query({
      query: (query) => ({
        url: "/brand/all",
        method: "GET",
        params: query,
      }),
      providesTags: ["brand"],
    }),
    getBrandById: builder.query({
      query: (id) => ({
        url: `/brand/${id}`,
        method: "GET",
      }),
      providesTags: ["brand"],
    }),
    updateBrand: builder.mutation({
      query: ({ id, data }) => ({
        url: `/brand/update/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["brand"],
    }),
    deleteBrand: builder.mutation({
      query: (id) => ({
        url: `/brand/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["brand"],
    }),
  }),
});

export const {
  useAddBrandMutation,
  useGetAllBrandQuery,
  useGetBrandByIdQuery,
  useUpdateBrandMutation,
  useDeleteBrandMutation,
} = brandApi;
