import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { IProduct } from "@/interface/productInterface";
import { addToPosCart } from "@/redux/features/cart/posCartSlice";
import { useAppDispatch } from "@/redux/hook/hooks";
import { currencyFormatter } from "@/utils/currencyFormatter";
import { getDiscountedPrice } from "@/utils/getDiscountedPrice";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FiMinusCircle, FiPlusCircle } from "react-icons/fi";

interface IColor {
  code: string;
  color: string;
}

interface VariantModalProps {
  isModalOpen: boolean;
  setIsModalOpen: (open: boolean) => void;
  product: IProduct;
  sizes: Array<string>;
  colors: IColor[];
  selectedProduct: IProduct | null;
}

export default function VariantModal({
  isModalOpen,
  setIsModalOpen,
  product,
  sizes,
  colors,
  selectedProduct,
}: VariantModalProps) {
  const discount = product?.discount || 0;
  const discountType = product?.discountType;
  const dispatch = useAppDispatch();

  const [selectedSize, setSelectedSize] = useState<null | string>(null);
  const [selectedColor, setSelectedColor] = useState<null | string>(null);
  const [selectedSku, setSelectedSku] = useState("");
  const [selectedQuantity, setSelectedQuantity] = useState(1);
  const [selectedPrice, setSelectedPrice] = useState(product?.price);
  const [selectedStock, setSelectedStock] = useState(product?.stock);
  const [isSkuAvailable, setIsSkuAvailable] = useState(false);

  useEffect(() => {
    if (colors?.length > 0) setSelectedColor(colors[0]?.color);
    if (sizes?.length > 0) setSelectedSize(sizes[0]);
  }, [sizes, colors]);

  useEffect(() => {
    let sku = "";
    let color = "";
    let size = "";

    if (selectedColor) color = selectedColor;
    if (selectedSize) size = selectedSize;

    if (color && size) {
      sku = `${color}-${size}`.toLowerCase();
    } else if (color) {
      sku = `${color}`.toLowerCase();
    } else if (size) {
      sku = `${size}`.toLowerCase();
    }

    const findVariant = selectedProduct?.variants?.find(
      (item: { sku: string }) => item.sku == sku,
    );

    if (findVariant) {
      setSelectedSku(findVariant?.sku);
      setSelectedPrice(findVariant?.price);
      setSelectedStock(findVariant?.stock);
      setIsSkuAvailable(true);
    } else {
      setSelectedPrice(Number(selectedProduct?.price));
      setIsSkuAvailable(false);
    }
  }, [selectedSize, selectedColor, selectedProduct]);

  const handelDecrease = () => {
    if (selectedQuantity > 1) {
      setSelectedQuantity(selectedQuantity - 1);
    } else {
      toast.error("Minimum quantity is 1");
    }
  };

  const handelIncrease = () => {
    if (selectedStock > selectedQuantity) {
      setSelectedQuantity(selectedQuantity + 1);
    } else {
      toast.error("Maximum quantity reached");
    }
  };

  const handelSelectSize = (size: string) => {
    if (selectedSize === size) {
      setSelectedSize(null);
    } else {
      setSelectedSize(size);
    }
  };

  const handelColorSelect = (clr: { code: string; color: string }) => {
    if (selectedColor === clr?.color) {
      setSelectedColor(null);
    } else {
      setSelectedColor(clr?.color);
    }
  };

  const handleAddToCart = (product: IProduct) => {
    const isSizes = sizes?.length > 0;
    const isColors = colors?.length > 0;

    if (isSizes && !selectedSize) return toast.error("Please select a size");
    if (isColors && !selectedColor) return toast.error("Please select a color");

    dispatch(
      addToPosCart({
        _id: product?._id,
        title: product?.title,
        thumbnail: product?.thumbnail,
        quantity: selectedQuantity,
        price: getDiscountedPrice(
          product?.price,
          product?.discount,
          product?.discountType,
        ),
        stock: product?.stock,
        size: selectedSize,
        color: selectedColor,
        sku: selectedSku,
      }),
    );

    setIsModalOpen(false);
  };

  return (
    <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
      <DialogContent className="sm:max-w-[600px] md:max-w-[700px] lg:max-w-[950px]">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <img
              src={`${import.meta.env.VITE_BACKEND_URL}/${product?.thumbnail}`}
              alt={product?.title}
              width={500}
              className="w-auto mx-auto h-44 sm:h-full sm:w-full object-cover"
            />
          </div>

          {/* right-info */}
          <div>
            <DialogTitle>
              <h2 className="text-xl sm:text-2xl font-medium">
                {product?.title}
              </h2>
            </DialogTitle>

            {/* Price */}
            <div className="mt-2 sm:mt-6">
              <div className="flex flex-wrap items-center gap-2 text-lg">
                {discount > 0 ? (
                  <>
                    <p className="text-lg">
                      {currencyFormatter(
                        getDiscountedPrice(
                          product?.price,
                          product?.discount,
                          product?.discountType,
                        ),
                      )}
                    </p>
                    <del className="text-[15px] text-neutral/80">
                      {currencyFormatter(selectedPrice)}
                    </del>
                    <p className="text-[15px] text-red-500">
                      {discountType == "flat"
                        ? currencyFormatter(discount)
                        : discount + "%"}{" "}
                      off
                    </p>
                  </>
                ) : (
                  <p>{selectedPrice}</p>
                )}
              </div>

              <small className="block text-xs text-neutral/80 opacity-60">
                Inclusive of all taxes
              </small>
            </div>

            {/* Quantity */}
            <div className="mt-2 sm:mt-4 flex items-center gap-4 border-y border-border py-3">
              <h3 className="text-neutral-content">Quantity: </h3>

              <div className="flex gap-2 text-neutral/80">
                <button
                  onClick={handelDecrease}
                  className="text-xl sm:text-2xl duration-200 hover:text-neutral"
                >
                  <FiMinusCircle />
                </button>
                <div>
                  <p className="w-10 text-center font-semibold">
                    {selectedQuantity}
                  </p>
                </div>
                <button
                  onClick={handelIncrease}
                  className="text-xl sm:text-2xl duration-200 hover:text-neutral"
                >
                  <FiPlusCircle />
                </button>
              </div>
            </div>

            {/* Sizes */}
            {sizes?.length > 0 && (
              <div className="mt-2 sm:mt-6">
                <div className="flex items-center justify-between">
                  <p className="text-lg">Select Size</p>
                </div>

                <div className="mt-2 flex flex-wrap items-start gap-2">
                  {sizes?.map((size: string, i: number) => (
                    <button
                      key={i}
                      onClick={() => handelSelectSize(size)}
                      className={`${
                        size === selectedSize && "bg-primary text-base-100"
                      } rounded-xl border border-border px-4 py-1.5 duration-300 ${
                        size !== selectedSize &&
                        "hover:bg-gray-100 hover:text-primary"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Colors */}
            {colors?.length > 0 && (
              <div className="mt-2 sm:mt-4">
                <div className="flex items-center justify-between">
                  <p className="text-lg">Select Color</p>
                </div>

                <div className="mt-2 flex flex-wrap items-start gap-2">
                  {colors?.map((color, i) => (
                    <TooltipProvider key={i}>
                      <Tooltip delayDuration={0}>
                        <TooltipTrigger asChild>
                          <div className="relative h-10 w-10 cursor-pointer">
                            <button
                              onClick={() => handelColorSelect(color)}
                              style={{
                                background: color?.code,
                              }}
                              className="h-full w-full rounded-xl border border-primary"
                            ></button>

                            {selectedColor === color?.color && (
                              <p className="absolute bottom-0 w-full bg-gray-100/80 text-center text-xs">
                                {color?.color}
                              </p>
                            )}
                          </div>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>{color?.color}</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  ))}
                </div>
              </div>
            )}

            {/* Buttons */}
            <div className="mt-2 sm:mt-6 flex flex-col gap-3 uppercase">
              <button
                disabled={!isSkuAvailable}
                onClick={() => handleAddToCart(product)}
                className={`rounded border py-2 duration-300 flex justify-center ${
                  isSkuAvailable
                    ? "border-primary hover:bg-primary text-primary hover:text-primary-foreground"
                    : "text-red-500 border-red-500 hover:bg-red-500 hover:text-base-100"
                }`}
              >
                {isSkuAvailable ? "Add to Cart" : "This item is not available"}
              </button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
