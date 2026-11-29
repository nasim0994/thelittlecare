import { BsTruck } from "react-icons/bs";
import { FaFacebookMessenger } from "react-icons/fa";
import { AiOutlineWhatsApp } from "react-icons/ai";
import { AiOutlinePlus } from "react-icons/ai";
import { AiOutlineMinus } from "react-icons/ai";
import type { IProduct } from "@/interface/productInterface";
import {
  useGetAllProductQuery,
  useGetProductBySlugQuery,
} from "@/redux/features/product/productApi";
import { currencyFormatter } from "@/utils/currencyFormatter";
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import IHeart from "@/components/shared/icons/IHeart";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import parser from "html-react-parser";
import ProductCard from "@/components/shared/ProductCard/ProductCard";
import toast from "react-hot-toast";
import { useAppDispatch, useAppSelector } from "@/redux/hook/hooks";
import { addToCart, buyNow } from "@/redux/features/cart/cartSlice";
import { useGetAllShippingConfigQuery } from "@/redux/features/shippingConfig/shippingConfigApi";
import type { IShippingConfig } from "@/interface/shippingConfigInterface";
import usePageView from "@/hooks/usePageView";
import ProductDetailsSkeleton from "@/components/shared/Skeleton/ProductDetailsSkeleton";
import { useGetContactQuery } from "@/redux/features/contact/contactApi";
import { getDiscountedPrice } from "@/utils/getDiscountedPrice";
import { toggleWishlist } from "@/redux/features/wishlist/wishlistSlice";

