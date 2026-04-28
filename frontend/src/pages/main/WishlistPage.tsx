import WishlistProduct from "@/components/modules/wishlist/WishlistProduct";
import IHeart from "@/components/shared/icons/IHeart";
import usePageView from "@/hooks/usePageView";
import { clearWishlist } from "@/redux/features/wishlist/wishlistSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hook/hooks";
import { MdDeleteSweep } from "react-icons/md";
import { Link } from "react-router-dom";

export default function WishlistPage() {
  usePageView("Wishlist");
  window.scrollTo(0, 0);
  const dispatch = useAppDispatch();
  const { wishlists } = useAppSelector((state) => state.wishlist);

  return (
    <section className="py-5">
      <div className="container">
        {wishlists?.length > 0 ? (
          <div>
            <div className="flex items-center justify-between gap-4">
              <h2 className="mb-4 font-medium text-lg">My Wishlist</h2>
              <button
                onClick={() => dispatch(clearWishlist())}
                className="flex items-center gap-1 bg-red-500 text-base-100 hover:bg-red-600 duration-300 px-3 text-sm rounded py-1.5"
              >
                <MdDeleteSweep className="text-base" /> Clear Wishlist
              </button>
            </div>
            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-4">
              {wishlists.map((item) => (
                <WishlistProduct key={item?._id} productId={item?._id} />
              ))}
            </div>
          </div>
        ) : (
          <div className="h-[70vh] flex justify-center items-center flex-col gap-2">
            <IHeart width={50} height={50} />
            <h2 className="text-lg">Your wishlist is empty!</h2>
            <Link to="/products" className="primary_btn">
              Go back to shopping
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
