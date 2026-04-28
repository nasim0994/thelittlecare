import { AiOutlineDelete } from "react-icons/ai";
import { AiOutlineEdit } from "react-icons/ai";
import { Link } from "react-router";
import type { TResponse } from "@/interface/globalInterface";
import toast from "react-hot-toast";
import {
  useDeleteHeadlineMutation,
  useGetAllHeadlineQuery,
} from "@/redux/features/headline/headlineApi";
import type { IHeadline } from "@/interface/headlineInterface";

export default function AllHeadline() {
  const { data } = useGetAllHeadlineQuery({});
  const headlines = data?.data || [];

  const [deleteHeadline] = useDeleteHeadlineMutation();
  const handleDelete = async (id: string) => {
    const isConfirm = window.confirm(
      "Are you sure you want to delete this Headline?"
    );
    if (isConfirm) {
      const res = (await deleteHeadline(id)) as TResponse;
      if (res?.data?.success) {
        toast.success(res?.data?.message || "Headline deleted successfully!");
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
        <h2 className="font-medium text-neutral">All Headlines</h2>
        <div>
          <Link to="/admin/frontend/headline/add" className="primary_btn">
            Add Headline
          </Link>
        </div>
      </div>

      <div className="mt-1 bg-base-100 border border-border rounded-lg shadow text-neutral">
        <div className="relative overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>SL</th>
                <th>Title</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {headlines?.map((headline: IHeadline, i: number) => (
                <tr key={headline?._id}>
                  <td>{i + 1}</td>
                  <td>{headline?.title}</td>

                  <td>
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/admin/frontend/headline/edit/${headline?._id}`}
                      >
                        <AiOutlineEdit />
                      </Link>
                      <button onClick={() => handleDelete(headline?._id)}>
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
