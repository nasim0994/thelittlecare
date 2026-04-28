import { AiOutlineDelete } from "react-icons/ai";
import { AiOutlineEye } from "react-icons/ai";
import { Link } from "react-router-dom";
import { useState } from "react";
import PaginationWrap from "@/components/PaginationWrap/PaginationWrap";
import type { IOrder } from "@/interface/orderInterface";
import { maximumRange } from "@/utils/customStaticRanges";
import { formatToLocalISOString } from "@/utils/formatToLocalISOString";
import type { TResponse } from "@/interface/globalInterface";
import toast from "react-hot-toast";
import { Checkbox } from "@/components/ui/checkbox";
import TableSkeleton from "@/components/shared/Skeleton/TableSkeleton";
import moment from "moment";
import {
  useDeleteIncompleteOrderMutation,
  useDeleteMultiIncompleteOrderMutation,
  useGetAllIncompleteOrderQuery,
} from "@/redux/features/order/incompleteOrderApi";
import type { ISelectedProduct } from "../order/AllOrder";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import IncompleteOrderFilter from "@/components/modules/admin/incompleteOrder/IncompleteOrderFilter";

export default function AllIncompleteOrder() {
  const [limit, setLimit] = useState<undefined | string>("20");
  const [currentPage, setCurrentPage] = useState(1);
  const [state, setState] = useState([
    {
      startDate: maximumRange.range().startDate,
      endDate: maximumRange.range().endDate,
      key: "selection",
    },
  ]);
  const [selectedOrders, setSelectedOrders] = useState<IOrder[]>([]);
  const [selectAll, setSelectAll] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<
    ISelectedProduct | undefined
  >(undefined);
  const [search, setSearch] = useState("");

  const startDate = state[0].startDate
    ? formatToLocalISOString(state[0].startDate)
    : "";
  const endDate = state[0].endDate
    ? formatToLocalISOString(state[0].endDate)
    : "";

  const { data, isLoading, isFetching } = useGetAllIncompleteOrderQuery({
    limit,
    page: currentPage,
    startDate,
    endDate,
    search,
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

  const [deleteIncompleteOrder] = useDeleteIncompleteOrderMutation();
  const deleteOrderHandler = async (id: string) => {
    const isConfirm = window.confirm("Do you want to delete this order?");

    if (isConfirm) {
      const res = (await deleteIncompleteOrder(id)) as TResponse;

      if (res?.data?.success) {
        toast.success(
          res?.data?.message || "Incomplete Order delete successfully!"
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

  const [deleteMultiIncompleteOrder] = useDeleteMultiIncompleteOrderMutation();
  const handleDeleteMultiIncompleteOrder = async () => {
    const isConfirm = window.confirm("Are you sure you want to delete?");
    if (!isConfirm) return;

    const res = (await deleteMultiIncompleteOrder(
      selectedOrders?.map((order) => order?._id)
    )) as TResponse;
    if (res?.data?.success) {
      toast.success(
        res?.data?.message || "Incomplete Orders deleted successfully!"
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
          : res?.error?.data?.message || "Something went wrong!"
      );
      console.log(res);
    }
  };

  return (
    <section>
      <div className="bg-base-100 p-2 border border-border rounded shadow flex justify-between items-center">
        <h2 className="font-medium text-neutral">
          All Incomplete Order ({data?.meta?.total})
        </h2>
      </div>

      <div className="mt-1 p-2 bg-base-100 border border-border rounded shadow text-neutral">
        <div className="flex items-center justify-between">
          <IncompleteOrderFilter
            search={search}
            setSearch={setSearch}
            state={state}
            setState={setState}
          />

          {selectedOrders?.length > 0 && (
            <button
              onClick={() => handleDeleteMultiIncompleteOrder()}
              className="bg-red-500 text-base-100 hover:bg-red-600 duration-200 px-4 py-2 rounded text-sm"
            >
              Delete
            </button>
          )}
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
                <th>Order</th>
                <th className="w-[30%]">Customer</th>
                <th>Products</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {isLoading || isFetching ? (
                <TableSkeleton cols={6} />
              ) : (
                orders?.map((order, i: number) => (
                  <tr key={order?._id}>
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
                      <p>{moment(order?.date).format("DD-MMM-YYYY")}</p>
                      <p>{moment(order?.date).format("HH:mm")}</p>
                    </td>
                    <td>
                      <div className="flex flex-col gap-1.5">
                        <h5 className="font-medium">
                          Name: {order?.customer?.name}
                        </h5>
                        <div className="-mt-1.5 text-neutral/85 flex items-center gap-2 whitespace-nowrap">
                          <Link to={`tel:${order?.customer?.phone}`}>
                            Phone: {order?.customer?.phone}
                          </Link>

                          <Link
                            to={`/admin/fraud-checker?phone=${order?.customer?.phone}`}
                            target="_blank"
                          >
                            <AiOutlineEye />
                          </Link>
                        </div>
                        <div className="-mt-1.5 text-sm text-neutral/85">
                          Address:{" "}
                          <Link
                            to={`https://maps.google.com/?q=${encodeURIComponent(
                              order?.customer?.address || ""
                            )}`}
                            target="_blank"
                            className="leading-1"
                          >
                            {order?.customer?.address}
                          </Link>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="flex items-center">
                        {order?.products?.map((product) => (
                          <Dialog>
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
                    <td>
                      <div className="flex items-center gap-2 text-base">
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
