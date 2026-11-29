import Coupon from "@/components/modules/checkout/Coupon";
import PaymentMethod from "@/components/modules/checkout/PaymentMethod";
import ShippingArea from "@/components/modules/checkout/ShippingArea";
import type { TResponse } from "@/interface/globalInterface";
import {
  changeQuantity,
  clearCart,
  removeFromCart,
} from "@/redux/features/cart/cartSlice";
import { useAddOrderMutation } from "@/redux/features/order/orderApi";
import { useAppDispatch, useAppSelector } from "@/redux/hook/hooks";
import { currencyFormatter } from "@/utils/currencyFormatter";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { AiOutlineDelete, AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import parser from "html-react-parser";
import usePageView from "@/hooks/usePageView";
import { useAddIncompleteOrderMutation } from "@/redux/features/order/incompleteOrderApi";
import { getDiscountedPrice } from "@/utils/getDiscountedPrice";

export interface IPaymentMethod {
  _id: string;
  name: string;
  type: string;
  instruction?: string;
}

export default function Checkout() {
  usePageView("Checkout");
  const { carts } = useAppSelector((state) => state.cart);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [shipping, setShipping] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState<IPaymentMethod | null>(
    null,
  );
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [couponCode, setCouponCode] = useState<string>("");
  const [couponDiscount, setCouponDiscount] = useState<number>(0);
  const [manualAccountNumber, setManualAccountNumber] = useState("");
  const [manualTransactionId, setManualTransactionId] = useState("");

  const { subTotal } = (carts || []).reduce(
    (acc, item) => {
      const finalPrice = getDiscountedPrice(
        item.price,
        item.discount,
        item.discountType,
      );

      acc.subTotal += finalPrice * item.quantity;
      return acc;
    },
    { subTotal: 0 },
  );

  const total = Math.max(subTotal + shipping - couponDiscount, 0);

  useEffect(() => {
    window.scroll(0, 0);

    if (carts?.length > 0) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "begin_checkout",
        customer: {
          name,
          phone,
          address,
        },
        ecommerce: {
          currency: "BDT",
          value: total,
          items: carts?.map((product) => ({
            item_id: product?._id,
            item_name: product?.title,
            price: getDiscountedPrice(
              product.price,
              product.discount,
              product.discountType,
            ),
            quantity: product?.quantity,
            item_discount: Number(product?.discount),
            discount_type: product?.discountType,
          })),
        },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [carts]);

  const [addIncompleteOrder] = useAddIncompleteOrderMutation();
  useEffect(() => {
    const validBdPhoneNumber = (phone: string) => {
      const phoneRegex = /^(?:\+88)?01[3-9]\d{8}$/;
      return phoneRegex.test(phone);
    };

    const delayDebounceFn = setTimeout(() => {
      const addIncompleteOrderData = async () => {
        const customer = {
          name,
          phone,
          address,
        };

        const products = carts?.map((item) => ({
          productId: item?._id,
          quantity: Number(item?.quantity),
          sku: item?.sku,
          price: getDiscountedPrice(
            item?.price,
            item?.discount,
            item?.discountType,
          ),
          discount: Number(item?.discount),
          discountType: item?.discountType,
        }));

        const data = {
          customer,
          products,
        };

        if (validBdPhoneNumber(phone) && name) {
          await addIncompleteOrder(data);
        }
      };

      if (name && validBdPhoneNumber(phone)) {
        addIncompleteOrderData();
      }
    }, 3000);

    return () => clearTimeout(delayDebounceFn);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phone, name, address]);

  const [addOrder, { isLoading }] = useAddOrderMutation();

  const handlePlaceOrder = async () => {
    if (!name || name == "") return toast.error("Name is required");
    if (!phone || phone == "") return toast.error("Phone is required");
    const phoneRegex = /^(?:\+88)?01[3-9]\d{8}$/;
    if (!phoneRegex.test(phone)) {
      return toast.error("Please enter a valid Bangladeshi phone number");
    }
    if (!address || address == "") return toast.error("Address is required");

    if (paymentMethod?.type == "manual" && manualAccountNumber == "")
      return toast.error("Account Number is required");
    if (paymentMethod?.type == "manual" && manualTransactionId == "")
      return toast.error("Transaction Id is required");

    const customer = {
      name,
      phone,
      source: "e-commerce",
      email,
    };
    const shippingInfo = {
      address,
      note,
    };

    const data = {
      customer,
      shippingInfo,
      shippingCharge: shipping,
      paymentInfo: { paymentMethod, manualAccountNumber, manualTransactionId },
      couponCode,
      products: carts?.map((item) => ({
        productId: item?._id,
        quantity: Number(item?.quantity),
        sku: item?.sku,
        price: getDiscountedPrice(
          item?.price,
          item?.discount,
          item?.discountType,
        ),
      })),
      orderType: "e-commerce",
    };

    const res = (await addOrder(data)) as TResponse;
    if (res?.data?.success) {
      toast.success(res?.data?.message || "Order placed successfully!");
      dispatch(clearCart());
      setName("");
      setPhone("");
      setAddress("");
      setShipping(0);
      setCouponCode("");
      setNote("");

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "purchase",
        customer: {
          name,
          phone,
          address,
        },
        ecommerce: {
          currency: "BDT",
          value: total,
          order_id: res?.data?.data?._id,
          items: carts?.map((product) => ({
            item_id: product?._id,
            item_name: product?.title,
            price: getDiscountedPrice(
              product?.price,
              product?.discount,
              product?.discountType,
            ),
            quantity: product?.quantity,
            item_discount: Number(product?.discount),
          })),
        },
      });

      navigate(`/order/success/${res?.data?.data?._id}`);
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

  return (
    <section className="py-5 text-neutral">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-4">
          <div>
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
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label>Phone *</label>
                    <input
                      type="text"
                      className="input"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label>
                    Email <small>(optional)</small>
                  </label>
                  <input
                    type="email"
                    className="input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div>
                  <label>Full Address *</label>
                  <textarea
                    className="input"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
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
              </form>
            </div>

            <div className="mt-2 grid sm:grid-cols-2 gap-3 items-start">
              <div className="border rounded-lg bg-base-100 p-3">
                <h2 className="text-[17px] font-medium">Payment Method</h2>
                <PaymentMethod setPaymentMethod={setPaymentMethod} />
              </div>

              <div className="border rounded-lg bg-base-100 p-3">
                <h2 className="text-[17px] font-medium">Shipping Area</h2>

                <ShippingArea setShipping={setShipping} />
              </div>
            </div>

            {paymentMethod?.type == "manual" && paymentMethod?.instruction && (
              <div className="mt-4">{parser(paymentMethod?.instruction)}</div>
            )}
          </div>

          <div>
            {/* Coupon */}
            <Coupon
              subTotal={subTotal}
              setCouponDiscount={setCouponDiscount}
              setCouponCode={setCouponCode}
              couponCode={couponCode}
            />

            {/* order summary */}
            <div className="mt-2 border rounded-lg bg-base-100 p-3">
              <h2 className="text-lg font-medium">Order Summary</h2>
              <div className="mt-2">
                {carts?.map((product, i) => {
                  const finalPrice = getDiscountedPrice(
                    product?.price,
                    product?.discount,
                    product?.discountType,
                  );

                  const saved =
                    product?.price * product?.quantity -
                    finalPrice * product?.quantity;

                  return (
                    <div
                      key={i}
                      className="flex items-center justify-between border-b py-2"
                    >
                      <div className="flex items-center gap-2">
                        <img
                          src={`${import.meta.env.VITE_BACKEND_URL}/${
                            product?.thumbnail
                          }`}
                          alt={product?.title}
                          width={80}
                          height={50}
                          className="w-12 object-cover"
                        />
                        <div>
                          <h2 className="text-[15px]">{product?.title}</h2>
                          <div className="mt-1 flex items-center gap-2">
                            {product?.sku && (
                              <p className="rounded bg-gray-100 px-2 py-1 text-xs">
                                sku: {product?.sku}
                              </p>
                            )}
                            <div className="flex items-center border text-xs rounded px-3 py-px gap-2 bg-gray-100">
                              <button
                                onClick={() =>
                                  dispatch(
                                    changeQuantity({
                                      _id: product?._id,
                                      quantity: product?.quantity - 1,
                                      sku: product?.sku,
                                    }),
                                  )
                                }
                              >
                                <AiOutlineMinus />
                              </button>
                              <input
                                type="number"
                                value={product?.quantity}
                                onChange={(e) => {
                                  dispatch(
                                    changeQuantity({
                                      _id: product?._id,
                                      quantity: Number(e.target.value),
                                      sku: product?.sku,
                                    }),
                                  );
                                }}
                                style={{
                                  width: "40px",
                                  padding: "3px",
                                  border: "none",
                                  textAlign: "center",
                                  MozAppearance: "textfield",
                                  fontSize: "12px",
                                }}
                                className="hide_number_input_arrow"
                              />
                              <button
                                onClick={() =>
                                  dispatch(
                                    changeQuantity({
                                      _id: product?._id,
                                      quantity: product?.quantity + 1,
                                      sku: product?.sku,
                                    }),
                                  )
                                }
                              >
                                <AiOutlinePlus />
                              </button>
                            </div>
                            <p>
                              {currencyFormatter(finalPrice * product.quantity)}
                            </p>
                            {saved > 0 && (
                              <span className="bg-green-50 text-green-500 px-1 py-[2px] rounded text-[11px]">
                                save {currencyFormatter(saved)}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => dispatch(removeFromCart(product))}
                        className="text-neutral/80 hover:text-red-600 duration-300"
                      >
                        <AiOutlineDelete className="text-lg" />
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="mt-2">
                <div className="flex items-center justify-between border-b pb-2">
                  <p>Subtotal</p>
                  <p>{currencyFormatter(subTotal)}</p>
                </div>
                <div className="flex items-center justify-between border-b py-2 text-[15px] text-green-600">
                  <p>Shipping Charge</p>
                  <p>{currencyFormatter(shipping)}</p>
                </div>
                <div className="flex items-center justify-between border-b py-2 text-[15px] text-red-500">
                  <p>Discount</p>
                  <p>{currencyFormatter(couponDiscount)}</p>
                </div>
                <div className="flex items-center justify-between py-2 font-medium text-lg">
                  <p>Total</p>
                  <p>{currencyFormatter(total)}</p>
                </div>
              </div>

              {paymentMethod?.type === "manual" && (
                <div className="mt-2 grid sm:grid-cols-2 gap-3">
                  <div>
                    <label>Account Number *</label>
                    <input
                      type="text"
                      className="input"
                      value={manualAccountNumber}
                      onChange={(e) => setManualAccountNumber(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label>Transaction ID *</label>
                    <input
                      type="text"
                      className="input"
                      value={manualTransactionId}
                      onChange={(e) => setManualTransactionId(e.target.value)}
                      required
                    />
                  </div>
                </div>
              )}

              <div className="mt-3">
                {paymentMethod?.type === "cod" ||
                paymentMethod?.type === "manual" ? (
                  <button
                    onClick={handlePlaceOrder}
                    className="bg-primary text-base-100 py-2 rounded flex justify-center w-full"
                    disabled={isLoading}
                  >
                    {isLoading ? "Loading..." : "Place Order"}
                  </button>
                ) : (
                  <button className="bg-primary text-base-100 py-2 rounded flex justify-center w-full">
                    Proceed to Payment
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
