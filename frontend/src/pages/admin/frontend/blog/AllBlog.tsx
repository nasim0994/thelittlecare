import { AiOutlineDelete } from "react-icons/ai";
import { AiOutlineEdit } from "react-icons/ai";
import { Link } from "react-router";
import type { TResponse } from "@/interface/globalInterface";
import toast from "react-hot-toast";
import {
  useDeleteBlogMutation,
  useGetAllBlogsQuery,
} from "@/redux/features/blog/blogApi";
import type { IBlog } from "@/interface/blogInterface";
import BlogFeaturedToggle from "@/components/modules/admin/blog/BlogFeaturedToggle";
import { useState } from "react";
import PaginationWrap from "@/components/PaginationWrap/PaginationWrap";

export default function AllBlog() {
  const [limit, setLimit] = useState<undefined | string>("20");
  const [currentPage, setCurrentPage] = useState(1);

  const { data } = useGetAllBlogsQuery({ limit, page: currentPage });
  const blogs = data?.data || [];

  const [deleteBlog] = useDeleteBlogMutation();
  const handleDelete = async (id: string) => {
    const isConfirm = window.confirm(
      "Are you sure you want to delete this Blog?"
    );
    if (isConfirm) {
      const res = (await deleteBlog(id)) as TResponse;
      if (res?.data?.success) {
        toast.success(res?.data?.message || "Blog deleted successfully!");
      } else {
        toast.error(
          Array.isArray(res?.error?.data?.error) &&
            res?.error?.data?.error.length > 0
            ? `${res?.error?.data?.error[0]?.path || ""} ${
                res?.error?.data?.error[0]?.message || ""
              }`.trim()
            : res?.error?.data?.message || "Something went wrong!"
        );
        console.log(res);
      }
    }
  };

  return (
    <section>
      <div className="bg-base-100 p-2 border border-border rounded shadow flex justify-between items-center">
        <h2 className="font-medium text-neutral">All Blogs</h2>
        <div>
          <Link to="/admin/frontend/blog/add" className="primary_btn">
            Add Blog
          </Link>
        </div>
      </div>

      <div className="mt-1 bg-base-100 border border-border rounded-lg shadow text-neutral">
        <div className="relative overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>SL</th>
                <th>Image</th>
                <th>Name</th>
                <th>Featured</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {blogs?.map((blog: IBlog, i: number) => (
                <tr key={blog?._id}>
                  <td>{i + 1}</td>
                  <td>
                    <img
                      src={`${import.meta.env.VITE_BACKEND_URL}/${blog?.image}`}
                      alt={blog?.slug}
                      className="w-10 h-10 object-cover rounded-full"
                    />
                  </td>
                  <td>{blog?.title}</td>
                  <td>
                    <BlogFeaturedToggle blog={blog} />{" "}
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                      <Link to={`/admin/frontend/blog/edit/${blog?._id}`}>
                        <AiOutlineEdit />
                      </Link>
                      <button onClick={() => handleDelete(blog?._id)}>
                        <AiOutlineDelete />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <PaginationWrap
        limit={limit}
        setLimit={setLimit}
        meta={data?.meta}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </section>
  );
}
