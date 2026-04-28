import {
  useGetAllBlogsQuery,
  useGetBlogBySlugQuery,
} from "@/redux/features/blog/blogApi";
import { Link, useParams } from "react-router-dom";
import parser from "html-react-parser";
import type { IBlog } from "@/interface/blogInterface";
import Spinner from "@/components/shared/Spinner";
import usePageView from "@/hooks/usePageView";
import { useEffect } from "react";

export default function BlogDetails() {
  const { slug } = useParams();
  window.scrollTo(0, 0);
  usePageView("Blog Details");
  const { data, isLoading, isFetching } = useGetBlogBySlugQuery(slug);
  const blog = data?.data;

  const { data: allBlogsData } = useGetAllBlogsQuery({ limit: 10 });
  const blogs = allBlogsData?.data || [];

  // meta
  useEffect(() => {
    const setMeta = (name: string, content: string) => {
      if (!content) return;
      let tag = document.querySelector(`meta[name="${name}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("name", name);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };

    const description = blog?.description
      ? blog.description.replace(/<[^>]*>/g, "").slice(0, 160)
      : "";

    setMeta("description", description);
    setMeta("url", window.location.href);
    setMeta("title", blog?.title);
    setMeta("image", import.meta.env.VITE_BACKEND_URL + blog?.image);

    // og tags
    setMeta("og:title", blog?.title);
    setMeta("og:description", description);
    setMeta("og:url", window.location.href);
    setMeta("og:image", import.meta.env.VITE_BACKEND_URL + blog?.image);
  }, [blog]);

  if (isLoading || isFetching) return <Spinner />;

  return (
    <section className="py-5">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <img
              src={`${import.meta.env.VITE_BACKEND_URL}/${blog?.image}`}
              alt={blog?.slug}
              className="w-full md:w-[768px] md:h-[419px] mx-auto object-cover"
            />

            <h3 className="mt-4 text-xl font-semibold hover:text-primary">
              {blog?.title}
            </h3>

            <div className="mt-4">
              {blog?.description && parser(blog?.description)}
            </div>
          </div>

          <div>
            <h3>Recent Blog</h3>
            <div className="mt-3">
              {blogs.map((b: IBlog) => (
                <div key={b?._id} className="mb-3">
                  <Link to={`/blog/${b?.slug}`} className="flex items-center">
                    <img
                      src={`${import.meta.env.VITE_BACKEND_URL}/${b?.image}`}
                      alt={b?.slug}
                      className="w-16 h-14 object-cover mr-3"
                    />
                    <span className="hover:text-primary">{b?.title}</span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
