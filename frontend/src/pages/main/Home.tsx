import Banner from "@/components/modules/home/Banner";
import BannerCategories from "@/components/modules/home/BannerCategories";
// import Categories from "@/components/modules/home/Categories";
import CategoryWiseProducts from "@/components/modules/home/CategoryWiseProducts";
import FeaturedProducts from "@/components/modules/home/FeaturedProducts";
import Features from "@/components/modules/home/Features";
import ShopBanner from "@/components/modules/home/ShopBanner";
import usePageView from "@/hooks/usePageView";

export default function Home() {
  usePageView("Home");

  return (
    <>
      <Banner />
      <BannerCategories />
      {/* <Categories /> */}
      <FeaturedProducts />
      <ShopBanner />
      <CategoryWiseProducts />
      <Features />
    </>
  );
}
