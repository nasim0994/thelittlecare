import { useGetShopBannerQuery } from "@/redux/features/shopBanner/shopBannerApi";
import { Link } from "react-router-dom";

export default function ShopBanner() {
  const { data } = useGetShopBannerQuery({});
  const banner = data?.data || {};

  if (!banner?.image) return null;

  return (
    <section className="py-5">
      <div className="container">
        <Link to="/" className="flex justify-center items-center">
          <img
            src={import.meta.env.VITE_BACKEND_URL + banner?.image}
            alt="banner"
            className="rounded h-40 sm:h-60 object-cover"
          />
        </Link>
      </div>
    </section>
  );
}
