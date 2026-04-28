import { Link, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import moment from "moment";
import { FaPrint } from "react-icons/fa";
import { IoMdArrowBack } from "react-icons/io";
import {
  useDeleteOrderMutation,
  useGetOrderByIdQuery,
} from "@/redux/features/order/orderApi";
import Spinner from "@/components/shared/Spinner";
import { currencyFormatter } from "@/utils/currencyFormatter";
import type { IOrder, IOrderProduct } from "@/interface/orderInterface";
import OrderStatus from "@/components/modules/admin/order/OrderStatus";
import type { TResponse } from "@/interface/globalInterface";

export default function OrderDetails() {
  const params = useParams();
  const id = params.id;
  const navigate = useNavigate();

  const { data, isLoading } = useGetOrderByIdQuery(id);
  const order: IOrder = data?.data;
  const products: IOrderProduct[] = data?.data?.products;

  const subTotal = products?.reduce((acc, item) => {
    const price = item?.price;
    const discount = item?.discount ? item?.discount : 0;
    const discountPrice = price - (price * discount) / 100;
    const totalPrice = item?.quantity * discountPrice;
    return acc + totalPrice;
  }, 0);

  const [deleteOrder] = useDeleteOrderMutation();

  const deleteOrderHandler = async (id: string) => {
    const isConfirm = window.confirm("Do you want to delete this order?");

    if (isConfirm) {
      const res = (await deleteOrder(id)) as TResponse;

      if (res?.data?.success) {
        toast.success(res?.data?.message || "Order delete successfully!");
        navigate("/admin/order/all");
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

  if (isLoading) return <Spinner />;

  return (
    <section>
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            to="/admin/order/all"
            className="primary_btn flex w-max items-center gap-2 text-xs"
          >
            <IoMdArrowBack /> Go Back
          </Link>

          <div>
            <h1 className="text-xs text-primary">order/order-details</h1>
            <p>Order: #{order?._id}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to={`/admin/order/invoice/${order?._id}`}
            target="_blank"
            className="primary_btn"
          >
            <FaPrint className="text-sm" />
            Print
          </Link>

          <button
            onClick={() => deleteOrderHandler(order?._id)}
            className="whitespace-nowrap rounded bg-red-500 px-4 py-2 text-sm text-base-100"
          >
            Delete order
          </button>
        </div>
      </div>

      <div className="mt-4 rounded-md border bg-base-100 p-4">
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row">
          <div>
            <h2 className="text-xl">Invoice INV-{order?.invoiceNumber}</h2>
            <div className="gap-2 sm:flex">
              <p className="mt-1 w-max rounded bg-primary/10 px-2 py-1 text-[11px] text-primary">
                Placed On:{" "}
                {moment(order?.createdAt).format("Do MMMM YYYY hh:mm a")}
              </p>
              <p className="mt-1 w-max rounded bg-primary/10 px-2 py-1 text-[11px] text-primary">
                Updated:{" "}
                {moment(order?.updatedAt).format("Do MMMM YYYY hh:mm a")}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <OrderStatus order={order} className={"py-2 px-4"} />
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        <div className="rounded-md border bg-base-100 p-2">
          <h2 className="text-lg font-medium">Customer Info</h2>

          <div className="mt-3 flex flex-col gap-1 text-[15px] text-neutral">
            <p>Name: {order?.customer?.name}</p>
            <p>Phone: {order?.customer?.phone}</p>
            {order?.customer?.email && <p>Email: {order?.customer?.email}</p>}
            <p>Payment: {order?.paymentMethod}</p>
          </div>
        </div>

        <div className="rounded-md border bg-base-100 p-2">
          <h2 className="text-lg font-medium">Shipping Address</h2>

          <div className="mt-3 flex flex-col gap-1 text-[15px] text-neutral">
            <p>{order?.shippingInfo?.address}</p>
          </div>
        </div>

        <div className="rounded-md border bg-base-100 p-2">
          <h2 className="text-lg font-medium">Shipping Note</h2>

          <div className="mt-3 flex w-full flex-col gap-1 whitespace-pre-wrap break-words text-[15px] text-neutral">
            <p>{order?.shippingInfo?.note}</p>
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-md border bg-base-100 p-4">
        <h2 className="text-lg">Ordered Items</h2>

        <div className="relative mt-2 overflow-x-auto rounded-md border">
          <table>
            <thead>
              <tr>
                <th>SL</th>
                <th className="w-[30%]">Product</th>
                <th>Quantity</th>
                <th>SKU</th>
                <th>Price</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {products?.map((product, i) => {
                const price = product?.price;
                const totalPrice = product?.quantity * price;

                return (
                  <tr key={product?.productId?._id}>
                    <td>{i + 1}</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <img
                          src={`${import.meta.env.VITE_BACKEND_URL}/${product?.productId?.thumbnail
                            }`}
                          alt={product?.productId?.title}
                          className="h-9 w-9 rounded-full"
                          loading="lazy"
                        />

                        <div>
                          <p>{product?.productId?.title}</p>
                        </div>
                      </div>
                    </td>
                    <td>{product?.quantity}</td>
                    <td>{product?.sku}</td>
                    <td>
                      <p>{currencyFormatter(price)}</p>
                    </td>
                    <td>{currencyFormatter(totalPrice)}</td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr>
                <th colSpan={5} className="text-end">
                  Subtotal
                </th>
                <th>{currencyFormatter(subTotal)}</th>
              </tr>

              <tr>
                <td colSpan={5} className="text-end border-r">
                  Shipping Charge
                </td>
                <td>{currencyFormatter(order?.shippingCharge)}</td>
              </tr>

              {(order?.couponDiscount ?? 0) > 0 && (
                <tr>
                  <td colSpan={5} className="text-end">
                    <span className="text-red-500">Coupon Discount</span>
                  </td>
                  <td>
                    <span className="text-red-500">
                      {currencyFormatter(order?.couponDiscount ?? 0)}
                    </span>
                  </td>
                </tr>
              )}

              {(order?.posDiscount ?? 0) > 0 && (
                <tr>
                  <td colSpan={5} className="text-end">
                    <span className="text-red-500">POS Discount</span>
                  </td>
                  <td>
                    <span className="text-red-500">
                      {currencyFormatter(order?.posDiscount ?? 0)}
                    </span>
                  </td>
                </tr>
              )}

              <tr>
                <th colSpan={5} className="text-end">
                  Total
                </th>
                <th>{currencyFormatter(order?.totalPrice)}</th>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </section>
  );
}
