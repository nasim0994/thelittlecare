import Spinner from "@/components/shared/Spinner";
import usePageView from "@/hooks/usePageView";
import { useGetAboutQuery } from "@/redux/features/about/aboutApi";
import parse from "html-react-parser";

export default function AboutUs() {
  usePageView("About Us");
  window.scrollTo(0, 0);
  const { data, isLoading } = useGetAboutQuery({});
  const about = data?.data;

  if (isLoading) return <Spinner />;

  return (
    <section className="py-5">
      <div className="container">
        <h2 className="text-3xl font-semibold text-primary">{about?.title}</h2>
        <div className="mt-2">
          {about?.description && parse(about?.description)}
        </div>
      </div>
    </section>
  );
}
