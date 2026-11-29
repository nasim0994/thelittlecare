import { AiOutlinePrinter } from "react-icons/ai";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { TResponse } from "@/interface/globalInterface";
import {
  useSendPathaoMutation,
  useSendSendSteadfastMutation,
} from "@/redux/features/courier/courierApi";
import { useGetCourierConfigQuery } from "@/redux/features/courierConfig/courierConfigApi";
import { useDeleteMultiOrderMutation } from "@/redux/features/order/orderApi";
import toast from "react-hot-toast";
import { IoMdArrowDropdown } from "react-icons/io";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useState } from "react";
import type { IOrder } from "@/interface/orderInterface";
import * as XLSX from "xlsx";
import { BsFiletypeXlsx } from "react-icons/bs";
import moment from "moment";

interface ISelectedActionProps {
  selectedOrders: IOrder[];
  setSelectedOrders: React.Dispatch<React.SetStateAction<IOrder[]>>;
  setSelectAll: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function SelectedAction({
  selectedOrders,
  setSelectedOrders,
  setSelectAll,
}: ISelectedActionProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [orderShipping, setOrderShipping] = useState<
    { orderId: string; myShippingCost: number }[]
  >([]);

  const { data } = useGetCourierConfigQuery({});
  const courierConfig = data?.data;

  const handleShippingChange = (orderId: string, value: string) => {
    const charge = parseFloat(value) || 0;

    setOrderShipping((prev) => {
      const exists = prev.find((o) => o.orderId === orderId);
      if (exists) {
        return prev.map((o) =>
          o.orderId === orderId ? { ...o, myShippingCost: charge } : o,
        );
      } else {
        // add new
        return [...prev, { orderId, myShippingCost: charge }];
      }
    });
  };

  const [deleteMultiOrder] = useDeleteMultiOrderMutation();
  const handleDeleteOrder = async () => {
    const isConfirm = window.confirm("Are you sure you want to delete?");
    if (!isConfirm) return;

    const res = (await deleteMultiOrder(selectedOrders)) as TResponse;

    if (res?.data?.success) {
      toast.success(res?.data?.message || "Orders deleted successfully!");
      setSelectAll(false);
      setSelectedOrders([]);
    } else {
      toast.error(
        Array.isArray(res?.error?.data?.error) &&
          res?.error?.data?.error.length > 0
          ? `${res?.error?.data?.error[0]?.path || ""} ${
              res?.error?.data?.error[0]?.message || ""
            }`.trim()
          : res?.error?.data?.message || "Something went wrong!",
      );
    }
  };

  const [sendSendSteadfast] = useSendSendSteadfastMutation();
  const [sendPathao] = useSendPathaoMutation();

  //   send Steadfast
  const handleSendSteadfast = async () => {
    const updatedOrders = selectedOrders?.map((order) => {
      const shippingObj = orderShipping.find((o) => o.orderId === order._id);
      return {
        orderId: order?._id,
        myShippingCost: shippingObj?.myShippingCost || 0,
      };
    });

    const res = (await sendSendSteadfast(updatedOrders)) as TResponse;
    if (res?.data?.success) {
      toast.success(res?.data?.message || "Orders sent success to Steadfast");
      setSelectAll(false);
      setSelectedOrders([]);
    } else {
      toast.error(
        Array.isArray(res?.error?.data?.error) &&
          res?.error?.data?.error.length > 0
          ? `${res?.error?.data?.error[0]?.path || ""} ${
              res?.error?.data?.error[0]?.message || ""
            }`.trim()
          : res?.error?.data?.message || "Something went wrong!",
      );
      console.log(res);
    }
  };

  //   send Pathao
  const handleSendPathao = async () => {
    const res = (await sendPathao(selectedOrders)) as TResponse;

    if (res?.data?.success) {
      toast.success(
        `Orders sent success to Pathao ${data?.data?.successCount} items ${
          data?.data?.failedCount > 0
            ? `, ${data?.data?.failedCount} items failed`
            : ""
        }`,
      );
      setSelectAll(false);
      setSelectedOrders([]);
    } else {
      toast.error(
        Array.isArray(res?.error?.data?.error) &&
          res?.error?.data?.error.length > 0
          ? `${res?.error?.data?.error[0]?.path || ""} ${
              res?.error?.data?.error[0]?.message || ""
            }`.trim()
          : res?.error?.data?.message || "Something went wrong!",
      );
      console.log(res);
    }
  };

  const handleDownloadExcel = async () => {
    const formattedOrders = selectedOrders?.map((order) => ({
      Date: moment(order?.createdAt).format("DD-MMM-YYYY"),
      "Invoice No.": `INV-${order?.invoiceNumber}`,
      Name: order?.customer?.name,
      Address: order?.shippingInfo?.address,
      Contact: order?.customer?.phone,
      "Product Code": order?.products
        ?.map((p) => p?.productId?.title?.split("|")[1]?.trim())
        .join(", "),
      psc: order?.products?.reduce((acc, p) => acc + p?.quantity, 0),
      Note: order?.shippingInfo?.note || "",
      "Sales Price": order?.products?.reduce((acc, p) => {
        const discountAmount = (p.price * (p.discount || 0)) / 100;
        const finalPrice = p.price - discountAmount;

        return acc + finalPrice * p.quantity;
      }, 0),
      Charge: order?.shippingCharge || 0,
      "Total Price": order?.totalPrice,
      Status: order?.status,
      "Purchase Price": order?.products
        ?.map((p) => {
          let purchasePrice = p?.productId?.purchasePrice;
          if (p?.sku && p?.productId?.variants?.length) {
            const variant = p.productId.variants.find((v) => v.sku === p.sku);
            if (variant?.purchasePrice) {
              purchasePrice = variant.purchasePrice;
            }
          }

          return purchasePrice || 0;
        })
        .join(", "),
    }));

    // Create a worksheet
    const ws = XLSX.utils.json_to_sheet(formattedOrders);

    // Create a new workbook and append the worksheet
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Orders");

    // Trigger the download
    XLSX.writeFile(wb, "orders.xlsx");
  };

  const handlePrint = () => {
    localStorage.setItem("printOrders", JSON.stringify(selectedOrders));
    window.open("/admin/order/bulk-print", "_blank");
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Button variant="outline">
          Action ({selectedOrders?.length})
          <IoMdArrowDropdown />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-40">
        {courierConfig?.pathao && courierConfig?.pathao?.isLive && (
          <>
            <DropdownMenuItem>
              <Dialog>
                <DialogTrigger className="w-9 h-9 -mr-3">
                  <button
                    onClick={() => handleSendPathao()}
                    className="flex items-center gap-2 whitespace-nowrap"
                  >
                    <img
                      src="/images/pathao.png"
                      alt="Pathao"
                      className="w-6"
                    />
                    Send Pathao
                  </button>
                </DialogTrigger>
                <DialogContent className="border-border">
                  <DialogHeader>
                    <DialogTitle>Courier Check</DialogTitle>

                    <DialogDescription className="mt-4">df</DialogDescription>
                  </DialogHeader>
                </DialogContent>
              </Dialog>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
          </>
        )}
        {courierConfig?.steadfast && courierConfig?.steadfast?.isLive && (
          <>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                <DialogTrigger asChild>
                  <div className="flex items-center gap-2">
                    <img
                      src="/images/steadfast.png"
                      alt="Steadfast"
                      className="w-6"
                    />
                    <p className="whitespace-nowrap">Send Steadfast</p>
                  </div>
                </DialogTrigger>
                <DialogContent className="border-border">
                  <DialogHeader>
                    <DialogTitle>
                      Send to Steadfast ({selectedOrders?.length})
                    </DialogTitle>
                    <DialogDescription className="mt-2">
                      এই orders গুলো পাঠানোর আগে যাচাই করুন। Shipping charge add
                      করতে চান কিনা?
                    </DialogDescription>
                  </DialogHeader>

                  <div className="mt-4 space-y-2 max-h-[70vh] overflow-y-auto">
                    {selectedOrders?.map((order, idx) => (
                      <div
                        key={order?._id || idx}
                        className="flex justify-between items-center p-2 border rounded-md"
                      >
                        <div>
                          <p className="font-medium">
                            Invoice: {order?.invoiceNumber}
                          </p>
                          <p>Total Items: {order?.products?.length}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium mb-1">
                            Customer Shipping: ৳{order.shippingCharge || 0}
                          </p>
                          <input
                            type="number"
                            placeholder="my cost"
                            className="text-xs"
                            value={
                              orderShipping?.find(
                                (o) => o?.orderId === order?._id,
                              )?.myShippingCost
                            }
                            onChange={(e) =>
                              handleShippingChange(order._id, e.target.value)
                            }
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-end gap-2">
                    <Button
                      onClick={() => {
                        handleSendSteadfast();
                        setIsDialogOpen(false);
                      }}
                    >
                      Send Steadfast
                    </Button>
                  </div>
                </DialogContent>
              </DropdownMenuItem>
            </Dialog>
            <DropdownMenuSeparator />
          </>
        )}
        <DropdownMenuItem>
          <button
            onClick={() => handleDownloadExcel()}
            className="flex items-center gap-2"
          >
            <BsFiletypeXlsx /> Download
          </button>
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={handlePrint}>
          <div className="flex items-center gap-2 cursor-pointer">
            <AiOutlinePrinter className="text-lg" />
            Print {selectedOrders?.length > 1 ? "Orders" : "Order"}
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <button
            onClick={() => handleDeleteOrder()}
            className="flex items-center gap-2"
          >
            <img src="/images/delete.png" alt="delete" className="w-4.5" />
            Delete {selectedOrders?.length > 1 ? "Orders" : "Order"}
          </button>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
