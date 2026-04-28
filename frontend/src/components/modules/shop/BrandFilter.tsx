import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import type { IBrand } from "@/interface/brandInterface";
import { useGetAllBrandQuery } from "@/redux/features/brand/brandApi";
import { useEffect, useState } from "react";
import { MdOutlineArrowRight } from "react-icons/md";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function BrandFilter() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [openBrandFilter, setOpenBrandFilter] = useState<boolean>(true);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);

  const { data: brand } = useGetAllBrandQuery({});
  const brands = brand?.data || [];

  useEffect(() => {
    const categoryParam = searchParams.get("brand");
    if (categoryParam) {
      setSelectedBrands(categoryParam.split(","));
    }
  }, [searchParams]);

  useEffect(() => {
    const params = new URLSearchParams(searchParams);
    if (selectedBrands?.length > 0) {
      params.set("brand", selectedBrands.join(","));
    } else {
      params.delete("brand");
    }
    navigate(`?${params.toString()}`, { replace: true });
  }, [selectedBrands, navigate, searchParams]);

  const handleToggle = (slug: string) => {
    setSelectedBrands((prev) =>
      prev.includes(slug)
        ? prev.filter((item) => item !== slug)
        : [...prev, slug]
    );
  };

  if (brands?.length < 1) return null;

  return (
    <div className="bg-base-100">
      <div className="bg-gray-200 flex justify-between items-center px-3 py-2">
        <p>Brand</p>
        <button
          onClick={() => setOpenBrandFilter(!openBrandFilter)}
          className="w-5 h-5 bg-base-100 rounded-full text-lg flex justify-center items-center"
        >
          {openBrandFilter ? (
            <MdOutlineArrowRight className="rotate-90" />
          ) : (
            <MdOutlineArrowRight />
          )}
        </button>
      </div>

      <div
        className={`${
          openBrandFilter
            ? "max-h-96 overflow-y-auto"
            : "max-h-[0px] overflow-hidden"
        } duration-200`}
      >
        <ul className="flex flex-col gap-2 p-3 ">
          {brands?.map((brand: IBrand) => (
            <li key={brand?._id}>
              <div className="flex items-start gap-3 cursor-pointer">
                <Checkbox
                  id={brand?.slug}
                  className="size-3.5"
                  checked={selectedBrands.includes(brand?.slug)}
                  onCheckedChange={() => handleToggle(brand?.slug)}
                />
                <Label htmlFor={brand?.slug} className="cursor-pointer">
                  {brand?.name}
                </Label>
              </div>
            </li>
          ))}

          {searchParams.get("brand") && (
            <div className="mt-2">
              <button
                className="bg-red-100 text-red-600 px-3 py-1 rounded-md text-sm"
                onClick={() => setSelectedBrands([])}
              >
                Clear Filters
              </button>
            </div>
          )}
        </ul>
      </div>
    </div>
  );
}
