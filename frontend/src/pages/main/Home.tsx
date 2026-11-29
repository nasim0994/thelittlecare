import { lazy, Suspense } from "react";
import usePageView from "@/hooks/usePageView";
import Banner from "@/components/modules/home/Banner";
import BannerCategories from "@/components/modules/home/BannerCategories";
const CategoryWiseProducts = lazy(
  () => import("@/components/modules/home/CategoryWiseProducts"),
);
import FeaturedProducts from "@/components/modules/home/FeaturedProducts";
import Features from "@/components/modules/home/Features";
import ShopBanner from "@/components/modules/home/ShopBanner";
import ProductSectionSkeleton from "@/components/shared/Skeleton/CategoryProductSkeleton";

export default function Home() {
  usePageView("Home");

  return (
    <>
      <Banner />
      <BannerCategories />
      <FeaturedProducts />
      <ShopBanner />
      <Suspense fallback={<ProductSectionSkeleton />}>
        <CategoryWiseProducts />
      </Suspense>
      <Features />
    </>
  );
}
