import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import type { ICategory } from "@/interface/categoryInterface";
import { useGetAllCategoryQuery } from "@/redux/features/category/categoryApi";
import { useEffect, useState } from "react";
import { MdOutlineArrowRight } from "react-icons/md";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function CategoryFilter() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [openCategoryFilter, setOpenCategoryFilter] = useState<boolean>(true);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const { data: category } = useGetAllCategoryQuery({});
  const categories = category?.data || [];

  useEffect(() => {
    const categoryParam = searchParams.get("category");
    if (categoryParam) {
      setSelectedCategories(categoryParam.split(","));
    }
  }, [searchParams]);

  useEffect(() => {
    const params = new URLSearchParams(searchParams);
    if (selectedCategories?.length > 0) {
      params.set("category", selectedCategories.join(","));
    } else {
      params.delete("category");
    }
    navigate(`?${params.toString()}`, { replace: true });
  }, [selectedCategories, navigate, searchParams]);

  const handleCategoryToggle = (slug: string) => {
    setSelectedCategories((prev) =>
      prev.includes(slug)
        ? prev.filter((item) => item !== slug)
        : [...prev, slug]
    );
  };

  if (categories?.length < 1) return null;

  return (
    <div className="bg-base-100">
      <div className="bg-gray-200 flex justify-between items-center px-3 py-2">
        <p>Category</p>
        <button
          onClick={() => setOpenCategoryFilter(!openCategoryFilter)}
          className="w-5 h-5 bg-base-100 rounded-full text-lg flex justify-center items-center"
        >
          {openCategoryFilter ? (
            <MdOutlineArrowRight className="rotate-90" />
          ) : (
            <MdOutlineArrowRight />
          )}
        </button>
      </div>

      <div
        className={`${
          openCategoryFilter
            ? "max-h-96 overflow-y-auto"
            : "max-h-[0px] overflow-hidden"
        } duration-200`}
      >
        <ul className="flex flex-col gap-2 p-3 ">
          {categories?.map((category: ICategory) => (
            <li key={category?._id}>
              <div className="flex items-start gap-3 cursor-pointer">
                <Checkbox
                  id={category?.slug}
                  className="size-3.5"
                  checked={selectedCategories.includes(category?.slug)}
                  onCheckedChange={() => handleCategoryToggle(category?.slug)}
                />
                <Label htmlFor={category?.slug} className="cursor-pointer">
                  {category?.name}
                </Label>
              </div>
            </li>
          ))}

          {searchParams.get("category") && (
            <div className="mt-2">
              <button
                className="bg-red-100 text-red-600 px-3 py-1 rounded-md text-sm"
                onClick={() => setSelectedCategories([])}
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
