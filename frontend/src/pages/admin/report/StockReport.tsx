import { AiOutlinePlus, AiOutlineMinus } from "react-icons/ai";
import type { IProduct } from "@/interface/productInterface";
import { useGetAllProductQuery } from "@/redux/features/product/productApi";
import PaginationWrap from "@/components/PaginationWrap/PaginationWrap";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export default function StockReport() {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [limit, setLimit] = useState<undefined | number | string>(20);
  const [search, setSearch] = useState<string>("");

  const [selectedProductId, setSelectedProductId] = useState<string | null>(
    null
  );

  const { data } = useGetAllProductQuery({
    limit,
    page: currentPage,
    search,
    fields: "title,thumbnail,stock,variants,isVariant",
  });

  const products = data?.data || [];

  return (
    <section>
      <div className="bg-base-100 p-2 border border-border rounded shadow flex justify-between items-center">
        <h2 className="font-medium text-neutral">Product Stock</h2>
      </div>

      <div className="mt-1 p-2 bg-base-100 border border-border rounded-lg shadow text-neutral">
        <div className="flex flex-wrap items-center gap-2 text-sm text-neutral">
          <div>
            <Input
              placeholder="search product..."
              className="w-60"
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              value={search}
            />
          </div>
        </div>

        <div className="mt-1 relative overflow-x-auto border rounded-[6px]">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th>Product</th>
                <th>Total Stock</th>
                <th>Variants</th>
              </tr>
            </thead>
            <tbody>
              {products?.map((product: IProduct) => (
                <>
                  <tr key={product._id} className="border-b">
                    <td>
                      <div className="flex items-center gap-2">
                        <img
                          src={`${import.meta.env.VITE_BACKEND_URL}/${
                            product?.thumbnail
                          }`}
                          alt={product?.title}
                          className="h-9 w-9 rounded-lg"
                          loading="lazy"
                        />
                        {product?.title?.length > 50
                          ? product?.title.slice(0, 50) + "..."
                          : product?.title}
                      </div>
                    </td>
                    <td>{product?.stock}</td>
                    <td>
                      {product?.isVariant && (
                        <button
                          onClick={() =>
                            setSelectedProductId(
                              selectedProductId === product._id
                                ? null
                                : product._id
                            )
                          }
                        >
                          {selectedProductId === product._id ? (
                            <AiOutlineMinus className="text-lg" />
                          ) : (
                            <AiOutlinePlus className="text-lg" />
                          )}
                        </button>
                      )}
                    </td>
                  </tr>

                  {selectedProductId === product._id && (
                    <tr>
                      <td colSpan={3}>
                        <div className="overflow-x-auto border rounded-[6px]">
                          <table>
                            <thead>
                              <tr>
                                <th>SKU</th>
                                <th>Stock</th>
                              </tr>
                            </thead>
                            <tbody>
                              {product?.variants?.map((variant, index) => (
                                <tr key={index}>
                                  <td>{variant.sku}</td>
                                  <td>{variant.stock}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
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
