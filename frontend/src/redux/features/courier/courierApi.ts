import { baseApi } from "@/redux/baseApi";

export const courierApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    sendSendSteadfast: builder.mutation({
      query: (data) => ({
        url: `/courier/send-to-steadfast`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["courier", "order"],
    }),
    sendPathao: builder.mutation({
      query: (data) => ({
        url: `/courier/send-to-pathao`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["courier"],
    }),
  }),
});

export const { useSendSendSteadfastMutation, useSendPathaoMutation } =
  courierApi;
