import { AiOutlineDelete } from "react-icons/ai";
import { useState } from "react";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { BiMessageSquareEdit } from "react-icons/bi";
import {
  useDeleteFundTransferMutation,
  useGetAllFundTransferQuery,
} from "@/redux/features/accounts/fundTransferApi";
import type { IFundTransfer } from "@/interface/accounts/fundTransferInterface";
import AddFundTransferModal from "@/components/modules/admin/accounts/FundTransfer/AddFundTransferModal";
import EditFundTransferModal from "@/components/modules/admin/accounts/FundTransfer/EditFundTransferModal";
import type { TResponse } from "@/interface/globalInterface";
import toast from "react-hot-toast";

export default function AllFundTransfer() {
  const [open, setOpen] = useState(false);
  const [selectedFundTransfer, setSelectedFundTransfer] =
    useState<IFundTransfer | null>(null);

  const { data } = useGetAllFundTransferQuery({});
  const transfers = data?.data || [];

  const [deleteFundTransfer] = useDeleteFundTransferMutation();
  const handleDelete = async (id: string) => {
    const isConfirm = window.confirm(
      "Are you sure you want to delete this Fund Transfer?"
    );
    if (isConfirm) {
      const res = (await deleteFundTransfer(id)) as TResponse;
      if (res?.data?.success) {
        toast.success(
          res?.data?.message || "Fund Transfer deleted successfully!"
        );
      } else {
        toast.error(
          res?.error?.data?.message || "Failed to delete Fund Transfer!"
        );
        console.log(res);
      }
    }
  };

  return (
    <section>
      <div className="bg-base-100 p-2 border border-border rounded shadow flex justify-between items-center">
        <h2 className="font-medium text-neutral">All Fund Transfer</h2>
        <div>
          <AddFundTransferModal />
        </div>
      </div>

      <div className="mt-1 bg-base-100 border border-border rounded shadow text-neutral">
        <table>
          <thead>
            <tr>
              <th>SL</th>
              <th>From Payment Method</th>
              <th>To Payment Method</th>
              <th>Amount</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {transfers?.map((transfer: IFundTransfer, index: number) => (
              <tr key={transfer?._id}>
                <td>{index + 1}</td>
                <td>{transfer?.fromPaymentMethod?.name}</td>
                <td>{transfer?.toPaymentMethod?.name}</td>
                <td>{transfer?.amount}</td>
                <td>
                  <div className="flex items-center gap-2">
                    <Dialog open={open} onOpenChange={setOpen}>
                      <DialogTrigger
                        asChild
                        onClick={() => setSelectedFundTransfer(transfer)}
                      >
                        <BiMessageSquareEdit className="text-xl text-neutral-content hover:text-blue-500 duration-200 cursor-pointer" />
                      </DialogTrigger>
                      <EditFundTransferModal
                        selectedFundTransfer={selectedFundTransfer}
                        setOpen={setOpen}
                      />
                    </Dialog>
                    <button
                      onClick={() => handleDelete(transfer?._id)}
                      className="hover:text-red-500 duration-200"
                    >
                      <AiOutlineDelete className="text-xl -mt-px" />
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
