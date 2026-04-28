import Pagination from "@/components/pagination/Pagination";
import usePageView from "@/hooks/usePageView";
import type { IBlog } from "@/interface/blogInterface";
import { useGetAllBlogsQuery } from "@/redux/features/blog/blogApi";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Blogs() {
  window.scrollTo(0, 0);
  usePageView("Blogs");
  const [currentPage, setCurrentPage] = useState(1);

  const { data } = useGetAllBlogsQuery({ limit: 12, page: currentPage });
  const blogs = data?.data || [];
  const meta = data?.meta;

  return (
    <section className="py-5">
      <div className="container min-h-[78vh] flex flex-col justify-between items-center">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {blogs.map((blog: IBlog) => (
            <div key={blog?._id}>
              <Link to={`/blog/${blog?.slug}`}>
                <img
                  src={`${import.meta.env.VITE_BACKEND_URL}/${blog?.image}`}
                  alt={blog?.slug}
                  className="w-full object-cover"
                />

                <h3 className="mt-2 text-xl font-semibold hover:text-primary">
                  {blog?.title}
                </h3>
              </Link>
            </div>
          ))}
        </div>

        {meta?.pages > 1 && (
          <Pagination
            pages={meta?.pages}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
          />
        )}
      </div>
    </section>
  );
}
