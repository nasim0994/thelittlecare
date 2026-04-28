import { useState } from "react";
import type { IProduct } from "@/interface/productInterface";
import { addToPosCart } from "@/redux/features/cart/posCartSlice";
import VariantModal from "./VariantModal";
import { useAppDispatch } from "@/redux/hook/hooks";
import { currencyFormatter } from "@/utils/currencyFormatter";
import { getDiscountedPrice } from "@/utils/getDiscountedPrice";

export default function PosProductCard({ product }: { product: IProduct }) {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedProduct, setSelectedProduct] = useState(product);

  const dispatch = useAppDispatch();


  const discountedPrice = getDiscountedPrice(
    product?.price,
    product?.discount,
    product?.discountType
  );

  const colors = [
    ...new Map(
      product?.variants
        ?.filter(
          (v) =>
            typeof v.color === "string" &&
            v.color.trim() !== "" &&
            typeof v.colorCode === "string" &&
            v.colorCode.trim() !== ""
        )
        .map((v) => [
          v.color as string,
          { color: v.color as string, code: v.colorCode as string },
        ])
    ).values(),
  ];

  const sizes = [
    ...new Map(
      product?.variants
        ?.filter((v) => v.size && v.size.trim() !== "")
        .map((v) => [v.size, v.size])
    ).values(),
  ];

  const handleAddToCartBtn = (product: IProduct) => {
    const isVariants = (product?.variants?.length ?? 0) > 0;

    if (!isVariants) {
      dispatch(
        addToPosCart({
          _id: product?._id,
          title: product?.title,
          thumbnail: product?.thumbnail,
          quantity: 1,
          price: discountedPrice,
          discount: product?.discount,
          discountType: product?.discountType,
          stock: product?.stock,
        })
      );
    } else {
      setIsModalOpen(true);
      setSelectedProduct(product);
    }
  };

  return (
    <>
      <button
        key={product?._id}
        onClick={() => handleAddToCartBtn(product)}
        className="hover:bg-gray-100 shadow p-2 rounded flex flex-col gap-2 justify-between duration-300"
      >
        <div>
          <div className="relative">
            <img
              src={import.meta.env.VITE_BACKEND_URL + product?.thumbnail}
              alt={product?.title}
              className="w-full h-36 object-contain"
            />

            {
              product?.discount && product?.discount > 0 && (
                <p className="absolute top-2 left-2 bg-red-500 text-white text-xs font-semibold px-1 rounded">
                  {product?.discountType == "percentage"
                    ? `${product?.discount}%`
                    : currencyFormatter(product?.discount || 0)}
                </p>
              )}
          </div>


          <h2 className="text-neutral text-sm mt-1 text-center">
            {product?.title}
          </h2>
          <div className="mt-1 text-[13px] text-neutral text-center">
            {product?.discount ?? 0 > 0 ? (
              <p>
                <span className="font-medium">
                  {currencyFormatter(discountedPrice)}
                </span>{" "}
                <del className="text-red-400">
                  {currencyFormatter(product?.price)}
                </del>
              </p>
            ) : (
              <p className="font-medium">{currencyFormatter(product?.price)}</p>
            )}
          </div>
        </div>

        <div className="flex justify-between flex-wrap gap-2 items-center">
          {sizes?.length > 0 && (
            <div className="mt-1 w-max flex flex-wrap items-center bg-gray-100 rounded">
              {sizes?.map((size) => (
                <p
                  key={size}
                  className="py-1 px-2 text-[10px] text-neutral border-r border-border last:border-r-0"
                >
                  {size}
                </p>
              ))}
            </div>
          )}

          {colors?.length > 0 && (
            <div className="flex items-center justify-end">
              {colors?.map((color, index) => (
                <p
                  key={index}
                  className={`w-5 h-5 rounded-full border border-border ${colors?.length > 1 && index !== 0 ? "-ml-2.5" : ""
                    }`}
                  style={{
                    backgroundColor: color?.code,
                  }}
                ></p>
              ))}
            </div>
          )}
        </div>
      </button >

      <VariantModal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        product={selectedProduct}
        sizes={sizes.filter((size): size is string => typeof size === "string")}
        colors={colors}
        selectedProduct={selectedProduct}
      />
    </>
  );
}
