import { baseApi } from "@/redux/baseApi";

export const fraudCheckApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getFraudCheck: builder.query({
      query: () => ({
        url: "/fraud-check",
      }),
      providesTags: ["fraudCheck"],
    }),

    addFraudCheck: builder.mutation({
      query: (newData) => ({
        url: `/fraud-check/add`,
        method: "POST",
        body: newData,
      }),
      invalidatesTags: ["fraudCheck"],
    }),

    updateFraudCheck: builder.mutation({
      query: ({ id, newData }) => ({
        url: `/fraud-check/update/${id}`,
        method: "PATCH",
        body: newData,
      }),
      invalidatesTags: ["fraudCheck"],
    }),

    courierCheck: builder.mutation({
      query: (data) => ({
        url: "/fraud-check/courier-check",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["fraudCheck"],
    }),
  }),
});

export const {
  useGetFraudCheckQuery,
  useAddFraudCheckMutation,
  useUpdateFraudCheckMutation,
  useCourierCheckMutation,
} = fraudCheckApi;
