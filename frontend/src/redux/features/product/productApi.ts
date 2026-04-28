import { baseApi } from "@/redux/baseApi";

export const productApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addProduct: builder.mutation({
      query: (data) => ({
        url: "/product/add",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["product"],
    }),
    getAllProduct: builder.query({
      query: (query) => ({
        url: "/product/all",
        method: "GET",
        params: query,
      }),
      providesTags: ["product"],
    }),
    getAllShopProduct: builder.query({
      query: (query) => ({
        url: "/product/all-shop",
        method: "GET",
        params: query,
      }),
      providesTags: ["product"],
    }),
    getProductById: builder.query({
      query: (id) => ({
        url: `/product/${id}`,
        method: "GET",
      }),
      providesTags: ["product"],
    }),
    getProductBySlug: builder.query({
      query: (slug) => ({
        url: `/product/slug/${slug}`,
        method: "GET",
      }),
      providesTags: ["product"],
    }),
    updateProduct: builder.mutation({
      query: ({ id, data }) => ({
        url: `/product/update/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["product"],
    }),
    deleteProduct: builder.mutation({
      query: (id) => ({
        url: `/product/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["product"],
    }),
    toggleFeatureProduct: builder.mutation({
      query: (id) => ({
        url: `/product/toggle-feature/${id}`,
        method: "PATCH",
      }),
      invalidatesTags: ["product"],
    }),
    toggleActiveProduct: builder.mutation({
      query: (id) => ({
        url: `/product/toggle-active/${id}`,
        method: "PATCH",
      }),
      invalidatesTags: ["product"],
    }),
  }),
});

export const {
  useAddProductMutation,
  useGetAllProductQuery,
  useGetAllShopProductQuery,
  useGetProductByIdQuery,
  useGetProductBySlugQuery,
  useUpdateProductMutation,
  useDeleteProductMutation,

  useToggleFeatureProductMutation,
  useToggleActiveProductMutation,
} = productApi;
