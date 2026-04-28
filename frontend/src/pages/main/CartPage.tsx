import { MdOutlineRemoveShoppingCart } from "react-icons/md";
import { MdDeleteSweep } from "react-icons/md";
import {
  changeQuantity,
  clearCart,
  removeFromCart,
} from "@/redux/features/cart/cartSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hook/hooks";
import { currencyFormatter } from "@/utils/currencyFormatter";
import { AiOutlineDelete } from "react-icons/ai";
import { Link } from "react-router-dom";
import { AiOutlinePlus } from "react-icons/ai";
import { AiOutlineMinus } from "react-icons/ai";
import usePageView from "@/hooks/usePageView";
import { useEffect } from "react";
import { getDiscountedPrice } from "@/utils/getDiscountedPrice";


export default function CartPage() {
  usePageView("Cart");
  const { carts } = useAppSelector((state) => state.cart);
  const dispatch = useAppDispatch();

  const { subTotal, discount, total } = (carts || []).reduce(
    (acc, item) => {
      const itemSubTotal = item.price * item.quantity;

      const discountedPrice = getDiscountedPrice(
        item.price,
        item.discount,
        item.discountType
      );

      const itemDiscount = (item.price - discountedPrice) * item.quantity;

      acc.subTotal += itemSubTotal;
      acc.discount += itemDiscount;
      acc.total += itemSubTotal - itemDiscount;

      return acc;
    },
    { subTotal: 0, discount: 0, total: 0 }
  );

  useEffect(() => {
    window.scrollTo(0, 0);

    if (carts?.length > 0) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "cart_view",
        ecommerce: {
          currency: "BDT",
          value: total,
          items: carts?.map((product) => ({
            item_id: product?._id,
            item_name: product?.title,
            price: getDiscountedPrice(
              product?.price,
              product?.discount,
              product?.discountType
            ),
            quantity: product?.quantity,
            item_discount: Number(product?.discount),
          })),
        },
      });
    }
  }, [carts, total]);

  return (
    <section className="py-5">
      <div className="container">
        {carts?.length > 0 ? (
          <div className="grid grid-cols-3 gap-3 items-start">
            <div className="col-span-2 bg-base-100 p-3 rounded-lg border">
              <h2 className="text-lg font-medium mb-3">Shopping Cart</h2>
              <div className="mt-2">
                {carts?.map((product, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between border-b py-2"
                  >
                    <div className="flex items-center gap-2">
                      <img
                        src={`${import.meta.env.VITE_BACKEND_URL}/${product?.thumbnail
                          }`}
                        alt={product?.title}
                        width={80}
                        height={50}
                        className="w-12 object-cover"
                      />
                      <div>
                        <h2 className="text-[15px]">{product?.title}</h2>
                        <div className="mt-1 flex items-center gap-2">
                          <p className="rounded bg-gray-100 px-2 py-1 text-sm">
                            {currencyFormatter(product?.price)}
                            {product?.discount && product?.discount > 0 ? (
                              <span className="ml-2 text-xs text-green-600">
                                (-{product.discount}{product?.discountType == "flat"
                                  ? "৳"
                                  : "%"})
                              </span>
                            ) : null}
                          </p>
                          {product?.sku && (
                            <p className="rounded bg-gray-100 px-2 py-1 text-sm">
                              sku: {product?.sku}
                            </p>
                          )}

                          <div className="flex items-center border text-sm rounded px-3 py-px gap-2 bg-gray-100">
                            <button
                              onClick={() =>
                                dispatch(
                                  changeQuantity({
                                    _id: product?._id,
                                    quantity: product?.quantity - 1,
                                    sku: product?.sku,
                                  })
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
                                  })
                                );
                              }}
                              style={{
                                width: "42px",
                                padding: "3px",
                                border: "none",
                                textAlign: "center",
                                MozAppearance: "textfield",
                                fontSize: "14px",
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
                                  })
                                )
                              }
                            >
                              <AiOutlinePlus />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1 items-end">
                      <p>
                        {currencyFormatter(
                          getDiscountedPrice(product.price, product.discount, product.discountType) *
                          product.quantity
                        )}
                      </p>
                      <button
                        onClick={() => dispatch(removeFromCart(product))}
                        className="text-neutral/80 hover:text-red-600 duration-300"
                      >
                        <AiOutlineDelete className="text-lg" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex justify-end">
                <button
                  onClick={() => dispatch(clearCart())}
                  className="flex items-center gap-1 bg-red-500 text-base-100 hover:bg-red-600 duration-300 px-3 text-sm rounded py-1.5"
                >
                  <MdDeleteSweep className="text-base" /> Clear Cart
                </button>
              </div>
            </div>
            <div className="bg-base-100 p-3 rounded-lg border">
              <h2 className="text-lg font-medium">Cart Summary</h2>
              <div className="mt-3 flex items-center justify-between border-b pb-2">
                <p>Subtotal</p>
                <p>{currencyFormatter(subTotal)}</p>
              </div>
              <div className="flex items-center justify-between border-b py-2 text-[15px] text-red-500">
                <p>Discount</p>
                <p>{currencyFormatter(discount)}</p>
              </div>
              <div className="flex items-center justify-between py-2 font-medium text-lg">
                <p>Total</p>
                <p>{currencyFormatter(total)}</p>
              </div>

              <div className="mt-3">
                <Link to="/checkout" className="primary_btn w-full">
                  Proceed to Checkout
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="h-[70vh] flex justify-center items-center flex-col gap-2">
            <MdOutlineRemoveShoppingCart className="text-3xl sm:text-5xl text-secondary" />
            <h2 className="text-lg">Your cart is empty!</h2>
            <Link to="/products" className="primary_btn">
              Go back to shopping
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
