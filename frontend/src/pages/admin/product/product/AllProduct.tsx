import FeaturedToggle from "@/components/modules/admin/Product/FeaturedToggle";
import type { IProduct } from "@/interface/productInterface";
import {
  useDeleteProductMutation,
  useGetAllProductQuery,
} from "@/redux/features/product/productApi";
import { useState } from "react";
import toast from "react-hot-toast";
import { AiOutlineDelete } from "react-icons/ai";
import { BiSolidPencil } from "react-icons/bi";
import { Link } from "react-router";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { useGetAllCategoryQuery } from "@/redux/features/category/categoryApi";
import type { ICategory } from "@/interface/categoryInterface";
import { useGetAllBrandQuery } from "@/redux/features/brand/brandApi";
import type { IBrand } from "@/interface/brandInterface";
import PaginationWrap from "@/components/PaginationWrap/PaginationWrap";
import ActiveToggle from "@/components/modules/admin/Product/ActiveToggle";
import TableSkeleton from "@/components/shared/Skeleton/TableSkeleton";

export default function AllProduct() {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [limit, setLimit] = useState<undefined | number | string>(20);
  const [search, setSearch] = useState<string>("");
  // const [text, setText] = useState("");
  // const [listening, setListening] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [selectedBrand, setSelectedBrand] = useState<string>("");




  const { data: category } = useGetAllCategoryQuery({});
  const categories = category?.data || [];

  const { data: brand } = useGetAllBrandQuery({});
  const brands = brand?.data || [];

  const { data, isLoading, isFetching } = useGetAllProductQuery({
    limit,
    page: currentPage,
    search,
    category: selectedCategory,
    brand: selectedBrand,
  });
  const products = data?.data || [];

  const [deleteProduct] = useDeleteProductMutation();
  const handleDeleteProduct = async (id: string) => {
    const isConfirm = window.confirm("Are you sure delete this product?");
    if (isConfirm) {
      const res = await deleteProduct(id);
      if (res?.data?.success) {
        toast.success(res?.data?.message);
      } else {
        toast.error(res?.data?.message || "Something went wrong!");
        console.log(res);
      }
    }
  };


  // const SpeechRecognition =
  //   window.SpeechRecognition || window.webkitSpeechRecognition;

  // const recognition = new SpeechRecognition();
  // recognition.lang = "en-US"; // "bn-BD"
  // recognition.continuous = false;

  // recognition.onresult = (event) => {
  //   const transcript = event.results[0][0].transcript;
  //   setText(transcript);
  //   setListening(false);
  // };

  // recognition.onerror = () => {
  //   setListening(false);
  // };

  // const startListening = () => {
  //   setListening(true);
  //   recognition.start();
  // };

  return (
    <section>
      <div className="bg-base-100 p-2 border border-border rounded shadow flex justify-between items-center">
        <h2 className="font-medium text-neutral">
          All Products - {data?.meta?.total}
        </h2>
        <div>
          <Link to="/admin/product/add" className="primary_btn">
            Add Product
          </Link>
        </div>
      </div>

      <div className="mt-1 p-2 bg-base-100 border border-border rounded-lg shadow text-neutral">
        <div className="flex flex-wrap items-center gap-2 text-sm text-neutral">
          <div className="relative">
            <Input
              placeholder="search product..."
              className="w-60"
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              value={search}
            />
            {/* <div onClick={startListening} className="absolute right-1 top-1/2 -translate-y-1/2 p-1 rounded hover:bg-gray-200 cursor-pointer">
              {listening ? "..." : "🎤"}
            </div> */}
          </div>

          <Select
            value={selectedCategory}
            onValueChange={(value) => setSelectedCategory(value)}
          >
            <SelectTrigger className="min-w-28 w-max text-[13px]">
              <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="null">All</SelectItem>
                {categories?.map((category: ICategory) => (
                  <SelectItem key={category?._id} value={category?._id}>
                    {category?.name}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          <Select
            value={selectedBrand}
            onValueChange={(value) => setSelectedBrand(value)}
          >
            <SelectTrigger className="min-w-28 w-max text-[13px]">
              <SelectValue placeholder="Filter by brand" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="null">All</SelectItem>
                {brands?.map((brand: IBrand) => (
                  <SelectItem key={brand?._id} value={brand?._id}>
                    {brand?.name}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <div className="mt-1 relative overflow-x-auto border rounded-[6px]">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Base Price</th>
                <th>Stock</th>
                <th>Featured</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {isLoading || isFetching ? (
                <TableSkeleton cols={7} />
              ) : (
                products?.map((product: IProduct) => (
                  <tr key={product?._id}>
                    <td>
                      <div className="flex items-center gap-2">
                        <Link to={`/product/${product?.slug}`} target="_blank">
                          <img
                            src={`${import.meta.env.VITE_BACKEND_URL}/${product?.thumbnail
                              }`}
                            alt={product?.title}
                            className="h-10 w-10 object-cover rounded-lg"
                            loading="lazy"
                          />
                        </Link>
                        <p>{product?.title}</p>
                      </div>
                    </td>
                    <td>
                      <div className="flex items-center gap-1">
                        <img
                          src={`${import.meta.env.VITE_BACKEND_URL}/${product?.category?.icon
                            }`}
                          alt={product?.category?.name}
                          className="w-8 h-8 object-cover rounded-full"
                        />
                        <p>{product?.category?.name}</p>
                      </div>
                    </td>
                    <td>{product?.price}TK</td>
                    <td>{product?.stock}</td>
                    <td>
                      <FeaturedToggle product={product} />
                    </td>
                    <td>
                      <ActiveToggle product={product} />
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <Link
                          to={`/admin/product/edit/${product?._id}`}
                          className="duration-300 hover:text-green-700"
                        >
                          <BiSolidPencil />
                        </Link>
                        <button
                          onClick={() => handleDeleteProduct(product?._id)}
                          className="text-red-500"
                        >
                          <AiOutlineDelete />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <PaginationWrap
        limit={limit}
        setLimit={setLimit}
        meta={data?.meta}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </section>
  );
}
