import { CgTrack } from "react-icons/cg";
import { TbFileInvoice } from "react-icons/tb";
import { AiOutlineDelete } from "react-icons/ai";
import { AiOutlineEye } from "react-icons/ai";
import { AiOutlineEdit } from "react-icons/ai";
import { Link } from "react-router-dom";
import { useState } from "react";
import PaginationWrap from "@/components/PaginationWrap/PaginationWrap";
import {
  useDeleteOrderMutation,
  useGetAllOrderQuery,
} from "@/redux/features/order/orderApi";
import type { IOrder } from "@/interface/orderInterface";
import OrderFilter from "@/components/modules/admin/order/OrderFilter";
import { maximumRange } from "@/utils/customStaticRanges";
import { formatToLocalISOString } from "@/utils/formatToLocalISOString";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { IProduct } from "@/interface/productInterface";
import { currencyFormatter } from "@/utils/currencyFormatter";
import OrderStatus from "@/components/modules/admin/order/OrderStatus";
import type { TResponse } from "@/interface/globalInterface";
import toast from "react-hot-toast";
import { Checkbox } from "@/components/ui/checkbox";
import SelectedAction from "@/components/modules/admin/order/SelectedAction";
import TableSkeleton from "@/components/shared/Skeleton/TableSkeleton";
import moment from "moment";
// import * as XLSX from "xlsx";
// import { BsFiletypeXlsx } from "react-icons/bs";
import FraudCheckerModal from "@/components/modules/admin/order/FraudCheckerModal";

export type ISelectedProduct = {
  productId: IProduct;
  price: number;
  discount?: number;
  quantity: number;
  sku?: string;
  _id: string;
};

