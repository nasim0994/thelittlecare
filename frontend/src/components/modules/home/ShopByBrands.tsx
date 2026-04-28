import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { useGetAllBrandQuery } from "@/redux/features/brand/brandApi";
import type { IBrand } from "@/interface/brandInterface";

export default function ShopByBrands() {
  const { data } = useGetAllBrandQuery({});
  const brands = data?.data || [];

  return (
    <section className="py-5">
      <div className="container">
        <h3 className="text-xl sm:text-2xl font-medium text-neutral">
          Shop by <span className="text-primary">Brand</span>
        </h3>

        <div className="mt-4 md:grid md:grid-cols-5 lg:grid-cols-6 gap-3 hidden">
          {brands?.map((brand: IBrand) => (
            <Link
              to={`/product?brand=${brand?.slug}`}
              key={brand?._id}
              className="bg-primary/5 rounded flex flex-col justify-center items-center gap-2 h-48 hover:bg-primary/10 duration-300 hover:shadow"
            >
              <img
                src={import.meta.env.VITE_BACKEND_URL + brand?.image}
                alt={brand?.name}
                className="w-14 mx-auto"
              />
              <h3 className="text-center">{brand?.name}</h3>
            </Link>
          ))}
        </div>

        <div className="mt-4 md:hidden">
          <Swiper
            pagination={true}
            modules={[Autoplay]}
            loop={true}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              1: {
                slidesPerView: 2,
                spaceBetween: 8,
              },
              500: {
                slidesPerView: 3,
                spaceBetween: 8,
              },
              640: {
                slidesPerView: 4,
                spaceBetween: 8,
              },
            }}
          >
            {brands?.map((brand: IBrand) => (
              <SwiperSlide key={brand?._id}>
                <Link
                  to={`/product?category=${brand?.slug}`}
                  key={brand?._id}
                  className="bg-primary/5 rounded flex flex-col justify-center items-center gap-2 h-40 hover:bg-primary/10 duration-300 hover:shadow"
                >
                  <img
                    src={import.meta.env.VITE_BACKEND_URL + brand?.image}
                    alt={brand?.name}
                    className="w-12 mx-auto"
                  />
                  <h3 className="text-center">{brand?.name}</h3>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
