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
import { Link, useNavigate } from "react-router";
import type { TResponse } from "@/interface/globalInterface";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import ImageUploader from "@/components/shared/ImageUploader/ImageUploader";
import { useAddBlogMutation } from "@/redux/features/blog/blogApi";
import Details from "@/components/modules/admin/Product/Details";

export default function AddBlog() {
  const navigate = useNavigate();
  const form = useForm();
  const [image, setImage] = useState<File | null>(null);
  const [isActive, setIsActive] = useState(true);
  const [description, setDescription] = useState("");

  const [addBlog, { isLoading }] = useAddBlogMutation();

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const newData = {
      ...data,
      isActive,
      description,
    };

    if (!image) return toast.error("Image is required!");

    const formData = new FormData();
    formData.append("data", JSON.stringify(newData));
    formData.append("image", image);

    const res = (await addBlog(formData)) as TResponse;
    if (res?.data?.success) {
      form.reset();
      toast.success(res?.data?.message || "Blog added successfully!");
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
        <h2 className="font-medium">Add Blog</h2>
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
              label="Image"
              value={image}
              onChange={setImage}
              maxSize={1}
              labelSmall="Size:768*419 , Max: 1MB"
            />

            <Details details={description} setDetails={setDescription} />

            <div className="mt-3">
              <Button disabled={isLoading}>
                {isLoading ? "Loading..." : "Add Blog"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
}
