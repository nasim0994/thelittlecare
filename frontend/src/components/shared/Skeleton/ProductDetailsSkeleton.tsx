export default function ProductDetailsSkeleton() {
  return (
    <div className="container grid grid-cols-1 md:grid-cols-2 gap-10 py-5">
      {/* Left Image Skeleton */}
      <div className="w-full h-[550px] bg-gray-200 rounded-xl"></div>

      {/* Right Side */}
      <div className="space-y-6">
        {/* Category */}
        <div className="h-5 w-24 bg-gray-200 rounded"></div>

        {/* Title */}
        <div className="h-7 w-3/4 bg-gray-200 rounded"></div>

        {/* Price */}
        <div className="h-6 w-32 bg-gray-200 rounded"></div>

        {/* Availability */}
        <div className="h-5 w-40 bg-gray-200 rounded"></div>

        {/* Increment Button */}
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 bg-gray-200 rounded"></div>
          <div className="h-10 w-10 bg-gray-200 rounded"></div>
          <div className="h-10 w-10 bg-gray-200 rounded"></div>
        </div>

        {/* Add to Cart + Buy Now */}
        <div className="flex gap-4">
          <div className="h-12 w-40 bg-gray-200 rounded-lg"></div>
          <div className="h-12 w-40 bg-gray-200 rounded-lg"></div>
        </div>

        {/* Contact Us */}
        <div className="w-full h-12 bg-gray-200 rounded-lg"></div>
        <div className="w-full h-12 bg-gray-200 rounded-lg"></div>

        {/* Delivery Info */}
        <div className="space-y-3 pt-4">
          <div className="h-5 w-3/4 bg-gray-200 rounded"></div>
          <div className="h-5 w-2/3 bg-gray-200 rounded"></div>
        </div>
      </div>
    </div>
  );
}
