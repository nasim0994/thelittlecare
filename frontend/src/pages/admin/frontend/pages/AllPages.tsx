import { AiOutlineDelete } from "react-icons/ai";
import { AiOutlineEdit } from "react-icons/ai";
import { Link } from "react-router";
import type { TResponse } from "@/interface/globalInterface";
import toast from "react-hot-toast";
import {
  useDeletePagesMutation,
  useGetAllPagesQuery,
} from "@/redux/features/pages/pagesApi";
import type { IPages } from "@/interface/pageInterface";

export default function AllPages() {
  const { data } = useGetAllPagesQuery({});
  const pages = data?.data || [];

  const [deletePages] = useDeletePagesMutation();
  const handleDelete = async (id: string) => {
    const isConfirm = window.confirm(
      "Are you sure you want to delete this Page?"
    );
    if (isConfirm) {
      const res = (await deletePages(id)) as TResponse;
      if (res?.data?.success) {
        toast.success(res?.data?.message || "Page deleted successfully!");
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
        <h2 className="font-medium text-neutral">All Custom Pages</h2>
        <div>
          <Link to="/admin/frontend/custom-pages/add" className="primary_btn">
            Add Page
          </Link>
        </div>
      </div>
      <div className="mt-1 bg-base-100 border border-border rounded-lg shadow text-neutral">
        <div className="relative overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>SL</th>
                <th>Name</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {pages?.map((page: IPages, i: number) => (
                <tr key={page?._id}>
                  <td>{i + 1}</td>
                  <td>{page?.title}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <Link to={`/admin/frontend/custom-pages/edit/${page?._id}`}>
                        <AiOutlineEdit />
                      </Link>
                      <button onClick={() => handleDelete(page?._id)}>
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
