interface FeaturedProps {
  featured: boolean;
  setFeatured: (featured: boolean) => void;
}

export default function Featured({ featured, setFeatured }: FeaturedProps) {
  return (
    <div className="mt-6 rounded border border-border p-4">
      <label className="text-sm">Featured Product</label>
      <div className="mt-2">
        <div className="flex items-center gap-2">
          <label>Status:</label>
          <label className="relative inline-flex cursor-pointer items-center">
            <input
              onChange={() => setFeatured(!featured)}
              type="checkbox"
              checked={featured}
              className="peer sr-only"
            />
            <div className="peer h-[23px] w-11 rounded-full bg-gray-200 after:absolute after:start-[1px] after:top-[1.5px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-primary peer-checked:after:translate-x-full peer-checked:after:border-white rtl:peer-checked:after:-translate-x-full"></div>
          </label>
        </div>
      </div>
    </div>
  );
}
