import type { IBrand } from "@/interface/brandInterface";
import type { ICategory } from "@/interface/categoryInterface";
import type { ISubCategory } from "@/interface/subCategoryInterface";
import type { ISubSubCategory } from "@/interface/subSubCategoryInterface";
import { useGetAllBrandQuery } from "@/redux/features/brand/brandApi";
import { useGetAllCategoryQuery } from "@/redux/features/category/categoryApi";
import { useGetAllSubCategoryQuery } from "@/redux/features/subCategory/subCategoryApi";
import { useGetAllSubSubCategoryQuery } from "@/redux/features/subSubCategory/subSubCategoryApi";

interface ProductInfo {
  title: string;
  setTitle: React.Dispatch<React.SetStateAction<string>>;
  categoryId: string | null;
  setCategoryId: React.Dispatch<React.SetStateAction<string | null>>;
  subCategoryId: string | null;
  setSubCategoryId: React.Dispatch<React.SetStateAction<string | null>>;
  subSubCategoryId: string | null;
  setSubSubCategoryId: React.Dispatch<React.SetStateAction<string | null>>;
  brand: string | null;
  setBrand: React.Dispatch<React.SetStateAction<string | null>>;
}

export default function ProductInfo({
  title,
  setTitle,
  categoryId,
  setCategoryId,
  subCategoryId,
  setSubCategoryId,
  subSubCategoryId,
  setSubSubCategoryId,
  brand,
  setBrand,
}: ProductInfo) {
  const { data: category } = useGetAllCategoryQuery({});
  const { data: subCategory } = useGetAllSubCategoryQuery(categoryId);
  const { data: subSubCategory } = useGetAllSubSubCategoryQuery(subCategoryId);
  const { data: brandData } = useGetAllBrandQuery({});

  const categories = category?.data || [];
  const subCategories = subCategory?.data || [];
  const subSubCategories = subSubCategory?.data || [];
  const brands = brandData?.data || [];

  return (
    <div className="mb-5 flex flex-col gap-3 rounded border border-border p-4">
      <div>
        <label className="text-sm">Product Title</label>
        <input
          type="text"
          name="title"
          onChange={(e) => setTitle(e.target.value)}
          required
          value={title}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm">Category *</label>
          <select
            name="category"
            required
            onChange={(e) => setCategoryId(e.target.value)}
            value={categoryId ?? ""}
          >
            <option value="">Select Category</option>
            {categories?.map((category: ICategory) => (
              <option key={category?._id} value={category?._id}>
                {category?.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-sm">Sub Category</label>
          <select
            name="sub_category"
            onChange={(e) => setSubCategoryId(e.target.value)}
            value={subCategoryId ?? ""}
          >
            <option value="">Select Sub Category</option>
            {subCategories?.length > 0 &&
              subCategories?.map((subCategory: ISubCategory) => (
                <option key={subCategory?._id} value={subCategory?._id}>
                  {subCategory?.name}
                </option>
              ))}
          </select>
        </div>

        <div>
          <label className="text-sm">Sub SubCategory</label>
          <select
            name="sub_subCategory"
            onChange={(e) => setSubSubCategoryId(e.target.value)}
            value={subSubCategoryId ?? ""}
          >
            <option value="">Select Sub SubCategory</option>
            {subSubCategories?.length > 0 &&
              subSubCategories?.map((subSubCategory: ISubSubCategory) => (
                <option key={subSubCategory?._id} value={subSubCategory?._id}>
                  {subSubCategory?.name}
                </option>
              ))}
          </select>
        </div>

        <div>
          <label className="text-sm">Brand</label>
          <select
            name="brand"
            onChange={(e) => setBrand(e.target.value)}
            value={brand ?? ""}
          >
            <option value="">Select Brand</option>
            <option value="No Brand">No Brand</option>
            {brands?.length > 0 &&
              brands?.map((brand: IBrand) => (
                <option key={brand?._id} value={brand?._id}>
                  {brand?.name}
                </option>
              ))}
          </select>
        </div>
      </div>
    </div>
  );
}
