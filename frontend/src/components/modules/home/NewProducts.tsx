import ProductCard from "@/components/shared/ProductCard/ProductCard";
import type { IProduct } from "@/interface/productInterface";
import { useGetAllProductQuery } from "@/redux/features/product/productApi";
import { Link } from "react-router-dom";

export default function NewProducts() {
  const { data } = useGetAllProductQuery({ isActive: true, limit: 20 });
  const products = data?.data;

  if (!products || products.length === 0) return null;

  return (
    <section className="py-5">
      <div className="container">
        <div className="flex items-center justify-between">
          <h3 className="text-xl sm:text-2xl font-medium text-neutral">
            Recently Added
          </h3>

          <Link
            to="/product"
            className="text-xs px-3 py-1 rounded border border-primary/50 text-neutral bg-primary/5 hover:bg-primary/10 duration-200 hover:text-primary"
          >
            SEE ALL
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-4">
          {products?.map((product: IProduct) => (
            <ProductCard key={product?._id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
