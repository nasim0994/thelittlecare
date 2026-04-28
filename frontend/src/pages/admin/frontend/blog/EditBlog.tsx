import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useForm, type FieldValues, type SubmitHandler } from "react-hook-form";
import { BsArrowLeft } from "react-icons/bs";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import type { TResponse } from "@/interface/globalInterface";
import ImageUploader from "@/components/shared/ImageUploader/ImageUploader";
import Details from "@/components/modules/admin/Product/Details";
import {
  useGetBlogByIdQuery,
  useUpdateBlogMutation,
} from "@/redux/features/blog/blogApi";

export default function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();
  const form = useForm();
  const [image, setImage] = useState<File | null>(null);
  const [isActive, setIsActive] = useState(true);
  const [description, setDescription] = useState("");

  const { data } = useGetBlogByIdQuery(id);
  const blog = data?.data;

  useEffect(() => {
    if (blog) {
      form.reset({ ...blog });
      setIsActive(blog?.isActive);
      setDescription(blog?.description || "");
    }
  }, [blog, form]);

  const [updateBlog, { isLoading }] = useUpdateBlogMutation();
  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const newData = {
      ...data,
      order: Number(data.order),
      isActive,
      description,
    };

    const formData = new FormData();
    formData.append("data", JSON.stringify(newData));
    if (image) formData.append("image", image);

    const res = (await updateBlog({ id, data: formData })) as TResponse;
    if (res?.data?.success) {
      form.reset();

      toast.success(res?.data?.message || "Blog update successfully!");
      navigate("/admin/frontend/blog/all");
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
  };

  return (
    <section>
      <div className="bg-base-100 p-2 rounded shadow-lg flex justify-between items-center">
        <h2 className="font-medium">Edit Blog</h2>
        <div>
          <Link to="/admin/frontend/blog/all" className="primary_btn">
            <BsArrowLeft /> Back
          </Link>
        </div>
      </div>

      <div className="bg-base-100 p-4 rounded shadow-lg mt-1">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-3"
          >
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <label>Title *</label>
                  <FormControl>
                    <Input
                      type="text"
                      {...field}
                      value={field.value || ""}
                      required
                    />
                  </FormControl>
                  <FormMessage className="text-xs font-light" />
                </FormItem>
              )}
            />

            <div className="rounded border border-border p-4">
              <label className="text-sm">Blog Status</label>
              <div className="mt-2">
                <div className="flex items-center gap-2">
                  <label>Status:</label>
                  <label className="relative inline-flex cursor-pointer items-center">
                    <input
                      onChange={() => setIsActive(!isActive)}
                      type="checkbox"
                      checked={isActive}
                      className="peer sr-only"
                    />
                    <div className="peer h-[23px] w-11 rounded-full bg-gray-200 after:absolute after:start-[1px] after:top-[1.5px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-primary peer-checked:after:translate-x-full peer-checked:after:border-white rtl:peer-checked:after:-translate-x-full"></div>
                  </label>
                </div>
              </div>
            </div>

            <ImageUploader
              label="Image *"
              value={image}
              onChange={setImage}
              maxSize={1}
              existImage={blog?.image}
            />

            <Details details={description} setDetails={setDescription} />

            <div className="mt-3">
              <Button disabled={isLoading}>
                {isLoading ? "Loading..." : "Edit Blog"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
}
