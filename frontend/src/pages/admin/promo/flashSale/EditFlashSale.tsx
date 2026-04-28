import { useNavigate, useParams } from "react-router-dom";
import Select from "react-dropdown-select";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  useGetFlashSaleByIdQuery,
  useUpdateFlashSaleMutation,
} from "@/redux/features/flashSale/flashSaleApi";
import { useGetAllProductQuery } from "@/redux/features/product/productApi";
import type { TResponse } from "@/interface/globalInterface";

export default function EditFlashSale() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedProducts, setSelectedProducts] = useState<any[]>([]);
  const [flashProducts, setFlashProducts] = useState<any[]>([]);

  const { data: deal, isLoading: dealIsLoading } = useGetFlashSaleByIdQuery(id);

  useEffect(() => {
    if (deal?.data?.products?.length > 0) {
      setSelectedProducts(
        deal?.data?.products?.map((products: any) => products?.product)
      );
    }
  }, [deal]);

  const { data: productData } = useGetAllProductQuery({});
  const products = productData?.data;

  useEffect(() => {
    if (deal?.data?.products?.length > 0) {
      setFlashProducts(deal?.data?.products);
    }
  }, [deal]);

  // Function to handle changes in input fields
  const handleInputChange = (
    productIndex: number,
    field: string,
    value: any
  ) => {
    setFlashProducts((prevFlashProducts) => {
      const updatedFlashProducts = [...prevFlashProducts];

      if (!updatedFlashProducts[productIndex]) {
        updatedFlashProducts[productIndex] = [];
      }

      updatedFlashProducts[productIndex] = {
        ...updatedFlashProducts[productIndex],
        product: selectedProducts[productIndex]?._id,
        [field]: value,
      };

      return updatedFlashProducts;
    });
  };

  const [updateFlashDeal, { isLoading }] = useUpdateFlashSaleMutation();
  const handleEditFlashDeal = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const title = (form.elements.namedItem("title") as HTMLInputElement)?.value;
    const startDate = (form.elements.namedItem("startDate") as HTMLInputElement)
      ?.value;
    const endDate = (form.elements.namedItem("endDate") as HTMLInputElement)
      ?.value;

    const data = {
      title,
      startDate,
      endDate,
      products: flashProducts,
    };

    const res = (await updateFlashDeal({ id, data })) as TResponse;

    if (res?.data?.success) {
      toast.success("Flash Deal updated successfully");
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

  if (dealIsLoading) return <p>Loading...</p>;

  return (
    <section className="rounded bg-base-100 p-3 text-neutral">
      <p>Flash Deal Information</p>

      <form
        onSubmit={handleEditFlashDeal}
        className="mx-auto mt-6 flex flex-col gap-4 text-sm xl:w-2/3"
      >
        <div className="flex flex-col gap-1">
          <p>Title</p>
          <input
            type="text"
            className="rounded border px-4 py-1 outline-none"
            name="title"
            defaultValue={deal?.data?.title}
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
              defaultValue={deal?.data?.startDate}
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <p>End Date</p>
            <input
              type="date"
              className="rounded border px-4 py-1 outline-none"
              name="endDate"
              defaultValue={deal?.data?.endDate}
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
            valueField="_id"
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
                  {selectedProducts?.map((product, productIndex) => (
                    <tr key={product?._id}>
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
                          className="w-28 rounded border px-4 py-1 outline-none"
                          onChange={(e) =>
                            handleInputChange(
                              productIndex,
                              "discount",
                              Number(e.target.value)
                            )
                          }
                          required
                          defaultValue={
                            deal?.data?.products[productIndex]?.discount
                          }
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
                          defaultValue={
                            deal?.data?.products[productIndex]?.discountType
                          }
                        >
                          <option value="percentage">Percentage</option>
                          <option value="flat">Flat</option>
                        </select>
                      </td>
                    </tr>
                  ))}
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
