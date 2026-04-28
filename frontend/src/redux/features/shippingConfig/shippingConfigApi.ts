import { baseApi } from "@/redux/baseApi";

export const shippingConfigApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addShippingConfig: builder.mutation({
      query: (data) => ({
        url: "/shippingConfig/add",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["shippingConfig"],
    }),
    getAllShippingConfig: builder.query({
      query: (query) => ({
        url: "/shippingConfig/all",
        method: "GET",
        params: query,
      }),
      providesTags: ["shippingConfig"],
    }),
    getShippingConfigById: builder.query({
      query: (id) => ({
        url: `/shippingConfig/${id}`,
        method: "GET",
      }),
      providesTags: ["shippingConfig"],
    }),
    updateShippingConfig: builder.mutation({
      query: ({ id, data }) => ({
        url: `/shippingConfig/update/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["shippingConfig"],
    }),
    deleteShippingConfig: builder.mutation({
      query: (id) => ({
        url: `/shippingConfig/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["shippingConfig"],
    }),
  }),
});

export const {
  useAddShippingConfigMutation,
  useGetAllShippingConfigQuery,
  useGetShippingConfigByIdQuery,
  useUpdateShippingConfigMutation,
  useDeleteShippingConfigMutation,
} = shippingConfigApi;
