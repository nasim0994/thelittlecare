import { AiOutlineDelete } from "react-icons/ai";
import { AiOutlineEdit } from "react-icons/ai";
import { Link } from "react-router";
import type { TResponse } from "@/interface/globalInterface";
import toast from "react-hot-toast";
import {
  useDeleteShippingConfigMutation,
  useGetAllShippingConfigQuery,
} from "@/redux/features/shippingConfig/shippingConfigApi";
import type { IShippingConfig } from "@/interface/shippingConfigInterface";

export default function AllShippingConfig() {
  const { data } = useGetAllShippingConfigQuery({});
  const shippingConfigs = data?.data || [];

  const [deleteShippingConfig] = useDeleteShippingConfigMutation();
  const handleDelete = async (id: string) => {
    const isConfirm = window.confirm(
      "Are you sure you want to delete this Shipping Configuration?"
    );
    if (isConfirm) {
      const res = (await deleteShippingConfig(id)) as TResponse;
      if (res?.data?.success) {
        toast.success(
          res?.data?.message || "Shipping Configuration deleted successfully!"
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

  return (
    <section>
      <div className="bg-base-100 p-2 border border-border rounded shadow flex justify-between items-center">
        <h2 className="font-medium text-neutral">All Shipping</h2>
        <div>
          <Link to="/admin/e-commerce/shipping/add" className="primary_btn">
            Add Shipping
          </Link>
        </div>
      </div>

      <div className="mt-1 bg-base-100 border border-border rounded-lg shadow text-neutral">
        <div className="relative overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>SL</th>
                <th>Area</th>
                <th>Time</th>
                <th>Charge</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {shippingConfigs?.map((shipping: IShippingConfig, i: number) => (
                <tr key={shipping?._id}>
                  <td>{i + 1}</td>
                  <td>{shipping?.area}</td>
                  <td>{shipping?.time}</td>
                  <td>{shipping?.charge}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/admin/e-commerce/shipping/edit/${shipping?._id}`}
                      >
                        <AiOutlineEdit />
                      </Link>
                      <button onClick={() => handleDelete(shipping?._id)}>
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