export default function AllOrder() {
  const [limit, setLimit] = useState<undefined | string>("20");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState<
    ISelectedProduct | undefined
  >(undefined);
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string | undefined>("");
  const [selectedCustomer, setSelectedCustomer] = useState<string | undefined>(
    undefined
  );
  const [state, setState] = useState([
    {
      startDate: maximumRange.range().startDate,
      endDate: maximumRange.range().endDate,
      key: "selection",
    },
  ]);
  const [selectedOrders, setSelectedOrders] = useState<IOrder[]>([]);
  const [selectAll, setSelectAll] = useState(false);
  // const [loading, setLoading] = useState(false);



  const startDate = state[0].startDate
    ? formatToLocalISOString(state[0].startDate)
    : "";
  const endDate = state[0].endDate
    ? formatToLocalISOString(state[0].endDate)
    : "";

  const { data, isLoading, isFetching } = useGetAllOrderQuery({
    limit,
    page: currentPage,
    search,
    customer: selectedCustomer,
    status: selectedStatus === "all" ? undefined : selectedStatus,
    startDate,
    endDate,
  });
  const orders: IOrder[] = data?.data;


  const handleSelectAll = () => {
    if (!orders?.length) return;
    if (selectAll) {
      setSelectedOrders([]);
    } else {
      setSelectedOrders([...orders]);
    }
    setSelectAll(!selectAll);
  };

  const handleSelectOrder = (order: IOrder) => {
    setSelectedOrders((prevSelected) =>
      prevSelected.some((o) => o._id === order._id)
        ? prevSelected.filter((o) => o._id !== order._id)
        : [...prevSelected, order]
    );
  };

  const [deleteOrder] = useDeleteOrderMutation();
  const deleteOrderHandler = async (id: string) => {
    const isConfirm = window.confirm("Do you want to delete this order?");

    if (isConfirm) {
      const res = (await deleteOrder(id)) as TResponse;

      if (res?.data?.success) {
        toast.success(res?.data?.message || "Order delete successfully!");
      } else {
        toast.error(
          Array.isArray(res?.error?.data?.error) &&
            res?.error?.data?.error.length > 0
            ? `${res?.error?.data?.error[0]?.path || ""} ${res?.error?.data?.error[0]?.message || ""
              }`.trim()
            : res?.error?.data?.message || "Something went wrong!"
        );
        console.log(res);
      }
    }
  };

  // const handleDownloadExcel = async () => {
  //   setLoading(true);

  //   // // getData
  //   // const res = await fetch(
  //   //   `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/bookOrder/all?book=${book}`
  //   // );
  //   // const data = await res.json();
  //   // const orders = data?.data;

  //   const formattedOrders = orders?.map((order) => ({
  //     "Order Date": moment(order?.createdAt).format("DD-MMM-YYYY HH:mm"),
  //     "Order ID": order?._id,
  //     "Invoice Number": order?.invoiceNumber,
  //     "Customer Name": order?.customer?.name,
  //     "Customer Email": order?.customer?.email,
  //     "Customer Phone": order?.customer?.phone,
  //     Amount: order?.totalPrice,
  //     "Payment Method": order?.paymentMethod,
  //     Status: order?.status,
  //   }));

  //   // Create a worksheet
  //   const ws = XLSX.utils.json_to_sheet(formattedOrders);

  //   // Create a new workbook and append the worksheet
  //   const wb = XLSX.utils.book_new();
  //   XLSX.utils.book_append_sheet(wb, ws, "Orders");

  //   // Trigger the download
  //   XLSX.writeFile(wb, "orders.xlsx");

  //   setLoading(false);
  // };


  return (
    <section>
      <div className="bg-base-100 p-2 border border-border rounded shadow flex justify-between items-center">
        <h2 className="font-medium text-neutral">
          All Order ({data?.meta?.total})
        </h2>
        <div>
          <Link to="/admin/pos" className="primary_btn">
            POS Order
          </Link>
        </div>
      </div>

      <div className="mt-1 p-2 bg-base-100 border border-border rounded shadow text-neutral">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <OrderFilter
            search={search}
            setSearch={setSearch}
            selectedStatus={selectedStatus}
            setSelectedStatus={setSelectedStatus}
            selectedCustomer={selectedCustomer}
            setSelectedCustomer={setSelectedCustomer}
            state={state}
            setState={setState}
          />

          <div className="flex items-center gap-2">
            {selectedOrders?.length > 0 && (
              <SelectedAction
                selectedOrders={selectedOrders}
                setSelectedOrders={setSelectedOrders}
                setSelectAll={setSelectAll}
              />
            )}

            {/* <button
              onClick={handleDownloadExcel}
              className="text-primary border border-primary px-4 py-[7px] rounded text-[13px] flex items-center gap-2 hover:bg-primary/10 duration-200"
            >
              {loading ? (
                "Loading..."
              ) : (
                <>
                  <BsFiletypeXlsx /> Download
                </>
              )}
            </button> */}
          </div>
        </div>

        <div className="mt-2 relative overflow-x-auto border rounded-[6px]">
          <table>
            <thead>
              <tr className="border-border">
                <th>
                  <Checkbox
                    checked={selectAll}
                    onCheckedChange={handleSelectAll}
                  />
                </th>
                <th>SL</th>
                <th className="w-[20%]">Order</th>
                <th className="w-[30%]">Customer</th>
                <th>Products</th>
                <th>Total Price</th>
                <th>Payment</th>
                <th>From</th>
                <th>Status</th>
                <th>Courier</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {isLoading || isFetching ? (
                <TableSkeleton cols={10} />
              ) : (
                orders?.map((order, i: number) => (
                  <tr key={i}>
                    <td>
                      <Checkbox
                        checked={selectedOrders.some(
                          (o) => o?._id === order?._id
                        )}
                        onCheckedChange={() => handleSelectOrder(order)}
                      />
                    </td>
                    <td>{i + 1}</td>
                    <td>
                      <p className="font-medium">INV-{order?.invoiceNumber}</p>
                      <p>{moment(order?.createdAt).format("DD-MMM-YYYY")}</p>
                      <p>{moment(order?.createdAt).format("HH:mm")}</p>
                    </td>
                    <td>
                      <p className="font-medium">
                        Name: {order?.customer?.name}
                      </p>
                      <div className="-mt-1.5 text-neutral/85 flex items-center gap-2 whitespace-nowrap">
                        <Link to={`tel:${order?.customer?.phone}`}>
                          Phone: {order?.customer?.phone}
                        </Link>

                        <FraudCheckerModal phone={order?.customer?.phone} />
                      </div>
                      <p className="-mt-1.5 text-[15px] text-neutral/85">
                        Address:{" "}
                        <Link
                          to={`https://maps.google.com/?q=${encodeURIComponent(
                            order?.shippingInfo?.address || ""
                          )}`}
                          target="_blank"
                        >
                          {order?.shippingInfo?.address}
                        </Link>
                      </p>
                    </td>
                    <td>
                      <div className="flex items-center">
                        {order?.products?.map((product) => (
                          <Dialog key={product?._id}>
                            <DialogTrigger
                              className="w-9 h-9 -mr-3"
                              onClick={() => setSelectedProduct(product)}
                            >
                              <img
                                key={product?._id}
                                src={
                                  import.meta.env.VITE_BACKEND_URL +
                                  product?.productId?.thumbnail
                                }
                                alt={product?.productId?.title}
                                className="w-9 h-9 object-cover rounded-full border-2 hover:border duration-200"
                              />
                            </DialogTrigger>
                            <DialogContent className="border-border">
                              <DialogHeader>
                                <DialogTitle>
                                  {selectedProduct?.productId?.title}
                                </DialogTitle>
                                <DialogDescription className="mt-4">
                                  <img
                                    key={product?._id}
                                    src={
                                      import.meta.env.VITE_BACKEND_URL +
                                      selectedProduct?.productId?.thumbnail
                                    }
                                    alt={product?.productId?.title}
                                    className="w-full object-cover h-[40vh]"
                                  />
                                  <p className="mt-1 font-medium text-base">
                                    Price: {selectedProduct?.price}
                                  </p>
                                  <p className="mt-1">
                                    Quantity: {selectedProduct?.quantity}
                                  </p>
                                  <p className="mt-1">
                                    Discount: {selectedProduct?.discount}
                                  </p>

                                  {selectedProduct?.sku && (
                                    <p className="mt-1">
                                      SKU: {selectedProduct?.sku}
                                    </p>
                                  )}

                                  <Link
                                    to={`/product/${selectedProduct?.productId?.slug}`}
                                    className="primary_btn mt-3"
                                    target="_blank"
                                  >
                                    View Product
                                  </Link>
                                </DialogDescription>
                              </DialogHeader>
                            </DialogContent>
                          </Dialog>
                        ))}
                      </div>
                    </td>
                    <td>{currencyFormatter(order?.totalPrice)}</td>
                    <td>
                      <p className="text-sm">
                        {order?.orderType == "pos"
                          ? order?.posPayments?.map((method, i) => (
                            <span key={i} className="inline-block">
                              {method?.method?.name}-
                              {currencyFormatter(method?.amount)}
                            </span>
                          ))
                          : order?.paymentMethod}
                      </p>
                      <p className="text-xs text-base-100 mt-1 rounded w-max">
                        {order?.isPaid ? (
                          <span className="bg-green-500 p-1">Paid</span>
                        ) : (
                          <span className="bg-orange-500 p-1 whitespace-nowrap">
                            Unpaid{" "}
                            {order?.dueAmount &&
                              `- ${currencyFormatter(order.dueAmount)}`}
                          </span>
                        )}
                      </p>
                    </td>
                    <td>{order?.orderType}</td>
                    <td>
                      <OrderStatus order={order} />
                    </td>
                    <td>
                      {order?.courierBy && (
                        <div className="flex items-center gap-1">
                          <p>{order?.courierBy}</p>
                          {order?.tracking_code && (
                            <Link
                              to={`${order?.courierBy.toLowerCase() == "pathao"
                                ? `https://merchant.pathao.com/tracking?consignment_id=${order?.tracking_code}&phone=${order?.customer?.phone}`
                                : `https://steadfast.com.bd/t/${order?.tracking_code}`
                                }`}
                              target="_blank"
                            >
                              <CgTrack className="text-blue-500 text-lg" />
                            </Link>
                          )}
                        </div>
                      )}
                    </td>
                    <td>
                      <div className="flex items-center gap-2 text-base">
                        <Link to={`/admin/order/edit/${order?._id}`}>
                          <AiOutlineEdit />
                        </Link>
                        <Link to={`/admin/order/view/${order?._id}`}>
                          <AiOutlineEye />
                        </Link>
                        <Link
                          to={`/admin/order/invoice/${order?._id}`}
                          target="_blank"
                        >
                          <TbFileInvoice />
                        </Link>
                        <button onClick={() => deleteOrderHandler(order?._id)}>
                          <AiOutlineDelete />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <PaginationWrap
        limit={limit}
        setLimit={setLimit}
        meta={data?.meta}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </section>
  );
}
