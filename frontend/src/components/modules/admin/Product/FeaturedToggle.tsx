import type { TResponse } from "@/interface/globalInterface";
import type { IProduct } from "@/interface/productInterface";
import { useToggleFeatureProductMutation } from "@/redux/features/product/productApi";
import toast from "react-hot-toast";

export default function FeaturedToggle({ product }: { product: IProduct }) {
  const [toggleFeatureProduct] = useToggleFeatureProductMutation();

  const handleUpdateFeatured = async (id: string) => {
    const res = (await toggleFeatureProduct(id)) as TResponse;

    if (res?.data?.success) {
      toast.success("Status updated success");
    } else {
      toast.error(
        Array.isArray(res?.error?.data?.error) &&
          res?.error?.data?.error.length > 0
          ? `${res?.error?.data?.error[0]?.path || ""} ${
              res?.error?.data?.error[0]?.message || ""
            }`.trim()
          : res?.error?.data?.message || "Failed to update product feature"
      );
      console.log(res);
    }
  };

  return (
    <label className="relative inline-flex cursor-pointer items-center">
      <input
        checked={product?.isFeatured && product?.isFeatured}
        type="checkbox"
        value={product?.isFeatured ? "true" : "false"}
        className="peer sr-only"
        onChange={() => handleUpdateFeatured(product?._id)}
      />
      <div className="peer h-[23px] w-11 rounded-full bg-gray-200 after:absolute after:start-[1px] after:top-[1.5px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-primary peer-checked:after:translate-x-full peer-checked:after:border-white rtl:peer-checked:after:-translate-x-full"></div>
    </label>
  );
}
