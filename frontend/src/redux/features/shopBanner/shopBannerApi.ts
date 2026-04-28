import { baseApi } from "@/redux/baseApi";

export const shopBannerApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addShopBanner: builder.mutation({
      query: (data) => ({
        url: "/shopBanner/add",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["shopBanner"],
    }),
    getShopBanner: builder.query({
      query: (query) => ({
        url: "/shopBanner",
        method: "GET",
        params: query,
      }),
      providesTags: ["shopBanner"],
    }),
    getShopBannerById: builder.query({
      query: (id) => ({
        url: `/shopBanner/${id}`,
        method: "GET",
      }),
      providesTags: ["shopBanner"],
    }),
    updateShopBanner: builder.mutation({
      query: ({ id, data }) => ({
        url: `/shopBanner/update/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["shopBanner"],
    }),
    deleteShopBanner: builder.mutation({
      query: (id) => ({
        url: `/shopBanner/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["shopBanner"],
    }),
  }),
});

export const {
  useAddShopBannerMutation,
  useGetShopBannerQuery,
  useGetShopBannerByIdQuery,
  useUpdateShopBannerMutation,
  useDeleteShopBannerMutation,
} = shopBannerApi;
