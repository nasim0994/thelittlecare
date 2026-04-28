import { baseApi } from "@/redux/baseApi";

export const courierConfigApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addCourierConfig: builder.mutation({
      query: (data) => ({
        url: `/courier-config/add`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["courierConfig"],
    }),

    getCourierConfig: builder.query({
      query: () => ({
        url: "/courier-config",
      }),
      providesTags: ["courierConfig"],
    }),

    updateCourierConfig: builder.mutation({
      query: ({ data, id }) => ({
        url: `/courier-config/update/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["courierConfig"],
    }),
  }),
});

export const {
  useAddCourierConfigMutation,
  useGetCourierConfigQuery,
  useUpdateCourierConfigMutation,
} = courierConfigApi;
