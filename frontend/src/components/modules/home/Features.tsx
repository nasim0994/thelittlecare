import type { IFeature } from "@/interface/featureInterface";
import { useGetAllFeatureQuery } from "@/redux/features/feature/featureApi";

export default function Features() {
  const { data } = useGetAllFeatureQuery({});
  const features = data?.data || [];

  if (features.length === 0) return null;

  return (
    <section className="py-5 hidden md:block">
      <div className="container">
        <div className="border rounded-xl bg-gray-100 p-4 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {features?.map((feature: IFeature) => (
            <div className="flex items-center justify-center gap-2">
              <img
                src={`${import.meta.env.VITE_BACKEND_URL}/${feature.image}`}
                alt={feature.title}
                className="w-8 h-8 object-cover"
              />
              <div>
                <h3 className="font-medium text-neutral">{feature.title}</h3>
                <p className="text-xs text-gray-500">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
