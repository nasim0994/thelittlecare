import type { ICategory } from "@/interface/categoryInterface";
import type { TResponse } from "@/interface/globalInterface";
import { useToggleFeatureCategoryMutation } from "@/redux/features/category/categoryApi";
import toast from "react-hot-toast";

export default function FeaturedToggle({ category }: { category: ICategory }) {
  const [toggleFeatureCategory] = useToggleFeatureCategoryMutation();

  const handleUpdateFeatured = async (id: string) => {
    const res = (await toggleFeatureCategory(id)) as TResponse;

    if (res?.data?.success) {
      toast.success("Status updated success");
    } else {
      toast.error(
        Array.isArray(res?.error?.data?.error) &&
          res?.error?.data?.error.length > 0
          ? `${res?.error?.data?.error[0]?.path || ""} ${
              res?.error?.data?.error[0]?.message || ""
            }`.trim()
          : res?.error?.data?.message || "Failed to update category feature"
      );
      console.log(res);
    }
  };

  return (
    <label className="relative inline-flex cursor-pointer items-center">
      <input
        checked={category?.isFeatured && category?.isFeatured}
        type="checkbox"
        value={category?.isFeatured ? "true" : "false"}
        className="peer sr-only"
        onChange={() => handleUpdateFeatured(category?._id)}
      />
      <div className="peer h-[23px] w-11 rounded-full bg-gray-200 after:absolute after:start-[1px] after:top-[1.5px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-primary peer-checked:after:translate-x-full peer-checked:after:border-white rtl:peer-checked:after:-translate-x-full"></div>
    </label>
  );
}
