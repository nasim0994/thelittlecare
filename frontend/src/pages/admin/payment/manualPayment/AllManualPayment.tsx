import { AiOutlineDelete } from "react-icons/ai";
import { AiOutlineEdit } from "react-icons/ai";
import { Link } from "react-router";
import type { TResponse } from "@/interface/globalInterface";
import toast from "react-hot-toast";
import {
  useDeleteManualPaymentMutation,
  useGetAllManualPaymentQuery,
} from "@/redux/features/manualPayment/manualPaymentApi";
import type { IManualPayment } from "@/interface/manualPaymentInterface";
import parser from "html-react-parser";

export default function AllManualPayment() {
  const { data } = useGetAllManualPaymentQuery({});
  const methods = data?.data || [];

  const [deleteManualPayment] = useDeleteManualPaymentMutation();
  const handleDelete = async (id: string) => {
    const isConfirm = window.confirm(
      "Are you sure you want to delete this Manual Payment?"
    );
    if (isConfirm) {
      const res = (await deleteManualPayment(id)) as TResponse;
      if (res?.data?.success) {
        toast.success(
          res?.data?.message || "Manual Payment deleted successfully!"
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
        <h2 className="font-medium text-neutral">All Manual Payment Methods</h2>
        <div>
          <Link
            to="/admin/payment/manual-payment-method/add"
            className="primary_btn"
          >
            Add Method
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
                <th className="w-[60%]">Instruction</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {methods?.map((method: IManualPayment, i: number) => (
                <tr key={method?._id}>
                  <td>{i + 1}</td>
                  <td>{method?.name}</td>
                  <td>{method?.instruction && parser(method?.instruction)}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/admin/payment/manual-payment-method/edit/${method?._id}`}
                      >
                        <AiOutlineEdit />
                      </Link>
                      <button onClick={() => handleDelete(method?._id)}>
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
