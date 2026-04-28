import Spinner from "@/components/shared/Spinner";
import { useGetPagesByIdQuery } from "@/redux/features/pages/pagesApi";
import { useParams } from "react-router-dom";
import parse from "html-react-parser";
import NotFound from "./NotFound";
import usePageView from "@/hooks/usePageView";

export default function CustomPage() {
  const { slug } = useParams();
  usePageView(slug || "Custom Page");
  window.scrollTo(0, 0);
  const { data, isLoading, isError } = useGetPagesByIdQuery(slug);
  const page = data?.data;

  if (isLoading) return <Spinner />;
  if (isError || !page) return <NotFound />;

  return (
    <section className="py-5">
      <div className="container">
        <h2 className="text-2xl font-semibold">{page?.title}</h2>
        <div className="mt-2">{page?.content && parse(page?.content)}</div>
      </div>
    </section>
  );
}
