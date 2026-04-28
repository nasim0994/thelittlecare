import { useGetAllCategoryQuery } from "@/redux/features/category/categoryApi";
import BannerCategoryCard from "./BannerCategoryCard";
import type { ICategory } from "@/interface/categoryInterface";
import BannerCategoryFullCard from "./BannerCategoryFullCard";

export default function BannerCategories() {
  const { data } = useGetAllCategoryQuery({ limit: 9, isFeatured: true });
  const categories = data?.data || [];

  if (!categories?.length) return null;

  return (
    <section className="py-5">
      <div className="container">
        {categories?.length == 2 ? (
          <div className="grid sm:grid-cols-2 gap-2">
            {categories?.map((cat: ICategory) => (
              <BannerCategoryCard key={cat?._id} cat={cat} />
            ))}
          </div>
        ) : categories?.length == 3 ? (
          <div className="flex flex-col gap-2">
            <div className="grid sm:grid-cols-2 gap-2">
              {categories.slice(0, 2)?.map((cat: ICategory) => (
                <BannerCategoryCard key={cat?._id} cat={cat} />
              ))}
            </div>
            <div className="grid grid-cols-1 gap-2">
              {categories.slice(2, 3)?.map((cat: ICategory) => (
                <BannerCategoryFullCard key={cat?._id} cat={cat} />
              ))}
            </div>
          </div>
        ) : categories?.length == 4 ? (
          <div className="grid sm:grid-cols-2 gap-2">
            {categories?.map((cat: ICategory) => (
              <BannerCategoryCard key={cat?._id} cat={cat} />
            ))}
          </div>
        ) : categories?.length == 5 ? (
          <div className="flex flex-col gap-2">
            <div className="grid sm:grid-cols-2 gap-2">
              {categories.slice(0, 2)?.map((cat: ICategory) => (
                <BannerCategoryCard key={cat?._id} cat={cat} />
              ))}
            </div>
            <div className="grid grid-cols-1 gap-2">
              {categories.slice(2, 3)?.map((cat: ICategory) => (
                <BannerCategoryFullCard key={cat?._id} cat={cat} />
              ))}
            </div>
            <div className="grid sm:grid-cols-2 gap-2">
              {categories.slice(3, 5)?.map((cat: ICategory) => (
                <BannerCategoryCard key={cat?._id} cat={cat} />
              ))}
            </div>
          </div>
        ) : categories?.length == 6 ? (
          <div className="grid sm:grid-cols-2 gap-2">
            {categories?.map((cat: ICategory) => (
              <BannerCategoryCard key={cat?._id} cat={cat} />
            ))}
          </div>
        ) : categories?.length == 7 ? (
          <div className="flex flex-col gap-2">
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-2">
              {categories.slice(0, 3)?.map((cat: ICategory) => (
                <BannerCategoryCard key={cat?._id} cat={cat} />
              ))}
            </div>
            <div className="grid grid-cols-1 gap-2">
              {categories.slice(3, 4)?.map((cat: ICategory) => (
                <BannerCategoryFullCard key={cat?._id} cat={cat} />
              ))}
            </div>
            <div className="grid sm:grid-cols-2 gap-2">
              {categories.slice(4, 7)?.map((cat: ICategory) => (
                <BannerCategoryCard key={cat?._id} cat={cat} />
              ))}
            </div>
          </div>
        ) : categories?.length == 8 ? (
          <div className="flex flex-col gap-2">
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-2">
              {categories.slice(0, 3)?.map((cat: ICategory) => (
                <BannerCategoryCard key={cat?._id} cat={cat} />
              ))}
            </div>
            <div className="grid sm:grid-cols-2 gap-2">
              {categories.slice(3, 5)?.map((cat: ICategory) => (
                <BannerCategoryCard key={cat?._id} cat={cat} />
              ))}
            </div>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-2">
              {categories.slice(5, 8)?.map((cat: ICategory) => (
                <BannerCategoryCard key={cat?._id} cat={cat} />
              ))}
            </div>
          </div>
        ) : categories?.length == 9 ? (
          <div className="flex flex-col gap-2">
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-2">
              {categories.slice(0, 3)?.map((cat: ICategory) => (
                <BannerCategoryCard key={cat?._id} cat={cat} />
              ))}
            </div>
            <div className="grid grid-cols-1 gap-2">
              {categories.slice(3, 4)?.map((cat: ICategory) => (
                <BannerCategoryFullCard key={cat?._id} cat={cat} />
              ))}
            </div>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-2">
              {categories.slice(4, 9)?.map((cat: ICategory) => (
                <BannerCategoryCard key={cat?._id} cat={cat} />
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1">
            {categories?.map((cat: ICategory) => (
              <BannerCategoryFullCard key={cat?._id} cat={cat} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
