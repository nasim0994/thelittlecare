import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import type { TResponse } from "@/interface/globalInterface";
import toast from "react-hot-toast";
import type { IManualPaymentHistory } from "@/interface/manualPaymentHistoryInterface";
import { useUpdateManualPaymentHistoryStatusMutation } from "@/redux/features/manualPaymentHistory/manualPaymentHistoryApi";

const paymentStatus = [
  {
    text: "Pending",
    value: "pending",
    bgColor: "bg-yellow-500",
  },
  {
    text: "Approved",
    value: "approved",
    bgColor: "bg-green-500",
  },
  {
    text: "Rejected",
    value: "rejected",
    bgColor: "bg-red-500",
  },
];

export default function ManualPaymentStatus({
  payment,
  className,
}: {
  payment: IManualPaymentHistory;
  className?: string;
}) {
  const [selectedPayment, setSelectedPayment] =
    useState<null | IManualPaymentHistory>(null);
  const [selectedStatus, setSelectedStatus] = useState<string>(payment?.status);
  const [openStatus, setOpenStatus] = useState(false);

  const [updateManualPaymentHistoryStatus, { isLoading }] =
    useUpdateManualPaymentHistoryStatusMutation();

  const handleUpdateStatus = async () => {
    if (!selectedPayment) return;

    const data = {
      status: selectedStatus,
    };

    const res = (await updateManualPaymentHistoryStatus({
      id: selectedPayment?._id,
      data,
    })) as TResponse;

    if (res?.data?.success) {
      toast.success(
        res?.data?.message || "Payment Status update successfully!"
      );
      setSelectedPayment(null);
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

  const badgeColor =
    paymentStatus.find((s) => s.value == selectedStatus)?.bgColor ||
    "bg-gray-500";

  return (
    <Dialog open={openStatus} onOpenChange={setOpenStatus}>
      <DialogTrigger
        onClick={() => {
          setSelectedPayment(payment);
          setSelectedStatus(payment?.status);
        }}
      >
        <span
          className={`text-base-100 text-xs px-2 py-1 rounded capitalize whitespace-nowrap ${badgeColor} ${
            className ? className : ""
          }`}
        >
          {payment?.status}
        </span>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            Are you want to update {payment?.transactionId} status?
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
                {paymentStatus?.map((item) => (
                  <SelectItem value={item?.value}>{item?.text}</SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <Button onClick={handleUpdateStatus} disabled={isLoading}>
          {isLoading ? "Loading..." : "Update"}
        </Button>
      </DialogContent>
    </Dialog>
  );
}
