import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { useGetAllCampaignBannerQuery } from "@/redux/features/campaignBanner/campaignBannerApi";
import type { IBanner } from "@/interface/bannerInterface";
import { Link } from "react-router-dom";

export default function CampaignBanners() {
  const { data } = useGetAllCampaignBannerQuery({});
  const banners = data?.data || [];

  if (!banners?.length) return null;

  return (
    <section className="py-5">
      <div className="container">
        <Swiper
          navigation={true}
          modules={[Autoplay, Navigation]}
          loop={true}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 10,
            },
          }}
        >
          {banners?.map((banner: IBanner) => (
            <SwiperSlide key={banner?._id}>
              <Link to={banner?.link}>
                <img
                  src={import.meta.env.VITE_BACKEND_URL + banner?.image}
                  alt="banner"
                  className="w-full h-40 sm:h-60 object-cover rounded"
                />
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
