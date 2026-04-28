import { useForm, type FieldValues, type SubmitHandler } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import type { IProduct } from "@/interface/productInterface";
import { useGetAllProductQuery } from "@/redux/features/product/productApi";
import { Input } from "@/components/ui/input";
import toast from "react-hot-toast";
import type { ISelectedPurchaseProduct } from "@/pages/admin/Purchase/AddPurchase";
import { Check, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { MdArrowDropDown } from "react-icons/md";

export default function SelectPurchaseProduct({
  selectedProducts,
  setSelectedProducts,
}: {
  selectedProducts: ISelectedPurchaseProduct[];
  setSelectedProducts: (products: ISelectedPurchaseProduct[]) => void;
}) {
  const productForm = useForm();
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [purchasePrice, setPurchasePrice] = useState("");
  const [quantity, setQuantity] = useState("");

  const [open, setOpen] = useState(false);
  const [searchProduct, setSearchProduct] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<IProduct | null>(null);

  const { data: product, isFetching } = useGetAllProductQuery({
    search: searchProduct,
    isActive: true,
    limit: 10,
  });
  const products = product?.data || [];

  const uniqueColors = [
    ...new Map(
      selectedProduct?.variants
        ?.filter((v) => v.color && v.color.trim() !== "")
        .map((v) => [v.color, { color: v.color, colorCode: v.colorCode }])
    ).values(),
  ];

  const uniqueSizes = [
    ...new Map(
      selectedProduct?.variants
        ?.filter((v) => v.size && v.size.trim() !== "")
        .map((v) => [v.size, v.size])
    ).values(),
  ];

  const handleAddProduct: SubmitHandler<FieldValues> = async () => {
    if (!selectedProduct) return toast.error("Please select a product");

    let sku = "";
    if (selectedColor && selectedSize) {
      sku = `${selectedColor.toLowerCase()}-${selectedSize.toLowerCase()}`;
    } else if (selectedColor && !selectedSize) {
      sku = selectedColor.toLowerCase();
    } else if (selectedSize && !selectedColor) {
      sku = selectedSize.toLowerCase();
    }

    const newProduct: ISelectedPurchaseProduct = {
      product: selectedProduct?._id as string,
      productTitle: selectedProduct?.title as string,
      purchasePrice: Number(purchasePrice),
      quantity: Number(quantity),
      sku,
    };

    const isExitingProduct = selectedProducts.find(
      (item) =>
        item?.product == newProduct?.product && item?.sku === newProduct?.sku
    );

    if (isExitingProduct) return toast.error("Product already added");

    setSelectedProducts([...selectedProducts, newProduct]);
    productForm.reset();
    setSelectedProduct(null);
    setSelectedColor("");
    setSelectedSize("");
    setPurchasePrice("");
    setQuantity("");
    toast.success("Product added successfully");
  };

  return (
    <section className="border bg-base-100 rounded p-3 mt-2">
      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor="product">Product</label>
          <div className="overflow-hidden">
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  role="combobox"
                  aria-expanded={open}
                  className="w-full justify-between"
                >
                  {selectedProduct?._id
                    ? products?.find(
                        (product: IProduct) =>
                          product?._id == selectedProduct?._id
                      )?.title
                    : "Select Product..."}
                  <MdArrowDropDown className="opacity-70" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-full p-0">
                <div className="border-b relative">
                  <Search
                    className="text-neutral-content absolute top-1.5 left-2"
                    width={15}
                  />

                  <input
                    type="text"
                    className="border-none placeholder:text-sm"
                    placeholder="Search Product..."
                    onChange={(e) => setSearchProduct(e.target.value)}
                    value={searchProduct}
                    style={{
                      paddingLeft: "27px",
                    }}
                  />
                </div>

                <div className="p-1">
                  <ul>
                    {isFetching ? (
                      <p className="text-neutral-content text-sm p-2">
                        Searching...
                      </p>
                    ) : (
                      products?.map((product: IProduct) => (
                        <li key={product?._id}>
                          <button
                            onClick={() => {
                              setSelectedProduct(product);
                              setOpen(false);
                              setSearchProduct("");
                            }}
                            className="text-sm px-2 py-[5px] text-neutral hover:bg-gray-100 duration-200 w-full rounded flex items-center justify-between"
                          >
                            {product?.title}

                            <Check
                              width={15}
                              className={cn(
                                "ml-auto text-neutral-content",
                                selectedProduct?._id === product?._id
                                  ? "opacity-100"
                                  : "opacity-0"
                              )}
                            />
                          </button>
                        </li>
                      ))
                    )}
                  </ul>
                </div>
              </PopoverContent>
            </Popover>
          </div>
          {/* <Select onValueChange={handleAddProductId} value={selectedProductId}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select Product" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {products?.map((product: IProduct) => (
                  <SelectItem key={product?._id} value={product?._id}>
                    {product?.title}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select> */}
        </div>

        {uniqueColors?.length > 0 && (
          <div>
            <label>Color</label>
            <Select onValueChange={setSelectedColor} value={selectedColor}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select Color" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {uniqueColors?.map((color, i: number) => (
                    <SelectItem key={i} value={color?.color ?? ""}>
                      {color?.color}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        )}

        {uniqueSizes?.length > 0 && (
          <div>
            <label htmlFor="size">Size</label>
            <Select onValueChange={setSelectedSize} value={selectedSize}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select Size" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {uniqueSizes?.map((size, i: number) => (
                    <SelectItem key={i} value={size ?? ""}>
                      {size}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        )}

        <div>
          <label>Purchase Price</label>
          <Input
            type="number"
            value={purchasePrice}
            onChange={(e) => setPurchasePrice(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Quantity</label>
          <Input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            required
          />
        </div>
      </div>

      <div className="mt-3">
        <div
          onClick={handleAddProduct}
          className="bg-gray-700 text-base-100 px-4 py-2 rounded text-sm cursor-pointer w-max"
        >
          Add Item
        </div>
      </div>
    </section>
  );
}
