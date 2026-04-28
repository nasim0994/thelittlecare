import { AiOutlineDelete } from "react-icons/ai";
import { AiOutlineEdit } from "react-icons/ai";
import { Link } from "react-router-dom";
import type { TResponse } from "@/interface/globalInterface";
import toast from "react-hot-toast";
import { useState } from "react";
import PaginationWrap from "@/components/PaginationWrap/PaginationWrap";
import {
  useDeleteCustomerMutation,
  useGetAllCustomerQuery,
} from "@/redux/features/customer/customerApi";
import type { ICustomer } from "@/interface/customerInterface";

export default function AllCustomer() {
  const [limit, setLimit] = useState<undefined | string>("50");
  const [currentPage, setCurrentPage] = useState(1);
  const { data, isLoading } = useGetAllCustomerQuery({
    limit,
    page: currentPage,
  });
  const customers: ICustomer[] = data?.data;

  const [deleteCustomer] = useDeleteCustomerMutation();
  const handleDelete = async (id: string) => {
    const isConfirm = window.confirm(
      "Are you sure you want to delete this Customer?"
    );
    if (isConfirm) {
      const res = (await deleteCustomer(id)) as TResponse;

      if (res?.data?.success) {
        toast.success(res?.data?.message || "Customer deleted successfully!");
      } else {
        toast.error(
          Array.isArray(res?.error?.data?.error) &&
            res?.error?.data?.error.length > 0
            ? `${res?.error?.data?.error[0]?.path || ""} ${
                res?.error?.data?.error[0]?.message || ""
              }`.trim()
            : res?.error?.data?.message || "Something went wrong!"
        );
        console.log(res);
      }
    }
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <section>
      <div className="bg-base-100 p-2 border border-border rounded shadow flex justify-between items-center">
        <h2 className="font-medium text-neutral">All Customer</h2>
        <div>
          <Link to="/admin/contact/customer/add" className="primary_btn">
            Add Customer
          </Link>
        </div>
      </div>

      <div className="mt-1 bg-base-100 border border-border rounded shadow text-neutral overflow-x-auto">
        <table>
          <thead>
            <tr className="border-border">
              <th>SL</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Address</th>
              <th>Active</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {customers?.map((customer, i: number) => (
              <tr key={customer?._id}>
                <td>{i + 1}</td>
                <td>{customer?.name}</td>
                <td>{customer?.phone}</td>
                <td>{customer?.email}</td>
                <td>{customer?.address}</td>
                <td>{customer?.isActive ? "Yes" : "No"}</td>
                <td>
                  <div className="flex items-center gap-2 text-base">
                    <Link to={`/admin/contact/customer/edit/${customer?._id}`}>
                      <AiOutlineEdit />
                    </Link>
                    <button onClick={() => handleDelete(customer?._id)}>
                      <AiOutlineDelete />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <PaginationWrap
        limit={limit}
        setLimit={setLimit}
        meta={data?.meta}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </section>
  );
}
