import Spinner from "@/components/shared/Spinner";
import type { TResponse } from "@/interface/globalInterface";
import type { IOrder, IOrderProduct } from "@/interface/orderInterface";
import {
  useGetOrderByIdQuery,
  useUpdateOrderMutation,
} from "@/redux/features/order/orderApi";
import { currencyFormatter } from "@/utils/currencyFormatter";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { AiOutlineDelete, AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";
import { useNavigate, useParams } from "react-router-dom";

export default function EditOrder() {
  const params = useParams();
  const id = params.id;
  const navigate = useNavigate();
  const [note, setNote] = useState("");
  const [address, setAddress] = useState("");
  const [shipping, setShipping] = useState(0);
  const [orderProducts, setOrderProducts] = useState<IOrderProduct[]>([]);
  const [posDiscount, setPosDiscount] = useState(0);
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [couponCode, setCouponCode] = useState("");
  const [couponError, setCouponError] = useState("");

  const { data, isLoading } = useGetOrderByIdQuery(id);
  const order: IOrder = data?.data;
  const products: IOrderProduct[] = data?.data?.products;

  useEffect(() => {
    if (order?.shippingInfo?.note) {
      setNote(order?.shippingInfo?.note);
    }
    if (order?.shippingInfo?.address) {
      setAddress(order?.shippingInfo?.address);
    }
    if (order?.shippingCharge) {
      setShipping(order?.shippingCharge);
    }
    if (products) {
      setOrderProducts(products);
    }
    if (order?.posDiscount) {
      setPosDiscount(order?.posDiscount);
    }
    if (order?.couponCode) {
      setCouponCode(order?.couponCode);
    }
    if (order?.couponDiscount) {
      setCouponDiscount(order?.couponDiscount);
    }
  }, [order, products]);

  const handleQuantityChange = (sku: string | undefined, increment: number) => {
    setOrderProducts((prev) =>
      prev.map((item) =>
        item.sku === sku
          ? { ...item, quantity: Math.max(item.quantity + increment, 1) }
          : item
      )
    );
  };

  const handleQuantityInputChange = (
    sku: string | undefined,
    value: string
  ) => {
    const quantity = Math.max(Number(value), 1); // Minimum 1
    setOrderProducts((prev) =>
      prev.map((item) => (item.sku === sku ? { ...item, quantity } : item))
    );
  };

  const handleRemoveProduct = (sku: string | undefined) => {
    if (orderProducts.length <= 1) {
      alert("Minimum 1 product must remain in the order.");
      return;
    }

    const isConfirm = window.confirm("Are you sure remove this product?");
    if (isConfirm) {
      setOrderProducts((prev) => prev.filter((item) => item.sku !== sku));
    }
  };

  const { subTotal } = (orderProducts || []).reduce(
    (acc, item) => {
      const itemSubTotal = item.price * item.quantity;
      const itemDiscount = item.discount
        ? (itemSubTotal * item.discount) / 100
        : 0;

      acc.subTotal += itemSubTotal - itemDiscount;

      return acc;
    },
    { subTotal: 0 }
  );

  const total = subTotal + shipping - posDiscount - couponDiscount;

  useEffect(() => {
    if (!couponCode || !subTotal) return;

    const finalSubTotal = subTotal;

    const checkCoupon = async () => {
      const res = await fetch(
        `${
          import.meta.env.VITE_BACKEND_URL
        }/api/coupon/check?coupon=${couponCode}&totalShopping=${finalSubTotal}`
      );
      const data = await res.json();

      if (!data?.success) {
        setCouponDiscount(0);
        setCouponError(data?.message || "Invalid coupon");
        return;
      }
    };

    checkCoupon();
  }, [couponCode, subTotal]);

  const [updateOrder, { isLoading: uIsLoading }] = useUpdateOrderMutation();

  const handleSubmit = async () => {
    const data = {
      shippingInfo: {
        address,
        note,
      },
      shippingCharge: shipping,
      products: orderProducts?.map((product) => ({
        ...product,
        productId: product?.productId?._id,
      })),
      posDiscount,
    };

    const res = (await updateOrder({ id, data })) as TResponse;
    if (res?.data?.success) {
      toast.success(res?.data?.message || "Order update successfully!");
      navigate("/admin/order/all");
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

  if (isLoading) return <Spinner />;

  return (
    <section>
      <div className="grid lg:grid-cols-2 gap-4">
        {/* customer info */}
        <div className="border rounded-lg bg-base-100 p-3">
          <h2 className="text-lg font-medium">Shipping & Billing</h2>

          <form className="mt-4 flex flex-col gap-3">
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label>Full Name *</label>
                <input
                  type="text"
                  className="input"
                  value={order?.customer?.name}
                  readOnly
                />
              </div>
              <div>
                <label>Phone *</label>
                <input
                  type="text"
                  className="input"
                  value={order?.customer?.phone}
                  readOnly
                />
              </div>
            </div>
            <div>
              <label>Full Address *</label>
              <textarea
                className="input"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              ></textarea>
            </div>

            <div>
              <label>Note</label>
              <textarea
                className="input"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              ></textarea>
            </div>

            <div>
              <label>Shipping Charge *</label>
              <input
                type="number"
                className="input"
                value={shipping}
                onChange={(e) => setShipping(Number(e.target.value))}
              />
            </div>
          </form>
        </div>

        {/* order summary */}
        <div className="border rounded-lg bg-base-100 p-3">
          <h2 className="text-lg font-medium">Order Summary</h2>
          <div className="mt-2">
            {orderProducts?.map((product, i) => (
              <div
                key={i}
                className="flex items-center justify-between border-b py-2"
              >
                <div className="flex items-center gap-2">
                  <img
                    src={`${import.meta.env.VITE_BACKEND_URL}/${
                      product?.productId?.thumbnail
                    }`}
                    alt={product?.productId?.title}
                    width={80}
                    height={50}
                    className="w-12 object-cover"
                  />
                  <div>
                    <h2 className="text-[15px]">{product?.productId?.title}</h2>
                    <div className="mt-1 flex items-center gap-2">
                      {product?.sku && (
                        <p className="rounded bg-gray-100 px-2 py-1 text-xs">
                          sku: {product?.sku}
                        </p>
                      )}
                      <div className="flex items-center border text-xs rounded px-3 py-px gap-2 bg-gray-100">
                        <button
                          type="button"
                          onClick={() => handleQuantityChange(product.sku, -1)}
                        >
                          <AiOutlineMinus />
                        </button>
                        <input
                          type="number"
                          value={product.quantity}
                          style={{
                            width: "40px",
                            padding: "3px",
                            border: "none",
                            textAlign: "center",
                            MozAppearance: "textfield",
                            fontSize: "12px",
                          }}
                          className="hide_number_input_arrow"
                          onChange={(e) =>
                            handleQuantityInputChange(
                              product.sku,
                              e.target.value
                            )
                          }
                        />
                        <button
                          type="button"
                          onClick={() => handleQuantityChange(product.sku, 1)}
                        >
                          <AiOutlinePlus />
                        </button>
                      </div>
                      <p>
                        {currencyFormatter(
                          (product?.price -
                            (product?.price * (product?.discount ?? 0)) / 100) *
                            product?.quantity
                        )}
                      </p>
                      {typeof product?.discount === "number" &&
                        product?.discount > 0 && (
                          <p className="bg-green-50 text-green-500 px-1 py-[2px] rounded text-[11px]">
                            save{" "}
                            <span className="text-[10px]">
                              {currencyFormatter(
                                ((product?.price * (product?.discount ?? 0)) /
                                  100) *
                                  product?.quantity
                              )}
                            </span>
                          </p>
                        )}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className="text-neutral/80 hover:text-red-600 duration-300"
                  onClick={() => handleRemoveProduct(product.sku)}
                >
                  <AiOutlineDelete className="text-lg" />
                </button>
              </div>
            ))}
          </div>
          <div className="mt-2">
            <div className="flex items-center justify-between border-b pb-2">
              <p>Subtotal</p>
              <p>{currencyFormatter(subTotal)}</p>
            </div>
            <div className="flex items-center justify-between border-b py-2 text-[15px]">
              <p>Shipping Charge</p>
              <p>{currencyFormatter(shipping)}</p>
            </div>

            <div className="flex items-center justify-between border-b py-2 text-[15px] text-red-500">
              <p>POS Discount</p>
              <input
                type="number"
                value={posDiscount}
                onChange={(e) => setPosDiscount(Number(e.target.value))}
                style={{
                  width: "100px",
                  textAlign: "end",
                }}
              />
            </div>

            {couponDiscount > 0 && (
              <div className="flex items-center justify-between border-b py-2 text-[15px] text-red-500">
                <p>Coupon Discount - {couponCode}</p>
                <p>{currencyFormatter(couponDiscount)}</p>
              </div>
            )}
            {couponError && (
              <div className="flex items-center justify-between border-b py-2 text-[15px] text-red-500">
                <p>Coupon Discount - {couponCode}</p>
                <p>{couponError}</p>
              </div>
            )}

            <div className="flex items-center justify-between py-2 font-medium text-lg">
              <p>Total</p>
              <p>{currencyFormatter(total)}</p>
            </div>
          </div>
        </div>

        <button
          onClick={handleSubmit}
          className="bg-primary text-base-100 py-2 rounded flex justify-center w-max px-6"
          disabled={uIsLoading}
        >
          {uIsLoading ? "Loading..." : "Update Order"}
        </button>
      </div>
    </section>
  );
}
