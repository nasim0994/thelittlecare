import { AiOutlineDelete } from "react-icons/ai";
import { AiOutlineEdit } from "react-icons/ai";
import { Link } from "react-router";
import type { TResponse } from "@/interface/globalInterface";
import toast from "react-hot-toast";
import {
  useDeleteBrandMutation,
  useGetAllBrandQuery,
} from "@/redux/features/brand/brandApi";
import type { IBrand } from "@/interface/brandInterface";

export default function AllBrand() {
  const { data } = useGetAllBrandQuery({});
  const brands = data?.data || [];

  const [deleteBrand] = useDeleteBrandMutation();
  const handleDelete = async (id: string) => {
    const isConfirm = window.confirm(
      "Are you sure you want to delete this Brand?"
    );
    if (isConfirm) {
      const res = (await deleteBrand(id)) as TResponse;
      if (res?.data?.success) {
        toast.success(res?.data?.message || "Brand deleted successfully!");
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

  return (
    <section>
      <div className="bg-base-100 p-2 border border-border rounded shadow flex justify-between items-center">
        <h2 className="font-medium text-neutral">All Brands</h2>
        <div>
          <Link to="/admin/product/brand/add" className="primary_btn">
            Add Brand
          </Link>
        </div>
      </div>

      <div className="mt-1 bg-base-100 shadow text-neutral">
        <div>
          <table>
            <thead>
              <tr>
                <th>SL</th>
                <th>Image</th>
                <th>Name</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {brands?.map((brand: IBrand, i: number) => (
                <tr key={brand?._id}>
                  <td>{i + 1}</td>
                  <td>
                    <img
                      src={`${import.meta.env.VITE_BACKEND_URL}/${
                        brand?.image
                      }`}
                      alt={brand?.name}
                      className="w-10 h-10 object-cover rounded-full"
                    />
                  </td>
                  <td>{brand?.name}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <Link to={`/admin/product/brand/edit/${brand?._id}`}>
                        <AiOutlineEdit />
                      </Link>
                      <button onClick={() => handleDelete(brand?._id)}>
                        <AiOutlineDelete />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
