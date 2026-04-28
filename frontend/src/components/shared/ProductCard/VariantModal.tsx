import type { IProduct } from "@/interface/productInterface";
import { addToCart, buyNow } from "@/redux/features/cart/cartSlice";
import { useAppDispatch } from "@/redux/hook/hooks";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
  AiOutlineMinus,
  AiOutlinePlus,
  AiOutlineWhatsApp,
} from "react-icons/ai";
import IHeart from "../icons/IHeart";
import { currencyFormatter } from "@/utils/currencyFormatter";
import { Link, useNavigate } from "react-router-dom";
import { FaFacebookMessenger } from "react-icons/fa";

export default function VariantModal({
  product,
}: {
  product: IProduct | null;
}) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null | undefined>(
    null
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [selectedPrice, setSelectedPrice] = useState<number>(0);
  const [selectedStock, setSelectedStock] = useState<number>(0);
  const [selectedSku, setSelectedSku] = useState<string | null>(null);

  const colors = useMemo(
    () => [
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
    ],
    [product?.variants]
  );

  const sizes = useMemo(
    () => [
      ...new Map(
        product?.variants
          ?.filter((v) => v.size && v.size.trim() !== "")
          .map((v) => [v.size, v.size])
      ).values(),
    ],
    [product?.variants]
  );

  useEffect(() => {
    if (product) {
      setSelectedPrice(product?.price);
      setSelectedStock(product?.stock);
    }
  }, [product]);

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
      setSelectedPrice(product?.price as number);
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
              item_id: product?._id,
              item_name: product?.title,
              price: selectedPrice,
              discount: product?.discount,
              brand: product?.brand,
              category: product?.category?.name,
              variant: selectedSku,
              quantity: quantity || 0,
              sku: selectedSku,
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
              item_id: product?._id,
              item_name: product?.title,
              price: selectedPrice,
              discount: product?.discount,
              brand: product?.brand,
              category: product?.category?.name,
              variant: selectedSku,
              quantity: quantity || 0,
              sku: selectedSku,
            },
          ],
        },
      },
    });

    dispatch(buyNow(cartItem));
    navigate("/checkout");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div>
        <img
          src={import.meta.env.VITE_BACKEND_URL + product?.thumbnail}
          alt={product?.title}
          className="w-full h-[80vh] rounded object-cover"
          width={400}
          height={400}
          loading="lazy"
        />
      </div>

      <div>
        <p className="bg-primary/5 text-primary px-2 py-1 rounded text-sm inline">
          {product?.category?.name}
        </p>

        <h2 className="text-2xl text-neutral font-medium mt-2">
          {product?.title}
        </h2>

        <div className="mt-3 flex flex-wrap gap-4 items-center">
          <div className="border-r pr-3">
            {product?.discount ?? 0 > 0 ? (
              <p className="flex items-center gap-1">
                <del className="text-neutral-content">
                  {currencyFormatter(selectedPrice)}
                </del>
                <span className="font-medium text-2xl">
                  {currencyFormatter(
                    selectedPrice -
                      (selectedPrice * (product?.discount ?? 0)) / 100
                  )}
                </span>
                <span className="text-green-600 bg-green-100 text-xs rounded-full px-2 py-1">
                  {product?.discount}% OFF
                </span>
              </p>
            ) : (
              <p className="font-medium text-2xl">
                {currencyFormatter(selectedPrice)}
              </p>
            )}
          </div>

          <p className="text-[15px]">
            <span className="font-medium">Availability:</span>{" "}
            <span
              className={selectedStock > 0 ? "text-neutral" : "text-red-600"}
            >
              {selectedStock > 0 ? "In Stock" : "Out of Stock"}
            </span>
          </p>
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

          <button>
            <IHeart />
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
            className="bg-primary text-base-100 hover:bg-primary/90 duration-300 flex justify-center items-center rounded"
          >
            Add to Cart
          </button>
          <button
            onClick={handleBuyNow}
            className="border rounded-md py-2 px-4 flex justify-center hover:bg-primary hover:text-base-100 duration-300"
          >
            Buy Now
          </button>
        </div>

        {/* contact */}
        <div className="mt-6 border rounded-xl p-3">
          <h2 className="font-medium text-lg text-center">Contact Us</h2>
          <div className="mt-4 flex flex-col gap-2">
            <Link
              to=""
              className="flex items-center gap-2 justify-center bg-[#25D366] text-white py-2 rounded hover:bg-[#25D366]/90 duration-300"
            >
              <AiOutlineWhatsApp /> WhatsApp
            </Link>

            <Link
              to=""
              className="flex items-center gap-2 justify-center bg-[#0084FF] text-white py-2 rounded hover:bg-[#0084FF]/90 duration-300"
            >
              <FaFacebookMessenger /> Messenger
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