export default function ProductDetails() {
  usePageView("Product Details");
  const { slug } = useParams<{ slug: string }>();
  const { wishlists } = useAppSelector((state) => state.wishlist);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [showImage, setShowImage] = useState("");
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null | undefined>(
    null,
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [selectedPrice, setSelectedPrice] = useState<number>(0);
  const [selectedStock, setSelectedStock] = useState<number>(0);
  const [selectedSku, setSelectedSku] = useState<string | null>(null);
  const [tab, setTab] = useState<"description" | "review">("description");

  const { data, isLoading } = useGetProductBySlugQuery(slug);
  const product: IProduct = data?.data;

  const isInWishlist = wishlists?.find((item) => item?._id === product?._id);

  const { data: shippingConfig } = useGetAllShippingConfigQuery({});
  const shipping = shippingConfig?.data;

  const { data: contactData } = useGetContactQuery({});
  const contact = contactData?.data;

  const { data: relatedProduct } = useGetAllProductQuery({
    category: product?.category?._id,
    isActive: true,
    limit: 10,
  });

  const products: IProduct[] = relatedProduct?.data || [];

  const colors = useMemo(
    () => [
      ...new Map(
        product?.variants
          ?.filter(
            (v) =>
              typeof v.color === "string" &&
              v.color.trim() !== "" &&
              typeof v.colorCode === "string" &&
              v.colorCode.trim() !== "",
          )
          .map((v) => [
            v.color as string,
            { color: v.color as string, code: v.colorCode as string },
          ]),
      ).values(),
    ],
    [product?.variants],
  );

  const sizes = useMemo(
    () => [
      ...new Map(
        product?.variants
          ?.filter((v) => v.size && v.size.trim() !== "")
          .map((v) => [v.size, v.size]),
      ).values(),
    ],
    [product?.variants],
  );

  useEffect(() => {
    window.scrollTo(0, 0);
    if (product) {
      setShowImage(product?.thumbnail);
      setSelectedPrice(product?.price);
      setSelectedStock(product?.stock);
    }
  }, [product]);

  const finalPrice = useMemo(() => {
    return getDiscountedPrice(
      selectedPrice,
      product?.discount,
      product?.discountType,
    );
  }, [selectedPrice, product]);

  // meta and gtm
  useEffect(() => {
    const setMeta = (name: string, content: string) => {
      if (!content) return;
      let tag = document.querySelector(`meta[name="${name}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("name", name);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };

    const description = product?.description
      ? product.description.replace(/<[^>]*>/g, "").slice(0, 160)
      : "";

    setMeta("description", description);
    setMeta("url", window.location.href);
    setMeta("title", product?.title);
    setMeta("image", import.meta.env.VITE_BACKEND_URL + product?.thumbnail);

    // og tags
    setMeta("og:title", product?.title);
    setMeta("og:description", description);
    setMeta("og:url", window.location.href);
    setMeta("og:image", import.meta.env.VITE_BACKEND_URL + product?.thumbnail);

    // Push product view event to the Data Layer
    if (product) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "view_item",
        ecommerce: {
          currency: "BDT",
          value: finalPrice,
          items: [
            {
              item_id: product?._id,
              item_name: product?.title,
              quantity: 1,
              price: finalPrice,
              discount: product?.discount,
              item_brand: product?.brand,
              item_category: product?.category?.name,
              item_category2: product?.subCategory?.name,
              item_category3: product?.subSubCategory?.name,
            },
          ],
        },
      });
    }
  }, [product, finalPrice]);

  useEffect(() => {
    if (colors.length > 0 && !selectedColor) {
      setSelectedColor(colors[0].color);
    }
    if (sizes.length > 0 && !selectedSize) {
      setSelectedSize(sizes[0]);
    }
  }, [colors, sizes, selectedColor, selectedSize]);

  useEffect(() => {
    let sku = "";
    let color = "";
    let size = "";

    if (selectedColor) color = selectedColor;
    if (selectedSize) size = selectedSize;

    if (color && size) {
      sku = `${color.replace(/\s+/g, "")}-${size}`.toLowerCase();
    } else if (color) {
      sku = `${color.replace(/\s+/g, "")}`.toLowerCase();
    } else if (size) {
      sku = `${size}`.toLowerCase();
    }

    const findVariant = product?.variants?.find((item) => item.sku == sku);

    if (findVariant) {
      setSelectedSku(findVariant?.sku);
      setSelectedPrice(findVariant?.price);
      setSelectedStock(findVariant?.stock);
    } else {
      setSelectedPrice(product?.price);
    }
  }, [selectedSize, selectedColor, product]);

  const handleAddToCart = () => {
    const isSizes = sizes?.length > 0;
    const isColors = colors?.length > 0;

    if (isSizes && !selectedSize) return toast.error("Please select a size");
    if (isColors && !selectedColor) return toast.error("Please select a color");
    if (selectedStock < 1) return toast.error("This product is out of stock");
    if (quantity > selectedStock)
      return toast.error(`Only ${selectedStock} items in stock`);

    const cartItem = {
      _id: product?._id,
      title: product?.title,
      thumbnail: product?.thumbnail,
      quantity,
      price: selectedPrice,
      discount: product?.discount,
      discountType: product?.discountType,
      stock: selectedStock,
      size: selectedSize,
      color: selectedColor,
      sku: selectedSku,
    };

    dispatch(addToCart(cartItem));

    // add to cart gtm
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "add_to_cart",
      ecommerce: {
        currencyCode: "BDT",
        add: {
          items: [
            {
              item_id: product._id,
              item_name: product.title,
              item_price: selectedPrice,
              discount: product?.discount,
              discountType: product?.discountType,
              price: finalPrice,
              brand: product?.brand,
              category: product?.category?.name,
              variant: selectedSku,
              quantity: quantity || 0,
            },
          ],
        },
      },
    });
  };

  const handleBuyNow = () => {
    const isSizes = sizes?.length > 0;
    const isColors = colors?.length > 0;

    if (isSizes && !selectedSize) return toast.error("Please select a size");
    if (isColors && !selectedColor) return toast.error("Please select a color");
    if (selectedStock < 1) return toast.error("This product is out of stock");
    if (quantity > selectedStock)
      return toast.error(`Only ${selectedStock} items in stock`);

    const cartItem = {
      _id: product?._id,
      title: product?.title,
      thumbnail: product?.thumbnail,
      quantity,
      price: selectedPrice,
      discount: product?.discount,
      discountType: product?.discountType,
      stock: selectedStock,
      size: selectedSize,
      color: selectedColor,
      sku: selectedSku,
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
              item_id: product._id,
              item_name: product.title,
              item_price: selectedPrice,
              discount: product?.discount,
              discountType: product?.discountType,
              price: finalPrice,
              brand: product?.brand,
              category: product?.category?.name,
              variant: selectedSku,
              quantity: quantity || 0,
            },
          ],
        },
      },
    });

    dispatch(buyNow(cartItem));
    navigate("/checkout");
  };

  if (isLoading) return <ProductDetailsSkeleton />;

  return (
    <section className="py-5">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <img
              src={import.meta.env.VITE_BACKEND_URL + showImage}
              alt={product?.title}
              className="w-full rounded"
              width={400}
              height={400}
              loading="lazy"
            />

            <div className="mt-2">
              <Swiper
                modules={[Autoplay]}
                loop={true}
                autoplay={{
                  delay: 5000,
                  disableOnInteraction: false,
                }}
                breakpoints={{
                  1: {
                    slidesPerView: 2.5,
                    spaceBetween: 8,
                  },
                  500: {
                    slidesPerView: 3,
                    spaceBetween: 8,
                  },
                  640: {
                    slidesPerView: 4,
                    spaceBetween: 8,
                  },
                }}
              >
                {product?.galleries?.map((img) => (
                  <SwiperSlide key={img}>
                    <img
                      src={import.meta.env.VITE_BACKEND_URL + img}
                      alt="gallery"
                      className="w-full aspect-square cursor-pointer rounded object-cover"
                      onClick={() => setShowImage(img)}
                    />
                  </SwiperSlide>
                ))}
                <SwiperSlide>
                  <img
                    src={import.meta.env.VITE_BACKEND_URL + product?.thumbnail}
                    alt="gallery"
                    className="w-full aspect-square cursor-pointer rounded object-cover"
                    onClick={() => setShowImage(product?.thumbnail)}
                  />
                </SwiperSlide>
              </Swiper>
            </div>
          </div>

          <div>
            <p className="bg-primary/5 text-primary px-2 py-1 rounded text-sm inline">
              {product?.category?.name}
            </p>

            <h2 className="text-2xl text-neutral font-medium mt-2">
              {product?.title}
            </h2>

            <div className="mt-3 flex flex-wrap gap-4 items-center">
              <div>
                {product?.discount && product?.discount > 0 ? (
                  <p className="flex items-center gap-2">
                    <del className="text-neutral-content">
                      {currencyFormatter(selectedPrice)}
                    </del>

                    <span className="font-medium text-2xl">
                      {currencyFormatter(finalPrice)}
                    </span>

                    <span className="text-green-600 bg-green-100 text-xs rounded-full px-2 py-1">
                      {product?.discountType === "percentage"
                        ? `${product?.discount}% OFF`
                        : `৳${product?.discount} OFF`}
                    </span>
                  </p>
                ) : (
                  <p className="font-medium text-2xl">
                    {currencyFormatter(selectedPrice)}
                  </p>
                )}
              </div>
            </div>

            {/* quantity */}
            <div className="mt-3 border-b pb-3 flex justify-between items-center">
              <div className="mt-2 flex items-center gap-2 border rounded p-2 w-max">
                <button
                  onClick={() => setQuantity((prev) => Math.max(prev - 1, 1))}
                  className="text-neutral"
                >
                  <AiOutlineMinus />
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  style={{
                    width: "50px",
                    padding: "3px 6px",
                    border: "none",
                    backgroundColor: "transparent",
                    textAlign: "center",
                    MozAppearance: "textfield",
                  }}
                  className="hide_number_input_arrow"
                />
                <button
                  onClick={() => setQuantity((prev) => prev + 1)}
                  className="text-neutral"
                >
                  <AiOutlinePlus />
                </button>
              </div>

              <button
                onClick={() => {
                  dispatch(toggleWishlist({ _id: product?._id }));
                }}
              >
                <IHeart color={isInWishlist ? "#e8c879" : "#000"} />
              </button>
            </div>

            {/* colors */}
            {colors?.length > 0 && (
              <div className="mt-4 border rounded-xl p-3">
                <p className="text-neutral/90 text-sm">Color:</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {colors?.map((color) => (
                    <button
                      key={color?.code}
                      onClick={() => setSelectedColor(color.color)}
                      className={`border rounded-full py-[5px] px-2.5 flex items-center gap-2 text-sm transition-all ${
                        selectedColor === color.color
                          ? "border-primary text-primary"
                          : "border-gray-300 text-neutral"
                      }`}
                    >
                      <span
                        className="block w-4 h-4 rounded-full shadow"
                        style={{ backgroundColor: color?.code }}
                      ></span>
                      <span>{color?.color}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* sizes */}
            {sizes?.length > 0 && (
              <div className="mt-4 border rounded-xl p-3">
                <p className="text-neutral/90 text-sm">Size:</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {sizes?.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`border rounded-full py-[5px] px-2.5 flex items-center gap-2 text-sm transition-all ${
                        selectedSize == size
                          ? "border-primary text-primary"
                          : "border-gray-300 text-neutral"
                      }`}
                    >
                      <span>{size}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* button */}
            <div className="mt-4 grid grid-cols-2 gap-4">
              <button
                onClick={() => handleAddToCart()}
                className="bg-primary text-base-100 flex justify-center items-center rounded py-2 px-4
               hover:bg-primary/90 hover:scale-105 hover:shadow-lg
               transition duration-300 ease-in-out"
              >
                Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                className="bg-orange-600 text-base-100 border rounded-md py-2 px-4 flex justify-center
               hover:bg-orange-500 hover:scale-105 hover:shadow-md
               transition duration-300 ease-in-out"
              >
                Buy Now
              </button>
            </div>

            {/* contact */}
            <div className="mt-6 border rounded-xl p-3">
              <h2 className="font-medium text-lg text-center">Contact Us</h2>
              <div className="mt-4 flex flex-col gap-2">
                <Link
                  to={contact?.whatsappLink || ""}
                  className="flex items-center gap-2 justify-center bg-[#25D366] text-white py-2 rounded hover:bg-[#25D366]/90 duration-300"
                >
                  <AiOutlineWhatsApp /> WhatsApp
                </Link>

                <Link
                  to={contact?.messengerLink || ""}
                  className="flex items-center gap-2 justify-center bg-[#0084FF] text-white py-2 rounded hover:bg-[#0084FF]/90 duration-300"
                >
                  <FaFacebookMessenger /> Messenger
                </Link>
              </div>
            </div>

            {/* shipping info */}
            <div className="mt-4 border rounded-xl p-3">
              <div className="flex items-center gap-4 text-neutral">
                <i>
                  <BsTruck className="text-2xl" />
                </i>
                <div className="text-[15px]">
                  {shipping?.map((ship: IShippingConfig) => (
                    <p key={ship?._id}>
                      {ship?.area} within {ship?.time}:{" "}
                      {currencyFormatter(ship?.charge)}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-base-100 p-4 rounded">
          <div className="flex items-center gap-4 text-[15px] border-b pb-2">
            <button
              onClick={() => setTab("description")}
              className={`py-2 px-4 rounded ${
                tab === "description"
                  ? "bg-primary text-base-100"
                  : "text-neutral"
              }`}
            >
              Description
            </button>
            <button
              onClick={() => setTab("review")}
              className={`py-2 px-4 rounded ${
                tab === "review" ? "bg-primary text-base-100" : "text-neutral"
              }`}
            >
              Review
            </button>
          </div>

          <div className="mt-4">
            {tab === "description" && (
              <div>{product?.description && parser(product.description)}</div>
            )}
          </div>
        </div>

        {products?.filter((p) => p?._id !== product?._id).length > 0 && (
          <div className="mt-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl sm:text-2xl font-medium text-neutral">
                Related <span className="text-primary">Products</span>
              </h3>

              <Link
                to={`/products?category=${product?.category?.slug}`}
                className="text-xs px-3 py-1 rounded border border-primary/50 text-neutral bg-primary/5 hover:bg-primary/10 duration-200 hover:text-primary"
              >
                SEE ALL
              </Link>
            </div>

            <div className="mt-4">
              <Swiper
                navigation={true}
                modules={[Autoplay, Navigation]}
                loop={true}
                autoplay={{
                  delay: 5000,
                  disableOnInteraction: false,
                }}
                breakpoints={{
                  1: {
                    slidesPerView: 2,
                    spaceBetween: 10,
                  },
                  640: {
                    slidesPerView: 3,
                    spaceBetween: 10,
                  },
                  780: {
                    slidesPerView: 4,
                    spaceBetween: 10,
                  },
                  1024: {
                    slidesPerView: 5,
                    spaceBetween: 10,
                  },
                }}
              >
                {products
                  ?.filter((p) => p._id !== product?._id)
                  .map((product: IProduct) => (
                    <SwiperSlide key={product?._id}>
                      <ProductCard product={product} />
                    </SwiperSlide>
                  ))}
              </Swiper>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
