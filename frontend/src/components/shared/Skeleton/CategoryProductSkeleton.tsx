export default function ProductSectionSkeleton({
  cardsCount = 4,
}: {
  cardsCount?: number;
}) {
  const skeletonCards = Array.from({ length: cardsCount });

  return (
    <section className="py-6 container px-3 sm:px-0 select-none animate-pulse">
      {/* --- Section Header Skeleton --- */}
      <div className="flex justify-between items-center mb-6">
        {/* Category Title */}
        <div className="h-7 bg-gray-200 rounded-md w-48 sm:w-64 relative overflow-hidden">
          <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>

        {/* 'SEE ALL' Button */}
        <div className="h-8 bg-gray-200 rounded-md w-20 relative overflow-hidden">
          <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>
      </div>

      {/* --- Product Grid Skeleton --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {skeletonCards.map((_, index) => (
          <div
            key={index}
            className="border border-gray-100 rounded-xl overflow-hidden bg-white flex flex-col h-full relative"
          >
            {/* Shimmer effect background across the card elements */}
            <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent z-10 pointer-events-none" />

            {/* 1. Product Image Area */}
            <div className="w-full aspect-[4/5] bg-gray-200 relative">
              {/* Optional: Fake Discount/Badge Tag on top left */}
              <div className="absolute top-2 left-2 h-5 w-10 bg-gray-300 rounded-sm"></div>
            </div>

            {/* Content Area */}
            <div className="p-4 flex flex-col flex-grow items-center text-center space-y-3">
              {/* 2. Product Title */}
              <div className="h-4 bg-gray-200 rounded-md w-5/6"></div>
              <div className="h-4 bg-gray-200 rounded-md w-2/3 sm:hidden lg:block"></div>{" "}
              {/* Second line for longer text */}
              {/* 3. Price Tag (Current Price & Old Price) */}
              <div className="flex items-center justify-center gap-3 w-full pt-1">
                <div className="h-5 bg-gray-200 rounded-md w-16"></div>{" "}
                {/* Current Price */}
                <div className="h-4 bg-gray-200 rounded-md w-12"></div>{" "}
                {/* Old Price */}
              </div>
            </div>

            {/* 4. 'BUY NOW' Button Area */}
            <div className="w-full h-11 bg-gray-200 mt-auto"></div>
          </div>
        ))}
      </div>
    </section>
  );
}
