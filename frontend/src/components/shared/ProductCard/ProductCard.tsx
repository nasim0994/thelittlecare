import type { IProduct } from "@/interface/productInterface";
import { Link, useNavigate } from "react-router-dom";
import { currencyFormatter } from "@/utils/currencyFormatter";
import { AiOutlineEye, AiOutlineHeart } from "react-icons/ai";
import { useAppDispatch, useAppSelector } from "@/redux/hook/hooks";
import { addToCart } from "@/redux/features/cart/cartSlice";
import { useState } from "react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import VariantModal from "./VariantModal";
import { toggleWishlist } from "@/redux/features/wishlist/wishlistSlice";
import { getDiscountedPrice } from "@/utils/getDiscountedPrice";

export default function ProductCard({ product }: { product: IProduct }) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { wishlists } = useAppSelector((state) => state.wishlist);
  const [selectedProduct, setSelectedProduct] = useState<IProduct | null>(null);

  const isInWishlist = wishlists?.find((item) => item?._id === product?._id);

  const discountedPrice = getDiscountedPrice(
    product?.price,
    product?.discount,
    product?.discountType,
  );

  const discount = Number(product?.discount ?? 0);
  const hasDiscount = discount > 0;

  // const handleAddToCart = (product: IProduct) => {
  //   const cartItem = {
  //     _id: product?._id,
  //     title: product?.title,
  //     thumbnail: product?.thumbnail,
  //     quantity: 1,
  //     price: product?.price,
  //     discount: product?.discount,
  //     stock: product?.stock,
  //     size: null,
  //     color: null,
  //     sku: null,
  //   };

  //   dispatch(addToCart(cartItem));

  //   // add to cart gtm
  //   window.dataLayer = window.dataLayer || [];
  //   window.dataLayer.push({
  //     event: "add_to_cart",
  //     ecommerce: {
  //       currencyCode: "BDT",
  //       add: {
  //         items: [
  //           {
  //             item_id: product?._id,
  //             item_name: product?.title,
  //             price: product?.price,
  //             discount: product?.discount,
  //             brand: product?.brand,
  //             category: product?.category?.name,
  //             quantity: 1,
  //           },
  //         ],
  //       },
  //     },
  //   });
  // };

  const handleBuyNow = (product: IProduct) => {
    const cartItem = {
      _id: product?._id,
      title: product?.title,
      thumbnail: product?.thumbnail,
      quantity: 1,
      price: product?.price,
      discount: product?.discount,
      discountType: product?.discountType,
      stock: product?.stock,
      size: null,
      color: null,
      sku: null,
    };

    // add to cart gtm
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "add_to_cart",
      ecommerce: {
        currencyCode: "BDT",
        add: {
          items: [
            {
              item_id: product?._id,
              item_name: product?.title,
              price: product?.price,
              discount: product?.discount,
              brand: product?.brand,
              category: product?.category?.name,
              quantity: 1,
            },
          ],
        },
      },
    });

    dispatch(addToCart(cartItem));
    navigate("/checkout");
  };

  return (
    <div className="rounded overflow-hidden bg-base-100 border hover:shadow duration-300 group">
      <div className="block relative aspect-square overflow-hidden">
        <Link to={`/product/${product?.slug}`}>
          {hasDiscount && (
            <p className="bg-red-500 z-10 text-xs absolute top-0 left-0 text-base-100 px-2.5 py-1 rounded-br-xl">
              {product.discountType === "percentage"
                ? `${product?.discount}%`
                : currencyFormatter(product?.discount || 0)}
            </p>
          )}
          <img
            src={import.meta.env.VITE_BACKEND_URL + product?.thumbnail}
            alt={product?.title}
            className="w-full h-full mx-auto object-cover group-hover:scale-105 duration-300"
            loading="lazy"
          />
        </Link>

        <div className="absolute z-20 right-[-50px] group-hover:right-[2px] bottom-2 duration-300 flex flex-col gap-1.5 text-neutral">
          <button
            onClick={() => {
              dispatch(toggleWishlist({ _id: product?._id }));
            }}
            className={`text-lg border rounded p-1 ${
              isInWishlist ? "bg-primary text-base-100" : "bg-gray-50"
            }`}
          >
            <AiOutlineHeart />
          </button>

          <Dialog>
            <DialogTrigger asChild>
              <button
                onClick={() => setSelectedProduct(product)}
                className="text-lg border rounded p-1 bg-gray-50"
              >
                <AiOutlineEye />
              </button>
            </DialogTrigger>
            <DialogContent className="container">
              <VariantModal product={selectedProduct} />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="flex flex-col justify-between items-center text-center p-3">
        <Link to={`/product/${product?.slug}`}>
          <h2 className="text-[15px] text-neutral sm:h-16 group-hover:text-primary duration-300">
            {product?.title?.length > 60
              ? product?.title.slice(0, 60) + "..."
              : product?.title}
          </h2>
        </Link>

        <div className="w-full">
          <div>
            {hasDiscount ? (
              <p>
                <span className="font-medium">
                  {currencyFormatter(discountedPrice)}
                </span>{" "}
                <del className="text-neutral-content text-[15px]">
                  {currencyFormatter(product?.price)}
                </del>
              </p>
            ) : (
              <p className="font-medium">{currencyFormatter(product?.price)}</p>
            )}
          </div>
          <div className="mt-1 w-full text-[13px]">
            {!product?.variants || product?.variants?.length > 0 ? (
              <Dialog>
                <DialogTrigger asChild>
                  <button
                    onClick={() => setSelectedProduct(product)}
                    className="flex justify-center w-full uppercase bg-primary hover:border-primary/80 duration-200 border border-primary/50 px-4 py-1 rounded whitespace-nowrap text-primary-foreground"
                  >
                    Buy Now
                  </button>
                </DialogTrigger>
                <DialogContent className="container max-h-[95vh] overflow-y-auto">
                  <VariantModal product={selectedProduct} />
                </DialogContent>
              </Dialog>
            ) : (
              <button
                onClick={() => handleBuyNow(product)}
                className="flex justify-center w-full uppercase bg-primary hover:border-primary/80 duration-200 border border-primary/50 px-4 py-1 rounded whitespace-nowrap text-primary-foreground"
              >
                Buy Now
              </button>
            )}
            {/* {!product?.variants || product?.variants?.length > 0 ? (
                <Dialog>
                  <DialogTrigger asChild>
                    <button
                      onClick={() => setSelectedProduct(product)}
                      className="uppercase bg-primary/10 hover:border-primary/80 duration-200 border border-primary/50 px-4 py-1 rounded whitespace-nowrap hover:text-primary text-neutral"
                    >
                      <span className="hidden sm:block">Add to Cart</span>
                      <span className="sm:hidden">
                        <AiOutlineShoppingCart className="text-lg" />
                      </span>
                    </button>
                  </DialogTrigger>
                  <DialogContent className="container">
                    <VariantModal product={selectedProduct} />
                  </DialogContent>
                </Dialog>
              ) : (
                <button
                  onClick={() => handleAddToCart(product)}
                  className="uppercase bg-primary/10 hover:border-primary/80 duration-200 border border-primary/50 px-4 py-1 rounded whitespace-nowrap hover:text-primary text-neutral"
                >
                  <span className="hidden sm:block">Add to Cart</span>
                  <span className="sm:hidden">
                    <AiOutlineShoppingCart className="text-lg" />
                  </span>
                </button>
              )} */}
          </div>
        </div>
      </div>
    </div>
  );
}
