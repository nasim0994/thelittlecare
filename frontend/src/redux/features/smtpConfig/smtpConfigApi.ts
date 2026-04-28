import { baseApi } from "@/redux/baseApi";

export const smtpConfigApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getSMTPConfig: builder.query({
      query: () => ({
        url: "/smtp-config",
      }),
      providesTags: ["smtp"],
    }),

    addSMTPConfig: builder.mutation({
      query: (newData) => ({
        url: `/smtp-config/add`,
        method: "POST",
        body: newData,
      }),
      invalidatesTags: ["smtp"],
    }),

    updateSMTPConfig: builder.mutation({
      query: ({ id, newData }) => ({
        url: `/smtp-config/update/${id}`,
        method: "PATCH",
        body: newData,
      }),
      invalidatesTags: ["smtp"],
    }),
  }),
});

export const {
  useGetSMTPConfigQuery,
  useAddSMTPConfigMutation,
  useUpdateSMTPConfigMutation,
} = smtpConfigApi;
