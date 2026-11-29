import ProductCard from "@/components/shared/ProductCard/ProductCard";
import ProductSectionSkeleton from "@/components/shared/Skeleton/CategoryProductSkeleton";
import type { IProduct } from "@/interface/productInterface";
import { useGetAllCategoryQuery } from "@/redux/features/category/categoryApi";
import { useGetAllProductQuery } from "@/redux/features/product/productApi";
import { Link } from "react-router-dom";

export default function CategoryWiseProducts() {
  const { data } = useGetAllCategoryQuery({});
  const categories = data?.data || [];

  return (
    <>
      {categories?.map((category: any) => (
        <CategorySection
          key={category._id}
          categoryId={category._id}
          categoryName={category.name}
          categorySlug={category.slug}
        />
      ))}
    </>
  );
}

function CategorySection({
  categoryId,
  categoryName,
  categorySlug,
}: {
  categoryId: string;
  categoryName: string;
  categorySlug: string;
}) {
  const { data, isLoading } = useGetAllProductQuery({ category: categoryId });
  const products = data?.data || [];

  if (isLoading) return <ProductSectionSkeleton />;
  if (!products?.length) return null;

  return (
    <section className="py-5">
      <div className="container">
        <div className="flex items-center justify-between">
          <h3 className="text-xl sm:text-2xl font-medium text-neutral">
            {categoryName}
          </h3>

          <Link
            to={`/products?category=${categorySlug}`}
            className="text-xs px-3 py-1 rounded border border-primary/50 text-neutral bg-primary/5 hover:bg-primary/10 duration-200 hover:text-primary"
          >
            SEE ALL
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4">
          {products?.map((product: IProduct) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
