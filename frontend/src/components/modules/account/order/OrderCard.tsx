import moment from "moment";
import { FiDownload } from "react-icons/fi";
import { BiDotsVerticalRounded } from "react-icons/bi";
import { useState } from "react";
import type { IOrder, IOrderProduct } from "@/interface/orderInterface";
import { currencyFormatter } from "@/utils/currencyFormatter";
import { Link } from "react-router-dom";

export default function OrderCard({ order }: { order: IOrder }) {
  const [orderDetails, setOrderDetails] = useState(false);

  return (
    <div key={order?._id} className="border rounded-lg p-3 bg-base-100">
      <div className="flex flex-wrap gap-2 justify-between items-center">
        <div>
          <h3 className="font-semibold">Order #: {order?.invoiceNumber}</h3>
          <p className="flex items-center gap-3 text-[13px] text-neutral-content">
            {order?.products?.length}{" "}
            {order?.products?.length > 1 ? "Products" : "Product"} | By{" "}
            {order?.customer?.name} |{" "}
            {moment(order?.createdAt).format("hh:mm, MMM d yyyy")}
          </p>
        </div>

        <div className="flex gap-1">
          <button className="flex items-center gap-2 border rounded-lg px-4 py-2 text-xs font-medium hover:bg-gray-100 duration-200">
            <FiDownload /> Download Invoice
          </button>
          <button
            onClick={() => setOrderDetails(!orderDetails)}
            className="border rounded-lg px-2 py-2 text-sm hover:bg-gray-100 duration-200"
          >
            <BiDotsVerticalRounded />
          </button>
        </div>
      </div>

      {orderDetails && (
        <div className="mt-3 border-t pt-3">
          <div className="flex flex-col gap-1">
            <div className="grid grid-cols-4 gap-4 text-sm">
              <p className="text-neutral-content">Status:</p>
              <p className="col-span-3 capitalize">{order?.status}</p>
            </div>

            <div className="grid grid-cols-4 gap-4 text-sm">
              <p className="text-neutral-content">Delivered to:</p>
              <p className="col-span-3 capitalize">
                {order?.shippingInfo?.address}
              </p>
            </div>

            <div className="grid grid-cols-4 gap-4 text-sm">
              <p className="text-neutral-content">Delivered Note:</p>
              <p className="col-span-3 capitalize">
                {order?.shippingInfo?.note}
              </p>
            </div>

            <div className="grid grid-cols-4 gap-4 text-sm font-semibold">
              <p className="text-neutral">Total:</p>
              <p className="col-span-3 capitalize">
                {currencyFormatter(order?.totalPrice)}
              </p>
            </div>
          </div>

          <div className="mt-3 border-t pt-3">
            <div className="grid sm:grid-cols-2 gap-2">
              {order?.products?.map((product: IOrderProduct) => (
                <div key={product?.sku} className="grid grid-cols-5 gap-3">
                  <div>
                    <img
                      src={
                        import.meta.env.VITE_BACKEND_URL +
                        product?.productId?.thumbnail
                      }
                      alt={product?.productId?.title}
                      className="w-full max-h-[70px] object-cover rounded"
                    />
                  </div>
                  <div className="text-sm col-span-4 flex flex-col gap-1">
                    <Link
                      to={`/product/${product?.productId?.slug}`}
                      target="_blank"
                    >
                      <h2 className="font-medium">
                        {product?.productId?.title}
                      </h2>
                    </Link>
                    <p className="text-neutral-content text-[13px]">
                      Quantity: {product?.quantity}x ={" "}
                      {currencyFormatter(product?.price * product?.quantity)}
                    </p>
                    {product?.sku && (
                      <p className="text-neutral-content text-[13px]">
                        SKU: {product?.sku}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
