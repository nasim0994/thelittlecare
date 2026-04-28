import { baseApi } from '@/redux/baseApi';

export const assetApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addAsset: builder.mutation({
      query: (newData) => ({
        url: '/asset/add',
        method: 'POST',
        body: newData,
      }),
      invalidatesTags: ['asset'],
    }),
    getAllAsset: builder.query({
      query: (query) => ({
        url: '/asset/all',
        method: 'GET',
        params: query,
      }),
      providesTags: ['asset'],
    }),
    getAssetById: builder.query({
      query: (id) => ({
        url: `/asset/${id}`,
        method: 'GET',
      }),
      providesTags: ['asset'],
    }),
    updateAsset: builder.mutation({
      query: ({ id, newData }) => ({
        url: `/asset/update/${id}`,
        method: 'PUT',
        body: newData,
      }),
      invalidatesTags: ['asset'],
    }),
    deleteAsset: builder.mutation({
      query: (id) => ({
        url: `/asset/delete/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['asset'],
    }),
  }),
});

export const {
  useAddAssetMutation,
  useGetAllAssetQuery,
  useGetAssetByIdQuery,
  useUpdateAssetMutation,
  useDeleteAssetMutation,
} = assetApi;
