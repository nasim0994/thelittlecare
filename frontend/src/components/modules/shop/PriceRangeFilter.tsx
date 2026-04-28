import { Slider } from "@/components/ui/slider";
import type { IProduct } from "@/interface/productInterface";
import { useMemo, useState } from "react";
import { MdOutlineArrowRight } from "react-icons/md";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function PriceRangeFilter({
  products,
}: {
  products: IProduct[];
}) {
  const STEP = 100;

  const { minPrice, maxPrice } = useMemo(() => {
    if (!products?.length) return { minPrice: 0, maxPrice: 0 };

    const prices = products?.map((p: IProduct) => p.price);
    return {
      minPrice: Math.min(...prices),
      maxPrice: Math.max(...prices),
    };
  }, [products]);

  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [openPriceFilter, setOpenPriceFilter] = useState<boolean>(true);

  const initialMin = Number(searchParams.get("minPrice")) || minPrice;
  const initialMax = Number(searchParams.get("maxPrice")) || maxPrice;
  const [values, setValues] = useState<number[]>([initialMin, initialMax]);

  // Update URL on Filter click
  const applyFilter = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("minPrice", values[0].toString());
    params.set("maxPrice", values[1].toString());
    navigate(`?${params.toString()}`);
  };

  // Clear filters
  const clearFilter = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("minPrice");
    params.delete("maxPrice");
    navigate(`?${params.toString()}`);
    setValues([minPrice, maxPrice]);
  };

  return (
    <div className="bg-base-100">
      <div className="bg-gray-200 flex justify-between items-center px-3 py-2">
        <p>Price Range</p>
        <button
          onClick={() => setOpenPriceFilter(!openPriceFilter)}
          className="w-5 h-5 bg-base-100 rounded-full text-lg flex justify-center items-center"
        >
          {openPriceFilter ? (
            <MdOutlineArrowRight className="rotate-90" />
          ) : (
            <MdOutlineArrowRight />
          )}
        </button>
      </div>

      <div
        className={`${
          openPriceFilter ? "max-h-32" : "max-h-0 overflow-hidden"
        } duration-200`}
      >
        <div className="p-3">
          <Slider
            value={values}
            min={minPrice}
            max={maxPrice}
            step={STEP}
            className="w-full"
            onValueChange={(val: number[]) => setValues(val)}
          />

          <div className="mt-4 flex justify-between gap-2">
            <input
              type="number"
              className="border rounded-md p-1 w-full"
              min={minPrice}
              max={values[1]}
              value={values[0]}
              onChange={(e) =>
                setValues([
                  Math.min(Number(e.target.value), values[1]),
                  values[1],
                ])
              }
            />
            <input
              type="number"
              className="border rounded-md p-1 w-full"
              min={values[0]}
              max={maxPrice}
              value={values[1]}
              onChange={(e) => setValues([values[0], Number(e.target.value)])}
            />
          </div>

          <div className="mt-4 flex justify-between text-sm">
            {(searchParams.get("minPrice") || searchParams.get("maxPrice")) && (
              <button
                className="bg-red-100 text-red-600 px-3 py-1 rounded-md"
                onClick={clearFilter}
              >
                Clear Filters
              </button>
            )}
            <button
              onClick={applyFilter}
              className="bg-primary text-primary-foreground px-3 py-1 rounded-md"
            >
              Filter Range
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
