import { baseApi } from "@/redux/baseApi";

export const companyInfoApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addCompanyInfo: builder.mutation({
      query: (data) => ({
        url: `/companyInfo/add`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["companyInfo"],
    }),

    getCompanyInfo: builder.query({
      query: () => ({
        url: "/CompanyInfo",
      }),
      providesTags: ["companyInfo"],
    }),

    updateCompanyInfo: builder.mutation({
      query: ({ data, id }) => ({
        url: `/companyInfo/update/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["companyInfo"],
    }),
  }),
});

export const {
  useAddCompanyInfoMutation,
  useGetCompanyInfoQuery,
  useUpdateCompanyInfoMutation,
} = companyInfoApi;
