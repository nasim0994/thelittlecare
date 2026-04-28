import { AiOutlineDelete } from "react-icons/ai";
import { AiOutlineEdit } from "react-icons/ai";
import { Link } from "react-router-dom";
import { type TResponse } from "@/interface/globalInterface";
import toast from "react-hot-toast";
import {
  useDeleteAssetCategoryMutation,
  useGetAllAssetCategoryQuery,
} from "@/redux/features/accounts/asset/assetCategoryApi";
import type { IAssetCategory } from "@/interface/accounts/assetInterface";

export default function AllAssetCategory() {
  const { data } = useGetAllAssetCategoryQuery({});
  const assets = data?.data || [];

  const [deleteAssetCategory] = useDeleteAssetCategoryMutation();
  const handleDelete = async (id: string) => {
    const isConfirm = window.confirm(
      "Are you sure you want to delete this Asset Category?"
    );
    if (isConfirm) {
      const res = (await deleteAssetCategory(id)) as TResponse;
      if (res?.data?.success) {
        toast.success(
          res?.data?.message || "AssetCategory deleted successfully!"
        );
      } else {
        toast.error(
          res?.error?.data?.message || "Failed to delete AssetCategory!"
        );
        console.log(res);
      }
    }
  };

  return (
    <section>
      <div className="bg-base-100 p-2 border border-border rounded shadow flex justify-between items-center">
        <h2 className="font-medium text-neutral">All Asset Category</h2>
        <div>
          <Link to="/admin/accounts/asset/category/add" className="primary_btn">
            Add Asset Category
          </Link>
        </div>
      </div>

      <div className="mt-1 relative overflow-x-auto border rounded-lg text-neutral">
        <table>
          <thead>
            <tr>
              <th>SL</th>
              <th>Name</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {assets?.map((asset: IAssetCategory, i: number) => (
              <tr key={asset?._id}>
                <td>{i + 1}</td>
                <td>{asset?.name}</td>
                <td>
                  <div className="flex items-center gap-2">
                    <Link
                      to={`/admin/accounts/asset/category/edit/${asset?._id}`}
                    >
                      <AiOutlineEdit />
                    </Link>
                    <button onClick={() => handleDelete(asset?._id)}>
                      <AiOutlineDelete />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
