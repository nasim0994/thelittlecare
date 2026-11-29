export default function BannerSkeleton({ count = 1 }: { count?: number }) {
  // count অনুযায়ী একটি অ্যারে তৈরি করছি লুপ চালানোর জন্য
  const skeletons = Array.from({ length: count });

  // যদি count ১ এর বেশি হয়, তাহলে আমরা গ্রিড লেআউট দেখাবো (যেমন ক্যাম্পেইন ব্যানারের জন্য)
  return (
    <div
      className={`w-full h-full gap-3 ${
        count > 1 ? "grid grid-cols-2" : "block"
      }`}
    >
      {skeletons.map((_, index) => (
        <div
          key={index}
          className="w-full h-full min-h-[250px] lg:min-h-0 animate-pulse flex flex-col justify-between p-4 relative bg-gray-200 rounded-2xl overflow-hidden"
        >
          {/* Shimmer Effect Background Layer */}
          <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          {/* Fake Text/Content (Optional) */}
          <div className="space-y-3 max-w-[300px] mt-4 z-10">
            <div className="h-6 bg-gray-300 rounded-md w-3/4"></div>
            <div className="h-4 bg-gray-300 rounded-md w-1/2"></div>
          </div>

          {/* Fake Pagination Dots (শুধু মেইন ব্যানারের জন্য দেখাবে, যখন count = 1) */}
          {count === 1 && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 p-1 px-2.5 rounded-full border border-gray-300 z-10">
              <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
