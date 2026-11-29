import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import type { IBanner } from "@/interface/bannerInterface";
import { useGetAllBannerQuery } from "@/redux/features/banner/bannerApi";
import BannerSkeleton from "@/components/shared/Skeleton/BannerSkeleton";
import { useGetAllCampaignBannerQuery } from "@/redux/features/campaignBanner/campaignBannerApi";

export default function Banner() {
  const { data, isLoading } = useGetAllBannerQuery({});
  const banners: IBanner[] = useMemo(() => data?.data || [], [data]);

  const { data: cBanner } = useGetAllCampaignBannerQuery({});
  const cBanners: IBanner[] = useMemo(() => cBanner?.data || [], [cBanner]);

  // Custom Slider State
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const autoPlayDelay = 5000;

  // Touch/Drag State Variables
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const isDragging = useRef<boolean>(false);
  const minSwipeDistance = 50; // সোয়াইপ বা ড্র্যাগ সফল হতে সর্বনিম্ন কত পিক্সেল মুভ করতে হবে

  // Memoized navigation functions
  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) =>
      prevIndex === banners.length - 1 ? 0 : prevIndex + 1,
    );
  }, [banners.length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? banners.length - 1 : prevIndex - 1,
    );
  }, [banners.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  // Custom Autoplay Logic
  useEffect(() => {
    if (banners.length <= 1 || isHovered) return;

    const interval = setInterval(nextSlide, autoPlayDelay);

    return () => clearInterval(interval);
  }, [nextSlide, banners.length, isHovered]);

  // Handle Swipe/Drag Action Calculation
  const handleSwipeAction = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;

    const distance = touchStartX.current - touchEndX.current;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    }
  };

  // --- MOBILE TOUCH EVENTS ---
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsHovered(true); // সোয়াইপ করার সময় অটো-প্লে পজ করবে
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    handleSwipeAction();
    // Reset values
    touchStartX.current = null;
    touchEndX.current = null;
    setIsHovered(false);
  };

  // --- DESKTOP MOUSE DRAG EVENTS ---
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault(); // ইমেজ ড্র্যাগিং ডিফল্ট বিহেভিয়ার বন্ধ করার জন্য
    setIsHovered(true);
    isDragging.current = true;
    touchStartX.current = e.clientX;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    touchEndX.current = e.clientX;
  };

  const handleMouseUp = () => {
    if (!isDragging.current) return;
    handleSwipeAction();
    // Reset values
    isDragging.current = false;
    touchStartX.current = null;
    touchEndX.current = null;
    setIsHovered(false);
  };

  const handleMouseLeaveContainer = () => {
    if (isDragging.current) {
      handleMouseUp();
    }
    setIsHovered(false);
  };

  // Main Banner Content Logic
  let mainContent = null;
  if (isLoading) {
    mainContent = <BannerSkeleton />;
  } else if (!isLoading && banners.length > 0) {
    mainContent = (
      <div
        className={`w-full h-full relative ${
          banners.length > 1 ? "cursor-grab active:cursor-grabbing" : ""
        }`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeaveContainer}
        // Touch events
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        // Mouse drag events
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
      >
        {/* Images with smooth opacity transition */}
        {banners.map((banner: IBanner, index: number) => (
          <div
            key={banner._id}
            className={`absolute top-0 left-0 w-full h-full transition-opacity duration-700 ease-in-out select-none ${
              index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <Link
              to={banner?.link}
              className="block h-full pointer-events-none"
            >
              {/* pointer-events-none দেওয়া হয়েছে যেন ইমেজের নিজস্ব ড্র্যাগ ইভেন্ট মাউস ড্র্যাগে বাধা না দেয় */}
              <img
                src={`${import.meta.env.VITE_BACKEND_URL}/${banner?.image}`}
                alt={`Banner ${index + 1}`}
                className="h-full w-full object-cover rounded-2xl select-none"
                loading={index === 0 ? "eager" : "lazy"}
                draggable="false" // ব্রাউজারের ডিফল্ট ইমেজ ড্র্যাগ বন্ধ করে
              />
            </Link>
            {/* লিঙ্কের ভেতরের এলিমেন্ট ক্লিক করার সুবিধা সচল রাখার জন্য অ্যাক্টিভ স্লাইডে পয়েন্টার এনেবল করা হলো */}
            {index === currentIndex && (
              <Link
                to={banner?.link}
                className="absolute inset-0 z-20"
                onClick={(e) => {
                  // যদি ইউজার ড্র্যাগ করে, তবে সেটাকে ক্লিক হিসেবে গণ্য করা হবে না
                  if (
                    touchEndX.current !== null &&
                    Math.abs((touchStartX.current || 0) - touchEndX.current) >
                      10
                  ) {
                    e.preventDefault();
                  }
                }}
              />
            )}
          </div>
        ))}

        {/* Custom Pagination Dots */}
        {banners.length > 1 && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-30">
            {banners.map((_, index) => (
              <button
                key={index}
                onClick={(e) => {
                  e.stopPropagation();
                  goToSlide(index);
                }}
                className={`transition-all duration-300 rounded-full ${
                  index === currentIndex
                    ? "w-2 h-2 bg-blue-500 scale-110"
                    : "w-1.5 h-1.5 bg-gray-600/60 hover:bg-gray-400"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    );
  } else {
    mainContent = (
      <div className="h-full flex items-center justify-center bg-gray-100 rounded-2xl">
        No banners available.
      </div>
    );
  }

  return (
    <section className="py-3">
      <div className="container px-3 sm:px-0">
        <div className="grid gap-3 lg:grid-cols-3 grid-cols-1">
          {/* Main Custom Slider Section */}
          <div
            className={`relative rounded-2xl ${
              !cBanners?.length
                ? "lg:col-span-3 lg:h-[500px]"
                : "lg:col-span-2 lg:h-[400px]"
            } h-[250px] sm:h-[350px] overflow-hidden`}
          >
            {mainContent}
          </div>
        </div>
      </div>
    </section>
  );
}
