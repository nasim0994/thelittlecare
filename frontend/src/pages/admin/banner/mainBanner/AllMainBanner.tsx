import { AiOutlineDelete } from "react-icons/ai";
import { AiOutlineEdit } from "react-icons/ai";
import { Link } from "react-router";
import type { TResponse } from "@/interface/globalInterface";
import toast from "react-hot-toast";
import {
  useDeleteBannerMutation,
  useGetAllBannerQuery,
} from "@/redux/features/banner/bannerApi";
import type { IBanner } from "@/interface/bannerInterface";

export default function AllMainBanner() {
  const { data } = useGetAllBannerQuery({});
  const banners = data?.data || [];

  const [deleteBanner] = useDeleteBannerMutation();
  const handleDelete = async (id: string) => {
    const isConfirm = window.confirm(
      "Are you sure you want to delete this Banner?"
    );
    if (isConfirm) {
      const res = (await deleteBanner(id)) as TResponse;
      if (res?.data?.success) {
        toast.success(res?.data?.message || "Banner deleted successfully!");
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
        <h2 className="font-medium text-neutral">All Banners</h2>
        <div>
          <Link to="/admin/banner/main/add" className="primary_btn">
            Add Banner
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
                <th>Name</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {banners?.map((banner: IBanner) => (
                <tr key={banner?._id}>
                  <td>{banner?.order}</td>
                  <td>
                    <img
                      src={`${import.meta.env.VITE_BACKEND_URL}/${
                        banner?.image
                      }`}
                      alt={banner?.image}
                      className="w-20 h-10 object-cover"
                    />
                  </td>
                  <td>{banner?.link}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <Link to={`/admin/banner/main/edit/${banner?._id}`}>
                        <AiOutlineEdit />
                      </Link>
                      <button onClick={() => handleDelete(banner?._id)}>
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
