import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { BiMessageSquareEdit } from "react-icons/bi";
import { currencyFormatter } from "@/utils/currencyFormatter";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import type { IPaymentMethod } from "@/interface/accounts/paymentMethodInterface";
import {
  useEditPaymentMethodMutation,
  useGetAllPaymentMethodQuery,
} from "@/redux/features/accounts/paymentMethodApi";
import type { TResponse } from "@/interface/globalInterface";
import AddPaymentMethodModal from "@/components/modules/admin/accounts/PaymentMethod/AddPaymentMethodModal";
import EditPaymentMethodModal from "@/components/modules/admin/accounts/PaymentMethod/EditPaymentMethodModal";

export default function AllPaymentMethod() {
  const [open, setOpen] = useState(false);
  const [openStatus, setOpenStatus] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] =
    useState<IPaymentMethod | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string>("");

  const { data } = useGetAllPaymentMethodQuery({});
  const paymentMethods = data?.data || [];

  const [editPaymentMethod, { isLoading }] = useEditPaymentMethodMutation();
  const handleUpdateStatus = async () => {
    if (!selectedPaymentMethod) return;
    const res = (await editPaymentMethod({
      id: selectedPaymentMethod._id,
      data: { isActive: selectedStatus == "active" ? true : false },
    })) as TResponse;
    if (res?.data?.success) {
      toast.success(
        res?.data?.message || "PaymentMethod Status update successfully!"
      );
      setSelectedPaymentMethod(null);
      setOpenStatus(false);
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
  };

  return (
    <section>
      <div className="bg-base-100 p-2 border border-border rounded shadow flex justify-between items-center">
        <h2 className="font-medium text-neutral">All Payment Methods</h2>
        <div>
          <AddPaymentMethodModal />
        </div>
      </div>

      <div className="mt-1 bg-base-100 border border-border rounded shadow text-neutral">
        <table>
          <thead>
            <tr>
              <th>SL</th>
              <th>Name</th>
              <th>Type</th>
              <th>Account Number</th>
              <th>Account Holder Name</th>
              <th>Balance</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {paymentMethods?.map(
              (paymentMethod: IPaymentMethod, index: number) => (
                <tr key={paymentMethod?._id}>
                  <td>{index + 1}</td>
                  <td>{paymentMethod?.name}</td>
                  <td>{paymentMethod?.type}</td>
                  <td>{paymentMethod?.accNumber}</td>
                  <td>{paymentMethod?.accHolderName}</td>
                  <td>{currencyFormatter(paymentMethod?.balance)}</td>
                  <td>
                    <Dialog open={openStatus} onOpenChange={setOpenStatus}>
                      <DialogTrigger
                        onClick={() => {
                          setSelectedPaymentMethod(paymentMethod);
                          setSelectedStatus(
                            paymentMethod?.isActive ? "active" : "inactive"
                          );
                        }}
                      >
                        {paymentMethod?.isActive ? (
                          <span className="px-2 py-1 rounded text-xs bg-green-100 text-green-600">
                            Active
                          </span>
                        ) : (
                          <span className="px-2 py-1 rounded text-xs bg-red-100 text-red-600">
                            In-Active
                          </span>
                        )}
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>
                            Are you want to update your status?
                          </DialogTitle>
                        </DialogHeader>

                        <div>
                          <label>Status</label>
                          <Select
                            defaultValue={selectedStatus}
                            onValueChange={(value) => setSelectedStatus(value)}
                          >
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Select Status" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectGroup>
                                <SelectItem value={"active"}>Active</SelectItem>
                                <SelectItem value={"inactive"}>
                                  In Active
                                </SelectItem>
                              </SelectGroup>
                            </SelectContent>
                          </Select>
                        </div>

                        <Button
                          disabled={isLoading}
                          onClick={handleUpdateStatus}
                        >
                          {isLoading ? "Loading..." : "Update"}
                        </Button>
                      </DialogContent>
                    </Dialog>
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                      <Dialog open={open} onOpenChange={setOpen}>
                        <DialogTrigger
                          asChild
                          onClick={() =>
                            setSelectedPaymentMethod(paymentMethod)
                          }
                        >
                          <BiMessageSquareEdit className="text-xl text-neutral-content hover:text-blue-500 duration-200 cursor-pointer" />
                        </DialogTrigger>
                        <EditPaymentMethodModal
                          selectedPaymentMethod={selectedPaymentMethod}
                          setOpen={setOpen}
                        />
                      </Dialog>
                    </div>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
