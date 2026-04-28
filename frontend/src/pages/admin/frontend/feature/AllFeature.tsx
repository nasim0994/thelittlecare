import { AiOutlineDelete } from "react-icons/ai";
import { AiOutlineEdit } from "react-icons/ai";
import { Link } from "react-router";
import type { TResponse } from "@/interface/globalInterface";
import toast from "react-hot-toast";
import {
  useDeleteFeatureMutation,
  useGetAllFeatureQuery,
} from "@/redux/features/feature/featureApi";
import type { IFeature } from "@/interface/featureInterface";

export default function AllFeature() {
  const { data } = useGetAllFeatureQuery({});
  const features = data?.data || [];

  const [deleteFeature] = useDeleteFeatureMutation();
  const handleDelete = async (id: string) => {
    const isConfirm = window.confirm(
      "Are you sure you want to delete this Feature?"
    );
    if (isConfirm) {
      const res = (await deleteFeature(id)) as TResponse;
      if (res?.data?.success) {
        toast.success(res?.data?.message || "Feature deleted successfully!");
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
        <h2 className="font-medium text-neutral">All Features</h2>
        <div>
          <Link to="/admin/frontend/feature/add" className="primary_btn">
            Add Feature
          </Link>
        </div>
      </div>

      <div className="mt-1 bg-base-100 border border-border rounded-lg shadow text-neutral">
        <div className="relative overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>SL</th>
                <th>Image</th>
                <th>Title</th>
                <th className="w-1/2">Description</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {features?.map((feature: IFeature) => (
                <tr key={feature?._id}>
                  <td>{feature?.order}</td>
                  <td>
                    <img
                      src={`${import.meta.env.VITE_BACKEND_URL}/${
                        feature?.image
                      }`}
                      alt={feature?.title}
                      className="w-10 h-10 object-cover rounded-full"
                    />
                  </td>
                  <td>{feature?.title}</td>
                  <td>{feature?.description}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <Link to={`/admin/frontend/feature/edit/${feature?._id}`}>
                        <AiOutlineEdit />
                      </Link>
                      <button onClick={() => handleDelete(feature?._id)}>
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
