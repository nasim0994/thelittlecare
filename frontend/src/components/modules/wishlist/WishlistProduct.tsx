import ProductCard from "@/components/shared/ProductCard/ProductCard";
import { useGetProductByIdQuery } from "@/redux/features/product/productApi";

export default function WishlistProduct({ productId }: { productId: string }) {
  const { data } = useGetProductByIdQuery(productId);
  const product = data?.data;

  return <ProductCard product={product} />;
}
