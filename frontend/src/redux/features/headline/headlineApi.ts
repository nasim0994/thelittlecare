import { baseApi } from "@/redux/baseApi";

export const headlineApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addHeadline: builder.mutation({
      query: (data) => ({
        url: "/headline/add",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["headline"],
    }),
    getAllHeadline: builder.query({
      query: (query) => ({
        url: "/headline/all",
        method: "GET",
        params: query,
      }),
      providesTags: ["headline"],
    }),
    getHeadlineById: builder.query({
      query: (id) => ({
        url: `/headline/${id}`,
        method: "GET",
      }),
      providesTags: ["headline"],
    }),
    updateHeadline: builder.mutation({
      query: ({ id, data }) => ({
        url: `/headline/update/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["headline"],
    }),
    deleteHeadline: builder.mutation({
      query: (id) => ({
        url: `/headline/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["headline"],
    }),
  }),
});

export const {
  useAddHeadlineMutation,
  useGetAllHeadlineQuery,
  useGetHeadlineByIdQuery,
  useUpdateHeadlineMutation,
  useDeleteHeadlineMutation,
} = headlineApi;
