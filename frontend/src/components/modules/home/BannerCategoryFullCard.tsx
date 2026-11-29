import type { ICategory } from "@/interface/categoryInterface";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function BannerCategoryFullCard({ cat }: { cat: ICategory }) {
  return (
    <Link
      to={`/products?category=${cat?.slug}`}
      className={
        "group relative aspect-[6/3] sm:aspect-[6/2] overflow-hidden rounded-xl"
      }
    >
      <img
        src={import.meta.env.VITE_BACKEND_URL + cat?.image}
        alt={cat?.name || cat?.name}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />

      <div className="relative z-10 flex h-full w-full items-center justify-center">
        <div className="px-6 text-center">
          {cat?.shortDescription && (
            <p className="mx-auto max-w-md text-center text-base text-white md:text-lg">
              {cat?.shortDescription.slice(0, 100)}
            </p>
          )}

          <h3 className="mt-3 text-2xl font-semibold text-white drop-shadow-2xl md:text-5xl">
            {cat?.name || cat?.name}
          </h3>

          <span className="relative mt-3 sm:mt-5 inline-flex h-6 items-center text-sm leading-none text-white/90 md:text-base">
            <span className="absolute right-0 flex items-center transition-transform duration-300 group-hover:translate-x-1">
              <ArrowRight className="h-6 w-6" />
            </span>

            <span className="mt-1 absolute inset-y-0 left-0 right-6 overflow-hidden">
              Shop Now
            </span>

            <span className="invisible inline-flex select-none items-center gap-2 whitespace-nowrap text-lg">
              Shop Now <ArrowRight className="h-6 w-6" />
            </span>
          </span>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 rounded-2xl ring-0 ring-white/0 transition-all duration-300 group-hover:ring-2 group-hover:ring-white/30" />
    </Link>
  );
}
