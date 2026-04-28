import { baseApi } from "@/redux/baseApi";

export const supplierApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addSupplier: builder.mutation({
      query: (data) => ({
        url: `/supplier/add`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["supplier"],
    }),

    getAllSupplier: builder.query({
      query: (query) => ({
        url: "/supplier/all",
        method: "GET",
        params: query,
      }),
      providesTags: ["supplier"],
    }),

    getSupplierById: builder.query({
      query: (id) => ({
        url: `/supplier/${id}`,
        method: "GET",
      }),
      providesTags: ["supplier"],
    }),

    editSupplier: builder.mutation({
      query: ({ id, data }) => ({
        url: `/supplier/update/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["supplier"],
    }),

    deleteSupplier: builder.mutation({
      query: (id) => ({
        url: `/supplier/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["supplier"],
    }),
  }),
});

export const {
  useAddSupplierMutation,
  useGetAllSupplierQuery,
  useDeleteSupplierMutation,
  useGetSupplierByIdQuery,
  useEditSupplierMutation,
} = supplierApi;
