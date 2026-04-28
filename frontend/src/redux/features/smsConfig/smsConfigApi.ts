import { baseApi } from "@/redux/baseApi";

export const smsConfigApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getSMSConfig: builder.query({
      query: () => ({
        url: "/sms-config",
      }),
      providesTags: ["sms"],
    }),

    addSMSConfig: builder.mutation({
      query: (newData) => ({
        url: `/sms-config/add`,
        method: "POST",
        body: newData,
      }),
      invalidatesTags: ["sms"],
    }),

    updateSMSConfig: builder.mutation({
      query: ({ id, newData }) => ({
        url: `/sms-config/update/${id}`,
        method: "PATCH",
        body: newData,
      }),
      invalidatesTags: ["sms"],
    }),
  }),
});

export const {
  useGetSMSConfigQuery,
  useAddSMSConfigMutation,
  useUpdateSMSConfigMutation,
} = smsConfigApi;
