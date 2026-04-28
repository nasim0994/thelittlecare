import Spinner from "@/components/shared/Spinner";
import type { TResponse } from "@/interface/globalInterface";
import type { ISubSubCategory } from "@/interface/subSubCategoryInterface";
import {
  useDeleteSubSubCategoryMutation,
  useGetAllSubSubCategoryQuery,
} from "@/redux/features/subSubCategory/subSubCategoryApi";
import toast from "react-hot-toast";
import { AiOutlineDelete, AiOutlineEdit } from "react-icons/ai";
import { Link } from "react-router";

export default function AllSubSubCategory() {
  const { data, isLoading } = useGetAllSubSubCategoryQuery({});
  const subSubCategories = data?.data;

  const [deleteSubSubCategory] = useDeleteSubSubCategoryMutation();
  const handleDelete = async (id: string) => {
    const isConfirm = window.confirm(
      "Are you sure you want to delete this Category?"
    );
    if (isConfirm) {
      const res = (await deleteSubSubCategory(id)) as TResponse;
      if (res?.data?.success) {
        toast.success(
          res?.data?.message || "Sub Sub Category deleted successfully!"
        );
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

  if (isLoading) return <Spinner />;

  return (
    <div>
      <div className="mb-2 flex items-center justify-between rounded bg-base-100 px-4 py-2 border shadow">
        <h2>All Sub Sub Categories</h2>
        <Link
          to="/admin/product/sub-sub-category/add"
          className="primary_btn text-sm"
        >
          Add New
        </Link>
      </div>

      <div className="mt-1 bg-base-100 border border-border rounded-lg shadow text-neutral">
        <div className="relative overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>SL</th>
                <th>Name</th>
                <th>Category</th>
                <th>Sub Category</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {subSubCategories?.map((category: ISubSubCategory, i: number) => (
                <tr key={category?._id}>
                  <td>{i + 1}</td>
                  <td>{category?.name}</td>
                  <td>
                    <div className="flex items-center gap-1">
                      <img
                        src={`${import.meta.env.VITE_BACKEND_URL}/${
                          category?.category?.image
                        }`}
                        alt={category?.name}
                        className="w-10 h-10 object-cover rounded-full"
                      />
                      <p>{category?.category?.name}</p>
                    </div>
                  </td>
                  <td>{category?.subCategory?.name}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/admin/product/sub-sub-category/edit/${category?._id}`}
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
    </div>
  );
}
