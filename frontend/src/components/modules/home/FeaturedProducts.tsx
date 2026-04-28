import { useGetAllProductQuery } from "@/redux/features/product/productApi";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import type { IProduct } from "@/interface/productInterface";
import { Link } from "react-router-dom";
import ProductCard from "@/components/shared/ProductCard/ProductCard";

export default function FeaturedProducts() {
  const { data } = useGetAllProductQuery({ isFeatured: true, isActive: true });
  const products = data?.data;

  if (!products?.length) return null;

  return (
    <section className="py-5">
      <div className="container">
        <div className="flex items-center justify-between">
          <h3 className="text-xl sm:text-2xl font-medium text-neutral">
            Featured <span className="text-primary">Products</span>
          </h3>

          <Link
            to="/product"
            className="text-xs px-3 py-1 rounded border border-primary/50 text-neutral bg-primary/5 hover:bg-primary/10 duration-200 hover:text-primary"
          >
            SEE ALL
          </Link>
        </div>

        <div className="mt-4">
          <Swiper
            navigation={true}
            modules={[Autoplay, Navigation]}
            loop={true}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              1: {
                slidesPerView: 2,
                spaceBetween: 10,
              },
              640: {
                slidesPerView: 3,
                spaceBetween: 10,
              },
              780: {
                slidesPerView: 4,
                spaceBetween: 10,
              },
            }}
          >
            {products?.map((product: IProduct) => (
              <SwiperSlide key={product?._id}>
                <ProductCard product={product} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
