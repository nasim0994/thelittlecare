import { AiOutlineDelete } from "react-icons/ai";
import { AiOutlineEdit } from "react-icons/ai";
import { Link } from "react-router";
import type { TResponse } from "@/interface/globalInterface";
import toast from "react-hot-toast";
import {
  useDeleteColorMutation,
  useGetAllColorQuery,
} from "@/redux/features/color/colorApi";
import type { IColor } from "@/interface/colorInterface";

export default function AllColor() {
  const { data } = useGetAllColorQuery({});
  const colors = data?.data || [];

  const [deleteColor] = useDeleteColorMutation();
  const handleDelete = async (id: string) => {
    const isConfirm = window.confirm(
      "Are you sure you want to delete this Color?"
    );
    if (isConfirm) {
      const res = (await deleteColor(id)) as TResponse;
      if (res?.data?.success) {
        toast.success(res?.data?.message || "Color deleted successfully!");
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
        <h2 className="font-medium text-neutral">All Colors</h2>
        <div>
          <Link to="/admin/product/color/add" className="primary_btn">
            Add Color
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
                <th>Color</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {colors?.map((color: IColor, i: number) => (
                <tr key={color?._id}>
                  <td>{i + 1}</td>
                  <td>{color?.name}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      {/* color swatch */}
                      <span
                        className="h-5 w-5 rounded border"
                        style={{ backgroundColor: color?.code }}
                      ></span>

                      {/* hex code text */}
                      <span>{color?.code}</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                      <Link to={`/admin/product/color/edit/${color?._id}`}>
                        <AiOutlineEdit />
                      </Link>
                      <button onClick={() => handleDelete(color?._id)}>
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
