import { baseApi } from "@/redux/baseApi";

export const customerApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addCustomer: builder.mutation({
      query: (data) => ({
        url: "/customer/add",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["customer"],
    }),
    getAllCustomer: builder.query({
      query: (query) => ({
        url: "/customer/all",
        method: "GET",
        params: query,
      }),
      providesTags: ["customer"],
    }),
    getCustomerById: builder.query({
      query: (id) => ({
        url: `/customer/${id}`,
        method: "GET",
      }),
      providesTags: ["customer"],
    }),
    updateCustomer: builder.mutation({
      query: ({ id, data }) => ({
        url: `/customer/update/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["customer"],
    }),
    updateCustomerProfile: builder.mutation({
      query: ({ id, data }) => ({
        url: `/customer/update-profile/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["customer"],
    }),

    deleteCustomer: builder.mutation({
      query: (id) => ({
        url: `/customer/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["customer"],
    }),

    // customer auth
    customerLogin: builder.mutation({
      query: (data) => ({
        url: "/customer/login",
        method: "POST",
        body: data,
      }),
    }),
    customerRegister: builder.mutation({
      query: (data) => ({
        url: "/customer/register",
        method: "POST",
        body: data,
      }),
    }),
    updatePassword: builder.mutation({
      query: ({ id, data }) => ({
        url: `/customer/update-password/${id}`,
        method: "PATCH",
        body: data,
      }),
    }),
  }),
});

export const {
  useAddCustomerMutation,
  useGetAllCustomerQuery,
  useGetCustomerByIdQuery,
  useUpdateCustomerMutation,
  useUpdateCustomerProfileMutation,
  useDeleteCustomerMutation,

  useCustomerLoginMutation,
  useCustomerRegisterMutation,
  useUpdatePasswordMutation,
} = customerApi;
