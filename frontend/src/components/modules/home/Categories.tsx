import type { ICategory } from "@/interface/categoryInterface";
import { useGetAllCategoryQuery } from "@/redux/features/category/categoryApi";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export default function Categories() {
  const { data } = useGetAllCategoryQuery({});
  const categories = data?.data || [];

  if (!categories?.length) return null;

  return (
    <section className="py-5">
      <div className="container">
        <h3 className="text-xl sm:text-2xl font-medium text-neutral">
          Shop by <span className="text-primary">Category</span>
        </h3>

        <div className="mt-4 md:grid  md:grid-cols-6 lg:grid-cols-8 gap-3 hidden">
          {categories?.map((category: ICategory) => (
            <Link
              to={`/products?category=${category?.slug}`}
              key={category?._id}
              className="bg-primary/5 rounded flex flex-col justify-center items-center gap-2 hover:bg-primary/10 duration-300 hover:shadow py-4"
            >
              <img
                src={import.meta.env.VITE_BACKEND_URL + category?.icon}
                alt={category?.name}
                className="w-14 mx-auto"
              />
              <h3 className="text-center">{category?.name}</h3>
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
                slidesPerView: 2.5,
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
            {categories?.map((category: ICategory) => (
              <SwiperSlide key={category?._id}>
                <Link
                  to={`/products?category=${category?.slug}`}
                  key={category?._id}
                  className="bg-primary/5 rounded flex flex-col justify-center items-center gap-2 h-36 hover:bg-primary/10 duration-300 hover:shadow"
                >
                  <img
                    src={import.meta.env.VITE_BACKEND_URL + category?.icon}
                    alt={category?.name}
                    className="w-11 mx-auto"
                  />
                  <h3 className="text-center">{category?.name}</h3>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
