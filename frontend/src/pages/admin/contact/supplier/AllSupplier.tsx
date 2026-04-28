import { AiOutlineDelete } from "react-icons/ai";
import { AiOutlineEdit } from "react-icons/ai";
import { Link } from "react-router-dom";
import type { TResponse } from "@/interface/globalInterface";
import toast from "react-hot-toast";
import { useState } from "react";
import PaginationWrap from "@/components/PaginationWrap/PaginationWrap";
import {
  useDeleteSupplierMutation,
  useGetAllSupplierQuery,
} from "@/redux/features/supplier/supplierApi";
import type { ISupplier } from "@/interface/supplierInterface";

export default function AllSupplier() {
  const [limit, setLimit] = useState<undefined | string>("50");
  const [currentPage, setCurrentPage] = useState(1);
  const { data, isLoading } = useGetAllSupplierQuery({
    limit,
    page: currentPage,
  });
  const suppliers: ISupplier[] = data?.data;

  const [deleteSupplier] = useDeleteSupplierMutation();
  const handleDelete = async (id: string) => {
    const isConfirm = window.confirm(
      "Are you sure you want to delete this supplier?"
    );
    if (isConfirm) {
      const res = (await deleteSupplier(id)) as TResponse;

      if (res?.data?.success) {
        toast.success(res?.data?.message || "User deleted successfully!");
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
        <h2 className="font-medium text-neutral">All Supplier</h2>
        <div>
          <Link to="/admin/contact/supplier/add" className="primary_btn">
            Add Supplier
          </Link>
        </div>
      </div>

      <div className="mt-1 bg-base-100 border border-border rounded shadow text-neutral overflow-x-auto">
        <table>
          <thead>
            <tr className="border-border">
              <th>SL</th>
              <th>Name</th>
              <th>Store Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Address</th>
              <th>Active</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {suppliers?.map((supplier, i: number) => (
              <tr key={supplier?._id}>
                <td>{i + 1}</td>
                <td>{supplier?.name}</td>
                <td>{supplier?.storeName}</td>
                <td>{supplier?.phone}</td>
                <td>{supplier?.email}</td>
                <td>{supplier?.address}</td>
                <td>{supplier?.isActive ? "Yes" : "No"}</td>
                <td>
                  <div className="flex items-center gap-2 text-base">
                    <Link to={`/admin/contact/supplier/edit/${supplier?._id}`}>
                      <AiOutlineEdit />
                    </Link>
                    <button onClick={() => handleDelete(supplier?._id)}>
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
