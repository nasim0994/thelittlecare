import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { Link } from "react-router-dom";
import type { IBanner } from "@/interface/bannerInterface";
import { useGetAllBannerQuery } from "@/redux/features/banner/bannerApi";
import BannerSkeleton from "@/components/shared/Skeleton/BannerSkeleton";
import { useGetAllCampaignBannerQuery } from "@/redux/features/campaignBanner/campaignBannerApi";

export default function Banner() {
  const { data, isLoading } = useGetAllBannerQuery({});
  const banners = data?.data || [];

  const { data: cBanner } = useGetAllCampaignBannerQuery({});
  const cBanners = cBanner?.data || [];

  let content = null;
  if (isLoading) return (content = <BannerSkeleton />);

  if (!isLoading) {
    content = banners?.map((banner: IBanner) => (
      <SwiperSlide key={banner._id}>
        <Link to={banner?.link}>
          <img
            src={`${import.meta.env.VITE_BACKEND_URL}/${banner?.image}`}
            alt="banner"
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </Link>
      </SwiperSlide>
    ));
  }

  return (
    <section className="py-3">
      <div className="container">
        <div className="grid gap-3 lg:grid-cols-3 grid-cols-1">
          <div
            className={`relative ${
              !cBanners?.length
                ? "lg:col-span-3 lg:h-[500px]"
                : "lg:col-span-2 lg:h-[400px]"
            }`}
          >
            <Swiper
              pagination={true}
              modules={[Pagination, Autoplay]}
              loop={true}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              className="mySwiper h-full w-full overflow-hidden rounded-2xl"
            >
              {content}
            </Swiper>
          </div>

          <div className="grid grid-cols-2 gap-1 sm:gap-3">
            {cBanners?.map((banner: IBanner) => (
              <Link to={banner?.link} key={banner?._id}>
                <img
                  src={`${import.meta.env.VITE_BACKEND_URL}/${banner?.image}`}
                  alt="Banner"
                  className="h-full w-full rounded-xl object-cover"
                  loading="lazy"
                />
              </Link>
            )) || <BannerSkeleton />}
          </div>
        </div>
      </div>
    </section>
  );
}
