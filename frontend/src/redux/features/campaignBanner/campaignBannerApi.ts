import { baseApi } from "@/redux/baseApi";

export const campaignBannerApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addCampaignBanner: builder.mutation({
      query: (data) => ({
        url: "/campaignBanner/add",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["campaignBanner"],
    }),
    getAllCampaignBanner: builder.query({
      query: (query) => ({
        url: "/campaignBanner/all",
        method: "GET",
        params: query,
      }),
      providesTags: ["campaignBanner"],
    }),
    getCampaignBannerById: builder.query({
      query: (id) => ({
        url: `/campaignBanner/${id}`,
        method: "GET",
      }),
      providesTags: ["campaignBanner"],
    }),
    updateCampaignBanner: builder.mutation({
      query: ({ id, data }) => ({
        url: `/campaignBanner/update/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["campaignBanner"],
    }),
    deleteCampaignBanner: builder.mutation({
      query: (id) => ({
        url: `/campaignBanner/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["campaignBanner"],
    }),
  }),
});

export const {
  useAddCampaignBannerMutation,
  useGetAllCampaignBannerQuery,
  useGetCampaignBannerByIdQuery,
  useUpdateCampaignBannerMutation,
  useDeleteCampaignBannerMutation,
} = campaignBannerApi;
