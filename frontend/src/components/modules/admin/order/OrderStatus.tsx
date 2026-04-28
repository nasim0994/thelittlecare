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
import type { IOrder } from "@/interface/orderInterface";
import { useUpdateOrderStatusMutation } from "@/redux/features/order/orderApi";
import type { TResponse } from "@/interface/globalInterface";
import toast from "react-hot-toast";
import { orderStatus } from "@/constants/orderStatus";

export default function OrderStatus({
  order,
  className,
}: {
  order: IOrder;
  className?: string;
}) {
  const [selectedOrder, setSelectedOrder] = useState<null | IOrder>(null);
  const [selectedStatus, setSelectedStatus] = useState<string>(order?.status);
  const [openStatus, setOpenStatus] = useState(false);
  const [myShippingCost, setMyShippingCost] = useState<number>(
    order?.myShippingCost || 0
  );

  const [updateOrderStatus, { isLoading }] = useUpdateOrderStatusMutation();

  const handleUpdateStatus = async () => {
    if (!selectedOrder) return;

    const data = {
      status: selectedStatus,
      myShippingCost,
    };

    const res = (await updateOrderStatus({
      id: selectedOrder._id,
      data,
    })) as TResponse;

    if (res?.data?.success) {
      toast.success(res?.data?.message || "Order Status update successfully!");
      setSelectedOrder(null);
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
    orderStatus.find((s) => s.value == selectedStatus)?.bgColor ||
    "bg-gray-500";

  return (
    <Dialog open={openStatus} onOpenChange={setOpenStatus}>
      <DialogTrigger
        onClick={() => {
          setSelectedOrder(order);
          setSelectedStatus(order?.status);
        }}
      >
        <span
          className={`text-base-100 text-xs px-2 py-1 rounded capitalize whitespace-nowrap ${badgeColor} ${
            className ? className : ""
          }`}
        >
          {order?.status}
        </span>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            Are you want to update {order?.invoiceNumber} status?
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
                {orderStatus?.map((item) => (
                  <SelectItem value={item?.value}>{item?.text}</SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        {selectedStatus === "shipped" && (
          <div>
            <label>Shipping Cost</label>
            <input
              type="number"
              value={myShippingCost}
              onChange={(e) => setMyShippingCost(Number(e.target.value))}
              className="w-full p-2 border rounded"
            />
          </div>
        )}

        <Button onClick={handleUpdateStatus} disabled={isLoading}>
          {isLoading ? "Loading..." : "Update"}
        </Button>
      </DialogContent>
    </Dialog>
  );
}
