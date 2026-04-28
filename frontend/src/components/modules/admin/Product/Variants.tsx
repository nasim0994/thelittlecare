import { AiOutlineDelete, AiOutlinePlusCircle } from "react-icons/ai";
import { useState } from "react";
import toast from "react-hot-toast";
import { useGetAllColorQuery } from "@/redux/features/color/colorApi";
import type { IColor } from "@/interface/colorInterface";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { MdArrowDropDown } from "react-icons/md";
import { Check, Search } from "lucide-react";
import { cn } from "@/lib/utils";

export interface IVariant {
  color: string;
  colorCode: string;
  size: string;
  price: string;
  stock: string;
  sku: string;
  purchasePrice?: string;
  wholesalePrice?: string;
}

interface VariantProps {
  isVariant: boolean;
  setIsVariant: (value: boolean) => void;
  variants: IVariant[];
  setVariants: React.Dispatch<React.SetStateAction<IVariant[]>>;
}

export default function Variants({
  isVariant,
  setIsVariant,
  variants,
  setVariants,
}: VariantProps) {
  const [size, setSize] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [purchasePrice, setPurchasePrice] = useState("");
  const [wholesalePrice, setWholesalePrice] = useState("");

  const [open, setOpen] = useState(false);
  const [searchColor, setSearchColor] = useState("");
  const [selectedColor, setSelectedColor] = useState<IColor | null>(null);

  const { data, isFetching } = useGetAllColorQuery({
    search: searchColor,
    limit: 10,
  });
  const colors = data?.data || [];

  const handleAddVariant = () => {
    if (!price || !stock) {
      return toast.error("All fields are required for variant");
    }

    let sku = "";
    if (selectedColor && size) {
      sku = `${selectedColor.name.toLowerCase()}-${size.toLowerCase()}`;
    } else if (selectedColor && !size) {
      sku = selectedColor.name.toLowerCase();
    } else if (size && !selectedColor) {
      sku = size.toLowerCase();
    } else {
      return toast.success("please select color or size");
    }

    if (variants?.find((variant) => variant?.sku === sku)) {
      return toast.error("this variant already exist");
    }

    setVariants((prev: IVariant[]) => [
      ...prev,
      {
        color: selectedColor?.name || "",
        colorCode: selectedColor?.code || "",
        size,
        price,
        stock,
        sku,
        purchasePrice,
        wholesalePrice,
      },
    ]);
    setSelectedColor(null);
    setSize("");
    setPrice("");
    setPurchasePrice("");
    setStock("");
    setWholesalePrice("");
  };

  const handleVariantChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    sku: string,
    field: string
  ) => {
    const value = e.target.value;

    setVariants((prevVariants) => {
      const existingVariantIndex = prevVariants.findIndex(
        (variant) => variant.sku === sku
      );

      if (value === "000") {
        return prevVariants.filter((variant) => variant.sku !== sku);
      }

      if (existingVariantIndex >= 0) {
        const updatedVariants = [...prevVariants];
        updatedVariants[existingVariantIndex] = {
          ...updatedVariants[existingVariantIndex],
          [field]: value,
        };
        return updatedVariants;
      } else {
        const newVariant: IVariant = {
          color: "",
          colorCode: "",
          size: "",
          price: "",
          purchasePrice: "",
          wholesalePrice: "",
          stock: "",

          sku,
          [field]: value,
        };
        return [...prevVariants, newVariant];
      }
    });
  };

  const handleDeleteVariant = (sku: string) => {
    const isConfirm = window.confirm(
      "Are you sure you want to delete this variant?"
    );
    if (isConfirm) {
      setVariants((prevVariants) =>
        prevVariants.filter((variant) => variant.sku !== sku)
      );
    }
  };

  return (
    <div className="mt-4 rounded border border-border p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <label>Variant: </label>

          <label className="relative flex cursor-pointer items-center">
            <input
              type="checkbox"
              className="peer sr-only"
              checked={isVariant}
              onChange={() => {
                setIsVariant(!isVariant);
              }}
            />
            <div className="peer relative h-6 w-11 rounded-full bg-gray-200 after:absolute after:start-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-secondary peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none peer-focus:ring-blue-300 rtl:peer-checked:after:-translate-x-full"></div>
          </label>
        </div>
      </div>

      {isVariant && (
        <div className="mt-2">
          <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            <div>
              <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className="w-full justify-between"
                  >
                    {selectedColor?._id
                      ? colors?.find(
                          (color: IColor) => color?._id == selectedColor?._id
                        )?.name
                      : "Select Color..."}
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
                      placeholder="Search Color..."
                      onChange={(e) => setSearchColor(e.target.value)}
                      value={searchColor}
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
                        colors?.map((color: IColor) => (
                          <li key={color?._id}>
                            <button
                              onClick={() => {
                                setSelectedColor(color);
                                setOpen(false);
                                setSearchColor("");
                              }}
                              className="text-sm px-2 py-[5px] text-neutral hover:bg-gray-100 duration-200 w-full rounded flex items-center justify-between"
                            >
                              {color?.name}

                              <Check
                                width={15}
                                className={cn(
                                  "ml-auto text-neutral-content",
                                  selectedColor?._id === color?._id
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
            <input
              type="text"
              placeholder="Size"
              onChange={(e) => setSize(e.target.value)}
              value={size}
            />
            <input
              type="number"
              placeholder="Price"
              onChange={(e) => setPrice(e.target.value)}
              value={price}
            />
            <input
              type="number"
              placeholder="Purchase Price"
              onChange={(e) => setPurchasePrice(e.target.value)}
              value={purchasePrice}
            />
            <input
              type="number"
              placeholder="Wholesale Price"
              onChange={(e) => setWholesalePrice(e.target.value)}
              value={wholesalePrice}
            />
            <input
              type="number"
              placeholder="Stock"
              onChange={(e) => setStock(e.target.value)}
              value={stock}
            />
          </div>

          <div className="flex justify-end">
            <div
              onClick={handleAddVariant}
              className="mt-2 flex cursor-pointer items-center gap-2 rounded border border-primary px-4 py-2 text-xs text-primary"
            >
              <AiOutlinePlusCircle />
              Add Variant
            </div>
          </div>

          {variants?.length > 0 && (
            <div className="relative mt-3 overflow-x-auto border rounded-lg">
              <table>
                <thead>
                  <tr>
                    <th>SKU</th>
                    <th>Price</th>
                    <th>Purchase Price</th>
                    <th>Wholesale Price</th>
                    <th>Stock</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {variants?.map((variant, i) => (
                    <tr key={i}>
                      <td className="whitespace-nowrap">{variant?.sku}</td>
                      <td>
                        <input
                          type="number"
                          onChange={(e) =>
                            handleVariantChange(e, variant?.sku, "price")
                          }
                          required
                          value={variant?.price}
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          onChange={(e) =>
                            handleVariantChange(
                              e,
                              variant?.sku,
                              "purchasePrice"
                            )
                          }
                          required
                          value={variant?.purchasePrice}
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          onChange={(e) =>
                            handleVariantChange(
                              e,
                              variant?.sku,
                              "wholesalePrice"
                            )
                          }
                          required
                          value={variant?.wholesalePrice}
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          onChange={(e) =>
                            handleVariantChange(e, variant?.sku, "stock")
                          }
                          required
                          value={variant?.stock}
                        />
                      </td>
                      <td>
                        <div className="flex justify-center text-red-500">
                          <AiOutlineDelete
                            className="cursor-pointer"
                            onClick={() => handleDeleteVariant(variant?.sku)}
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
