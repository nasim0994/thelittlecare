import Select from "react-dropdown-select";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useGetAllProductQuery } from "@/redux/features/product/productApi";
import { useAddFlashSaleMutation } from "@/redux/features/flashSale/flashSaleApi";
import type { IProduct } from "@/interface/productInterface";
import type { TResponse } from "@/interface/globalInterface";

export default function AddFlashSale() {
  const navigate = useNavigate();
  const [selectedProducts, setSelectedProducts] = useState<IProduct[]>([]);
  const [flashProducts, setFlashProducts] = useState<
    {
      product?: string;
      discount?: number;
      discountType?: string;
    }[]
  >([]);

  const { data: productData } = useGetAllProductQuery({});
  const products: IProduct[] = productData?.data;

  const [addFlashSale, { isLoading }] = useAddFlashSaleMutation();

  // Function to handle changes in input fields
  const handleInputChange = (
    productIndex: number,
    field: string,
    value: string | number
  ) => {
    setFlashProducts((prevFlashProducts) => {
      const updatedFlashProducts = [...prevFlashProducts];

      if (!updatedFlashProducts[productIndex]) {
        updatedFlashProducts[productIndex] = {};
      }

      // Store all information (color, size, quantity, price) in each entry
      updatedFlashProducts[productIndex] = {
        ...updatedFlashProducts[productIndex],
        product: selectedProducts[productIndex]?._id,
        [field]: value,
      };

      return updatedFlashProducts;
    });
  };

  const handleAddFlashDeal = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const title = (form.elements.namedItem("title") as HTMLInputElement)?.value;
    const startDate = (form.elements.namedItem("startDate") as HTMLInputElement)
      ?.value;
    const endDate = (form.elements.namedItem("endDate") as HTMLInputElement)
      ?.value;

    const flashProductsInfo = {
      title,
      startDate,
      endDate,
      products: flashProducts,
    };

    const res = (await addFlashSale(flashProductsInfo)) as TResponse;

    if (res?.data?.success) {
      toast.success("Flash Deal added successfully");
      setSelectedProducts([]);
      form.reset();
      setFlashProducts([]);
      navigate("/admin/promo/flash-sale/all");
    } else {
      toast.error(
        Array.isArray(res?.error?.data?.error) &&
          res?.error?.data?.error.length > 0
          ? `${res?.error?.data?.error[0]?.path || ""} ${
              res?.error?.data?.error[0]?.message || ""
            }`.trim()
          : res?.error?.data?.message || "Something went wrong!"
      );
      console.log(res);
    }
  };

  return (
    <section className="rounded bg-base-100 p-3 text-neutral">
      <p>Flash Deal Information</p>

      <form
        onSubmit={handleAddFlashDeal}
        className="mx-auto mt-6 flex flex-col gap-4 text-sm sm:w-2/3"
      >
        <div className="flex flex-col gap-1">
          <p>Title</p>
          <input
            type="text"
            className="rounded border px-4 py-1 outline-none"
            name="title"
            required
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <p>Start Date</p>
            <input
              type="date"
              className="rounded border px-4 py-1 outline-none"
              name="startDate"
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <p>End Date</p>
            <input
              type="date"
              className="rounded border px-4 py-1 outline-none"
              name="endDate"
              required
            />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <p>Products</p>
          <Select
            multi
            options={products}
            labelField="title"
            valueField="title"
            onChange={(product) => setSelectedProducts(product)}
            values={selectedProducts}
          />
        </div>

        {selectedProducts?.length > 0 && (
          <div className="flex flex-col gap-1">
            <p>Discounts</p>
            <div className="relative overflow-x-auto shadow-lg">
              <table className="dashboard_table">
                <thead>
                  <tr>
                    <th className="border-b border-r bg-gray-100">Product</th>
                    <th className="border-b border-r bg-gray-100">
                      Base Price
                    </th>
                    <th className="border-b border-r bg-gray-100">Discount</th>
                    <th className="border-b bg-gray-100">Discount Type</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedProducts?.map(
                    (product: IProduct, productIndex: number) => (
                      <tr key={productIndex}>
                        <td className="border-r">
                          <div className="flex items-center gap-2">
                            <img
                              src={`${import.meta.env.VITE_BACKEND_URL}/${
                                product?.thumbnail
                              }`}
                              alt={product?.title}
                              className="h-8 w-8 rounded"
                            />
                            <p>{product?.title}</p>
                          </div>
                        </td>
                        <td className="border-r">
                          <p>{product?.price}</p>
                        </td>
                        <td className="border-r">
                          <input
                            type="number"
                            name=""
                            className="w-28 rounded border px-4 py-1 outline-none"
                            onChange={(e) =>
                              handleInputChange(
                                productIndex,
                                "discount",
                                Number(e.target.value)
                              )
                            }
                            required
                          />
                        </td>
                        <td>
                          <select
                            className="rounded border px-4 py-1 outline-none"
                            onChange={(e) =>
                              handleInputChange(
                                productIndex,
                                "discountType",
                                e.target.value
                              )
                            }
                            required
                          >
                            <option value="percentage">Percentage</option>
                            <option value="flat">Flat</option>
                          </select>
                        </td>
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div>
          <button disabled={isLoading} className="primary_btn">
            {isLoading ? "Loading..." : "Save"}
          </button>
        </div>
      </form>
    </section>
  );
}
