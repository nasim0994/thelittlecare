import { BiFilterAlt } from "react-icons/bi";
import { BsGrid3X3 } from "react-icons/bs";
import { TfiLayoutGrid4Alt } from "react-icons/tfi";
import { CiGrid2H } from "react-icons/ci";
import BrandFilter from "@/components/modules/shop/BrandFilter";
import CategoryFilter from "@/components/modules/shop/CategoryFilter";
import PriceRangeFilter from "@/components/modules/shop/PriceRangeFilter";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useEffect, useMemo, useState } from "react";
import { useGetAllShopProductQuery } from "@/redux/features/product/productApi";
import ProductCard from "@/components/shared/ProductCard/ProductCard";
import SingleProductCard from "@/components/shared/SingleProductCard/SingleProductCard";
import { useSearchParams } from "react-router-dom";
import type { IProduct } from "@/interface/productInterface";
import usePageView from "@/hooks/usePageView";

export default function Shop() {
  usePageView("Shop");
  window.scrollTo(0, 0);
  const [grid, setGrid] = useState(4);
  const [sort, setSort] = useState("");
  const [limit, setLimit] = useState(40);

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const sidebar = document.querySelector(".mobileSidebar");
      const button = document.querySelector(".mobileSidebarBtn");
      if (
        sidebar &&
        !sidebar.contains(event.target as Node) &&
        button &&
        !button.contains(event.target as Node)
      ) {
        setIsSidebarOpen(false);
      }
    };
    window.addEventListener("click", handleOutsideClick);
    return () => {
      window.removeEventListener("click", handleOutsideClick);
    };
  }, [isSidebarOpen]);

  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");
  const subCategory = searchParams.get("subCategory");
  const subSubCategory = searchParams.get("subSubCategory");
  const brand = searchParams.get("brand");
  const minPrice = searchParams.get("minPrice");
  const maxPrice = searchParams.get("maxPrice");
  const search = searchParams.get("search");

  const queryParams = useMemo(() => {
    const params: any = { limit };
    if (category) params.category = category.split(",");
    if (subCategory) params.subCategory = subCategory;
    if (subSubCategory) params.subSubCategory = subSubCategory;
    if (brand) params.brand = brand.split(",");
    if (minPrice) params.minPrice = Number(minPrice);
    if (maxPrice) params.maxPrice = Number(maxPrice);
    if (sort) {
      if (sort === "lth") params.sort = "price";
      else if (sort === "htl") params.sort = "-price";
      else if (sort === "nto") params.sort = "-createdAt";
      else if (sort === "otn") params.sort = "createdAt";
    }
    if (search) params.search = search;
    return params;
  }, [
    category,
    brand,
    minPrice,
    maxPrice,
    sort,
    limit,
    search,
    subCategory,
    subSubCategory,
  ]);

  const { data, isLoading, isFetching } =
    useGetAllShopProductQuery(queryParams);
  const products = useMemo(() => data?.data || [], [data]);

  return (
    <section className="py-2 lg:py-5">
      <div className="container">
        <div className="grid lg:grid-cols-4 lg:gap-4 items-start">
          {/* sidebar */}
          <div>
            {/* mobile sidebar */}
            <div
              className={`mobileSidebar fixed top-0 left-0 z-50 h-full w-[80%] md:w-[300px] bg-white p-4 transition-transform duration-300 lg:hidden ${
                isSidebarOpen ? "translate-x-0" : "-translate-x-full"
              }`}
            >
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="mb-4 text-lg font-bold"
              >
                Close
              </button>
              {!isLoading && products?.length > 0 && (
                <PriceRangeFilter products={products} />
              )}
              <CategoryFilter />
              <BrandFilter />
            </div>

            {/* Desktop Sidebar */}
            <div className="hidden lg:flex flex-col gap-2">
              {!isLoading && products?.length > 0 && (
                <PriceRangeFilter products={products} />
              )}
              <CategoryFilter />
              <BrandFilter />
            </div>
          </div>

          {/* content */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between bg-gray-200 px-3 py-2">
              <div className="flex items-center gap-2">
                <button
                  className="lg:hidden mobileSidebarBtn"
                  onClick={() => setIsSidebarOpen(true)}
                >
                  <BiFilterAlt />
                </button>
                <p className="text-neutral text-[15px]">
                  {"All Products"} - {data?.meta?.total} for {data?.meta?.total}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="hidden lg:flex items-center gap-2">
                  <button onClick={() => setGrid(1)}>
                    <CiGrid2H className="text-lg" />
                  </button>
                  <button onClick={() => setGrid(3)}>
                    <BsGrid3X3 />
                  </button>
                  <button onClick={() => setGrid(4)}>
                    <TfiLayoutGrid4Alt />
                  </button>
                </div>
                <Select onValueChange={(value) => setSort(value)} value={sort}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Sort" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="lth">Price Low to High</SelectItem>
                      <SelectItem value="htl">Price High to Low</SelectItem>
                      <SelectItem value="nto">New to Old</SelectItem>
                      <SelectItem value="otn">Old to Low</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {products?.length === 0 && !isLoading && (
              <div className="w-full h-[60vh] flex flex-col items-center justify-center text-center px-4">
                {/* Icon */}
                <div className="w-20 h-20 flex items-center justify-center rounded-full bg-gray-100 mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="w-12 h-12 text-gray-400"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 3l1.664 1.664M21 21l-1.664-1.664M12 6.75V6m0 12v-.75m-6-6H6m12 0h-.75M15 9l.53-.53M9 15l-.53.53M15 15l.53.53M9 9l-.53-.53"
                    />
                  </svg>
                </div>

                {/* Title */}
                <h2 className="text-xl font-semibold text-gray-700">
                  No Products Found
                </h2>

                {/* Subtitle */}
                <p className="text-gray-500 mt-1 mb-4 text-xs">
                  We couldn’t find any products based on your search or filters.
                </p>

                {/* Button */}
                <button
                  onClick={() => window.location.reload()}
                  className="px-5 py-2 bg-primary text-sm text-white rounded-lg shadow hover:bg-primary/90 transition"
                >
                  Refresh Page
                </button>
              </div>
            )}

            <div
              className={`mt-4 grid grid-cols-2 gap-2 sm:gap-3 ${
                grid === 1
                  ? "lg:grid-cols-1"
                  : grid === 3
                  ? "lg:grid-cols-3"
                  : "lg:grid-cols-4"
              }`}
            >
              {products?.map((product: IProduct) =>
                grid == 1 ? (
                  <SingleProductCard key={product._id} product={product} />
                ) : (
                  <ProductCard key={product._id} product={product} />
                )
              )}
            </div>

            {data?.meta?.pages > 1 && (
              <div className="mt-6 flex justify-center">
                <button
                  onClick={() => setLimit((prev) => prev + limit)}
                  disabled={isLoading || isFetching}
                  className="px-4 py-2 bg-primary text-primary-foreground text-sm rounded"
                >
                  {isFetching ? "..." : "Load More "}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
