import { baseApi } from "@/redux/baseApi";

export const flashSaleApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addFlashSale: builder.mutation({
      query: (data) => ({
        url: `/flash-Sale/add`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["flashSale"],
    }),

    getFlashSale: builder.query({
      query: () => ({
        url: "/flash-Sale/all",
      }),
      providesTags: ["flashSale"],
    }),

    getActiveFlashSale: builder.query({
      query: () => ({
        url: "/flash-Sale/active",
      }),
      providesTags: ["flashSale"],
    }),

    getFlashSaleById: builder.query({
      query: (id) => ({
        url: `/flash-Sale/${id}`,
      }),
      providesTags: ["flashSale"],
    }),

    toggleFlashSaleStatus: builder.mutation({
      query: (id) => ({
        url: `/flash-Sale/toggle/${id}`,
        method: "PATCH",
      }),
      invalidatesTags: ["flashSale"],
    }),

    updateFlashSale: builder.mutation({
      query: ({ id, data }) => ({
        url: `/flash-Sale/update/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["flashSale"],
    }),

    deleteFlashSale: builder.mutation({
      query: (id) => ({
        url: `/flash-Sale/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["flashSale"],
    }),
  }),
});

export const {
  useAddFlashSaleMutation,
  useGetFlashSaleQuery,
  useGetActiveFlashSaleQuery,
  useToggleFlashSaleStatusMutation,
  useDeleteFlashSaleMutation,
  useGetFlashSaleByIdQuery,
  useUpdateFlashSaleMutation,
} = flashSaleApi;
