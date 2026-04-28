import { baseApi } from '@/redux/baseApi';

export const assetCategoryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addAssetCategory: builder.mutation({
      query: (newData) => ({
        url: '/asset-category/add',
        method: 'POST',
        body: newData,
      }),
      invalidatesTags: ['assetCategory'],
    }),
    getAllAssetCategory: builder.query({
      query: (query) => ({
        url: '/asset-category/all',
        method: 'GET',
        params: query,
      }),
      providesTags: ['assetCategory'],
    }),
    getAssetCategoryById: builder.query({
      query: (id) => ({
        url: `/asset-category/${id}`,
        method: 'GET',
      }),
      providesTags: ['assetCategory'],
    }),
    updateAssetCategory: builder.mutation({
      query: ({ id, data }) => ({
        url: `/asset-category/update/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['assetCategory'],
    }),
    deleteAssetCategory: builder.mutation({
      query: (id) => ({
        url: `/asset-category/delete/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['assetCategory'],
    }),
  }),
});

export const {
  useAddAssetCategoryMutation,
  useGetAllAssetCategoryQuery,
  useGetAssetCategoryByIdQuery,
  useUpdateAssetCategoryMutation,
  useDeleteAssetCategoryMutation,
} = assetCategoryApi;
