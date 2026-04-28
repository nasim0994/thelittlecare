import { baseApi } from "@/redux/baseApi";

export const faqApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addFAQ: builder.mutation({
      query: (data) => ({
        url: "/faq/add",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["faq"],
    }),
    getAllFAQ: builder.query({
      query: (query) => ({
        url: "/faq/all",
        method: "GET",
        params: query,
      }),
      providesTags: ["faq"],
    }),
    getFAQById: builder.query({
      query: (id) => ({
        url: `/faq/${id}`,
        method: "GET",
      }),
      providesTags: ["faq"],
    }),
    updateFAQ: builder.mutation({
      query: ({ id, data }) => ({
        url: `/faq/update/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["faq"],
    }),
    deleteFAQ: builder.mutation({
      query: (id) => ({
        url: `/faq/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["faq"],
    }),
  }),
});

export const {
  useAddFAQMutation,
  useGetAllFAQQuery,
  useGetFAQByIdQuery,
  useUpdateFAQMutation,
  useDeleteFAQMutation,
} = faqApi;
