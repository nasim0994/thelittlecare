import { AiOutlineDelete } from "react-icons/ai";
import { AiOutlineEdit } from "react-icons/ai";
import { Link } from "react-router";
import type { TResponse } from "@/interface/globalInterface";
import toast from "react-hot-toast";
import {
  useDeleteCategoryMutation,
  useGetAllCategoryQuery,
} from "@/redux/features/category/categoryApi";
import type { ICategory } from "@/interface/categoryInterface";
import FeaturedToggle from "@/components/modules/admin/category/FeaturedToggle";

export default function AllCategory() {
  const { data } = useGetAllCategoryQuery({});
  const categories = data?.data || [];

  const [deleteCategory] = useDeleteCategoryMutation();
  const handleDelete = async (id: string) => {
    const isConfirm = window.confirm(
      "Are you sure you want to delete this Category?"
    );
    if (isConfirm) {
      const res = (await deleteCategory(id)) as TResponse;
      if (res?.data?.success) {
        toast.success(res?.data?.message || "Category deleted successfully!");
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
        <h2 className="font-medium text-neutral">All Categories</h2>
        <div>
          <Link to="/admin/product/category/add" className="primary_btn">
            Add Category
          </Link>
        </div>
      </div>

      <div className="mt-1 bg-base-100 border border-border rounded-lg shadow text-neutral">
        <div className="relative overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>SL</th>
                <th>Icon</th>
                <th>Name</th>
                <th>Featured</th>
                <th>Image</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {categories?.map((category: ICategory) => (
                <tr key={category?._id}>
                  <td>{category?.order}</td>
                  <td>
                    <img
                      src={`${import.meta.env.VITE_BACKEND_URL}/${
                        category?.icon
                      }`}
                      alt={category?.name}
                      className="w-10 h-10 object-cover rounded-full"
                    />
                  </td>
                  <td>{category?.name}</td>
                  <td>
                    <FeaturedToggle category={category} />
                  </td>
                  <td>
                    <img
                      src={`${import.meta.env.VITE_BACKEND_URL}/${
                        category?.image
                      }`}
                      alt={category?.name}
                      className="w-12 h-10 object-cover"
                    />
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/admin/product/category/edit/${category?._id}`}
                      >
                        <AiOutlineEdit />
                      </Link>
                      <button onClick={() => handleDelete(category?._id)}>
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
