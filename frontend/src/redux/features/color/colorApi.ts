import { baseApi } from "@/redux/baseApi";

export const colorApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addColor: builder.mutation({
      query: (data) => ({
        url: "/color/add",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["color"],
    }),
    getAllColor: builder.query({
      query: (query) => ({
        url: "/color/all",
        method: "GET",
        params: query,
      }),
      providesTags: ["color"],
    }),
    getColorById: builder.query({
      query: (id) => ({
        url: `/color/${id}`,
        method: "GET",
      }),
      providesTags: ["color"],
    }),
    updateColor: builder.mutation({
      query: ({ id, data }) => ({
        url: `/color/update/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["color"],
    }),
    deleteColor: builder.mutation({
      query: (id) => ({
        url: `/color/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["color"],
    }),
  }),
});

export const {
  useAddColorMutation,
  useGetAllColorQuery,
  useGetColorByIdQuery,
  useUpdateColorMutation,
  useDeleteColorMutation,
} = colorApi;
