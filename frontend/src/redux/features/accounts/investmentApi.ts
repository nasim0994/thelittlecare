import { baseApi } from '@/redux/baseApi';

export const investmentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addInvestment: builder.mutation({
      query: (newData) => ({
        url: '/investment/add',
        method: 'POST',
        body: newData,
      }),
      invalidatesTags: ['investment'],
    }),
    getAllInvestment: builder.query({
      query: (query) => ({
        url: '/investment/all',
        method: 'GET',
        params: query,
      }),
      providesTags: ['investment'],
    }),
    getInvestmentById: builder.query({
      query: (id) => ({
        url: `/investment/${id}`,
        method: 'GET',
      }),
      providesTags: ['investment'],
    }),
    updateInvestment: builder.mutation({
      query: ({ id, newData }) => ({
        url: `/investment/update/${id}`,
        method: 'PUT',
        body: newData,
      }),
      invalidatesTags: ['investment'],
    }),
    deleteInvestment: builder.mutation({
      query: (id) => ({
        url: `/investment/delete/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['investment'],
    }),
  }),
});

export const {
  useAddInvestmentMutation,
  useGetAllInvestmentQuery,
  useGetInvestmentByIdQuery,
  useUpdateInvestmentMutation,
  useDeleteInvestmentMutation,
} = investmentApi;
