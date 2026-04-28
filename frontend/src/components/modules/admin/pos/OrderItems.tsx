import { AiOutlineDelete } from "react-icons/ai";
import {
  changeQuantity,
  removeFromPosCart,
  type IPosCartItem,
} from "@/redux/features/cart/posCartSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hook/hooks";
import { currencyFormatter } from "@/utils/currencyFormatter";

export default function OrderItems() {
  const { posCarts } = useAppSelector((state) => state.posCart);
  const dispatch = useAppDispatch();

  return (
    <div className="my-3 md:h-[58vh] overflow-y-auto">
      <h3 className="text-neutral border-b border-border pb-1 text-[15px]">
        Order Items ({posCarts?.length})
      </h3>

      <div className="mt-2 flex flex-col gap-1">
        {posCarts?.map((product: IPosCartItem) => (
          <div className="bg-gray-100 rounded p-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                onClick={() => dispatch(removeFromPosCart(product))}
                className="text-xs text-gray-400 hover:text-red-500"
              >
                <AiOutlineDelete className="text-lg" />
              </button>
              <img
                src={`${import.meta.env.VITE_BACKEND_URL}/${product?.thumbnail
                  }`}
                alt={product?.title}
                className="w-10 object-cover"
                loading="lazy"
              />
              <div>
                <h2 className="text-sm text-neutral" title={product?.title}>
                  {product?.title?.length > 30
                    ? product?.title?.slice(0, 30) + "..."
                    : product?.title}
                </h2>
                <div className="flex items-center gap-2">
                  <p>
                    {currencyFormatter(product?.price)}
                  </p>
                </div>
                {product?.sku && (
                  <span className="text-xs text-neutral bg-base-100 px-1 rounded w-max">
                    {product?.sku}
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col items-center justify-center gap-1">
              <div className="bg-base-100 rounded-full px-1 py-px flex items-center">
                <button
                  onClick={() =>
                    dispatch(
                      changeQuantity({
                        _id: product._id,
                        sku: product.sku,
                        quantity: product.quantity - 1,
                      })
                    )
                  }
                  className="w-4 h-4 flex justify-center items-center rounded-full bg-primary text-primary-foreground"
                >
                  -
                </button>
                <input
                  type="number"
                  value={product?.quantity}
                  onChange={(e) => {
                    dispatch(
                      changeQuantity({
                        _id: product._id,
                        sku: product.sku,
                        quantity: Number(e.target.value),
                      })
                    );
                  }}
                  style={{
                    width: "30px",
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
                        _id: product._id,
                        sku: product.sku,
                        quantity: product.quantity + 1,
                      })
                    )
                  }
                  className="w-4 h-4 flex justify-center items-center rounded-full bg-primary text-primary-foreground"
                >
                  +
                </button>
              </div>

              <p className="text-[15px] text-neutral font-medium">
                {currencyFormatter(product?.price * product?.quantity)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
