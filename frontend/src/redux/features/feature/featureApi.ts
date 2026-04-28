import { baseApi } from "@/redux/baseApi";

export const featureApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addFeature: builder.mutation({
      query: (data) => ({
        url: "/feature/add",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["feature"],
    }),
    getAllFeature: builder.query({
      query: (query) => ({
        url: "/feature/all",
        method: "GET",
        params: query,
      }),
      providesTags: ["feature"],
    }),
    getFeatureById: builder.query({
      query: (id) => ({
        url: `/feature/${id}`,
        method: "GET",
      }),
      providesTags: ["feature"],
    }),
    updateFeature: builder.mutation({
      query: ({ id, data }) => ({
        url: `/feature/update/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["feature"],
    }),
    deleteFeature: builder.mutation({
      query: (id) => ({
        url: `/feature/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["feature"],
    }),
  }),
});

export const {
  useAddFeatureMutation,
  useGetAllFeatureQuery,
  useGetFeatureByIdQuery,
  useUpdateFeatureMutation,
  useDeleteFeatureMutation,
} = featureApi;
