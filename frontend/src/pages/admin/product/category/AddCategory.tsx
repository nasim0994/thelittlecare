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
import { useAddCategoryMutation } from "@/redux/features/category/categoryApi";
import { useState } from "react";
import ImageUploader from "@/components/shared/ImageUploader/ImageUploader";
import { Textarea } from "@/components/ui/textarea";

export default function AddCategory() {
  const navigate = useNavigate();
  const form = useForm();
  const [icon, setIcon] = useState<File | null>(null);
  const [image, setImage] = useState<File | null>(null);
  const [isFeatured, setIsFeatured] = useState(false);

  const [addCategory, { isLoading }] = useAddCategoryMutation();

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const newData = {
      ...data,
      order: Number(data.order),
      isFeatured,
    };

    if (isFeatured && !image) return toast.error("Image is required!");
    if (!icon) return toast.error("Icon is required!");

    const formData = new FormData();
    formData.append("data", JSON.stringify(newData));
    if (image) formData.append("image", image);
    if (icon) formData.append("icon", icon);

    const res = (await addCategory(formData)) as TResponse;
    if (res?.data?.success) {
      form.reset();
      toast.success(res?.data?.message || "Category added successfully!");
      navigate("/admin/product/category/all");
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
        <h2 className="font-medium">Add Category</h2>
        <div>
          <Link to="/admin/product/category/all" className="primary_btn">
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
              name="name"
              render={({ field }) => (
                <FormItem>
                  <label>Name *</label>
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

            <FormField
              control={form.control}
              name="order"
              render={({ field }) => (
                <FormItem>
                  <label>Order *</label>
                  <FormControl>
                    <Input type="number" {...field} value={field.value || ""} />
                  </FormControl>
                  <FormMessage className="text-xs font-light" />
                </FormItem>
              )}
            />

            <ImageUploader
              label="Icon"
              value={icon}
              onChange={setIcon}
              maxSize={1}
              labelSmall="Size: 56px X 56px, Max: 1MB"
            />

            <div className="rounded border border-border p-4">
              <label className="text-sm">Featured Category</label>
              <div className="mt-2">
                <div className="flex items-center gap-2">
                  <label>Status:</label>
                  <label className="relative inline-flex cursor-pointer items-center">
                    <input
                      onChange={() => setIsFeatured(!isFeatured)}
                      type="checkbox"
                      checked={isFeatured}
                      className="peer sr-only"
                    />
                    <div className="peer h-[23px] w-11 rounded-full bg-gray-200 after:absolute after:start-[1px] after:top-[1.5px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-primary peer-checked:after:translate-x-full peer-checked:after:border-white rtl:peer-checked:after:-translate-x-full"></div>
                  </label>
                </div>
              </div>
            </div>

            {isFeatured && (
              <>
                <FormField
                  control={form.control}
                  name="shortDescription"
                  render={({ field }) => (
                    <FormItem>
                      <label>Short Description</label>
                      <FormControl>
                        <Textarea {...field} value={field.value || ""} />
                      </FormControl>
                      <FormMessage className="text-xs font-light" />
                    </FormItem>
                  )}
                />
                <ImageUploader
                  label="Banner Image"
                  value={image}
                  onChange={setImage}
                  maxSize={1}
                  labelSmall="Max: 1MB"
                />
              </>
            )}

            <div className="mt-3">
              <Button disabled={isLoading}>
                {isLoading ? "Loading..." : "Add Category"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
}
