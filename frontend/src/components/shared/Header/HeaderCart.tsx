import { AiOutlineDelete, AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/redux/hook/hooks";
import ICart from "../icons/ICart";
import { currencyFormatter } from "@/utils/currencyFormatter";
import {
  changeQuantity,
  removeFromCart,
} from "@/redux/features/cart/cartSlice";
import { useEffect } from "react";
import { getDiscountedPrice } from "@/utils/getDiscountedPrice";

export default function HeaderCart() {
  const { carts } = useAppSelector((state) => state.cart);
  const dispatch = useAppDispatch();

  const total = (carts || []).reduce((acc, item) => {
    const finalPrice = getDiscountedPrice(
      item.price,
      item.discount,
      item.discountType
    );
    return acc + finalPrice * item.quantity;
  }, 0);

  useEffect(() => {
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
              product.price,
              product.discount,
              product.discountType
            ),
            quantity: product?.quantity,
            item_discount: Number(product?.discount),
          })),
        },
      });
    }
  }, [carts, total]);

  return (
    <Sheet>
      <SheetTrigger asChild>
        <button className="relative">
          <ICart width={24} height={24} />
          {carts?.length > 0 && (
            <span className="absolute -top-1 -right-1.5 bg-primary text-white text-xs font-medium rounded-full px-1">
              {carts.length}
            </span>
          )}
        </button>
      </SheetTrigger>

      <SheetContent className="flex flex-col justify-between">
        <SheetHeader>
          <SheetTitle className="font-medium text-neutral">
            Your Cart{" "}
            <small>
              {carts?.length} {carts?.length > 1 ? "items" : "item"}
            </small>
          </SheetTitle>
        </SheetHeader>

        <div className="h-[68vh] hideScroll flex flex-col gap-2 overflow-y-auto border-t p-4">
          {carts?.map((product, i) => {
            const finalPrice = getDiscountedPrice(
              product.price,
              product.discount,
              product.discountType
            );


            return <div
              key={i}
              className="flex items-center justify-between border-b pb-3"
            >
              <div className="flex items-center gap-2">
                <img
                  src={`${import.meta.env.VITE_BACKEND_URL}/${product?.thumbnail
                    }`}
                  alt={product?.title}
                  width={80}
                  height={50}
                  className="w-16 object-cover"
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
                            })
                          )
                        }
                      >
                        <AiOutlinePlus />
                      </button>
                    </div>
                    <p>
                      {currencyFormatter(
                        finalPrice * product.quantity
                      )}
                    </p>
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
          })}
        </div>

        <SheetFooter>
          <div className="w-full">
            <div className="flex items-center justify-between text-lg font-medium">
              <p>Total</p>
              <p>{currencyFormatter(total)}</p>
            </div>

            <div className="mt-4 flex flex-col gap-2 uppercase">
              <SheetClose asChild>
                <Link
                  to="/checkout"
                  className="rounded border border-primary py-2 text-center text-primary duration-300 hover:bg-primary hover:text-base-100"
                >
                  Continue To Checkout
                </Link>
              </SheetClose>
              <SheetClose asChild>
                <Link
                  to="/cart"
                  className="rounded border border-primary bg-primary py-2 text-center text-base-100 duration-300 hover:bg-transparent hover:text-primary"
                >
                  View Cart
                </Link>
              </SheetClose>
            </div>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
