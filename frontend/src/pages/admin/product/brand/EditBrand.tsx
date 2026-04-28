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
import {
  useGetBrandByIdQuery,
  useUpdateBrandMutation,
} from "@/redux/features/brand/brandApi";

export default function EditBrand() {
  const { id } = useParams();
  const navigate = useNavigate();
  const form = useForm();
  const [image, setImage] = useState<File | null>(null);

  const { data } = useGetBrandByIdQuery(id);
  const brand = data?.data;

  useEffect(() => {
    if (brand) {
      form.reset({ ...brand });
    }
  }, [brand, form]);

  const [updateBrand, { isLoading }] = useUpdateBrandMutation();

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const formData = new FormData();
    formData.append("data", JSON.stringify(data));
    if (image) formData.append("image", image);

    const res = (await updateBrand({ id, data: formData })) as TResponse;
    if (res?.data?.success) {
      form.reset();

      toast.success(res?.data?.message || "Brand update successfully!");
      navigate("/admin/product/brand/all");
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
        <h2 className="font-medium">Edit Brand</h2>
        <div>
          <Link to="/admin/product/brand/all" className="primary_btn">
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
                  <label>Name</label>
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

            <ImageUploader
              label="Image *"
              value={image}
              onChange={setImage}
              maxSize={1}
              existImage={brand?.image}
            />

            <div className="mt-3">
              <Button disabled={isLoading}>
                {isLoading ? "Loading..." : "Edit Brand"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
}
