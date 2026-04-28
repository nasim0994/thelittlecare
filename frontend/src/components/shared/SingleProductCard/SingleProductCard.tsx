import type { IProduct } from "@/interface/productInterface";
import { Link } from "react-router-dom";
import {
  AiOutlineEye,
  AiOutlineHeart,
  AiOutlineShoppingCart,
} from "react-icons/ai";
import { currencyFormatter } from "@/utils/currencyFormatter";

export default function SingleProductCard({ product }: { product: IProduct }) {
  const plainDescription =
    product?.description && product?.description.replace(/<[^>]+>/g, "");

  return (
    <div className="grid grid-cols-3 gap-4 rounded overflow-hidden bg-base-100 hover:shadow duration-300 group">
      <div>
        <Link
          to={`/product/${product?.slug}`}
          className="block relative h-60 overflow-hidden"
        >
          {(product?.discount ?? 0) > 0 && (
            <p className="bg-red-500 z-10 text-xs absolute top-0 left-0 text-base-100 px-2.5 py-1 rounded-br-xl">
              {product?.discount ?? 0}%
            </p>
          )}
          <img
            src={import.meta.env.VITE_BACKEND_URL + product?.thumbnail}
            alt={product?.title}
            className="w-52 h-full mx-auto object-cover group-hover:scale-105 duration-300"
          />

          <div className="absolute z-10 left-[-50px] group-hover:left-1 top-2 duration-300 flex flex-col gap-1.5">
            <button className="text-[15px] border rounded p-1 bg-gray-50">
              <AiOutlineHeart />
            </button>
            <button className="text-[15px] border rounded p-1 bg-gray-50">
              <AiOutlineEye />
            </button>
          </div>
        </Link>
      </div>
      <div className="col-span-2 p-3">
        <p className="text-neutral/80 text-sm">{product?.category?.name}</p>
        <Link to={`/product/${product?.slug}`}>
          <h2 className="text-[17px] font-medium text-neutral group-hover:text-primary duration-300">
            {product?.title}
          </h2>
        </Link>

        <div className="text-lg">
          {product?.discount ?? 0 > 0 ? (
            <p>
              <span className="font-medium">
                {currencyFormatter(
                  product?.price -
                    (product?.price * (product?.discount ?? 0)) / 100
                )}
              </span>{" "}
              <del className="text-neutral-content text-base">
                {currencyFormatter(product?.price)}
              </del>
            </p>
          ) : (
            <p className="font-medium">{currencyFormatter(product?.price)}</p>
          )}
        </div>

        <div className="mt-3 text-neutral/80 text-sm">
          {plainDescription?.length > 200
            ? plainDescription?.slice(0, 200) + "..."
            : plainDescription}
        </div>

        <div className="mt-4 flex gap-2 text-xs">
          <Link
            to="/product/1"
            className="uppercase bg-secondary/5 hover:border-secondary/80 text-neutral hover:text-secondary duration-200 border border-secondary/50 px-4 py-1 rounded"
          >
            View
          </Link>
          <Link
            to="/product/1"
            className="uppercase bg-primary/10 hover:border-primary/80 duration-200 border border-primary/50 px-4 py-1 rounded whitespace-nowrap hover:text-primary text-neutral"
          >
            <span className="hidden sm:block">Add to Cart</span>
            <span className="sm:hidden">
              <AiOutlineShoppingCart className="text-lg" />
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
