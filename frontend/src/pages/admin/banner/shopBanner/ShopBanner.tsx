import { useState } from "react";
import { toast } from "react-hot-toast";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { type FieldValues, type SubmitHandler, useForm } from "react-hook-form";
import type { TResponse } from "@/interface/globalInterface";
import { Button } from "@/components/ui/button";
import { AiOutlineDelete } from "react-icons/ai";
import {
  useAddShopBannerMutation,
  useDeleteShopBannerMutation,
  useGetShopBannerQuery,
  useUpdateShopBannerMutation,
} from "@/redux/features/shopBanner/shopBannerApi";

export default function ShopBanner() {
  const [image, setImage] = useState<File | null>(null);
  const form = useForm();

  const { data } = useGetShopBannerQuery({});
  const banner = data?.data;
  const id = banner?._id;

  const [addShopBanner, { isLoading: aLoading }] = useAddShopBannerMutation();
  const [updateShopBanner, { isLoading: uLoading }] =
    useUpdateShopBannerMutation();

  const onSubmit: SubmitHandler<FieldValues> = async () => {
    const formData = new FormData();
    formData.append("image", image as Blob);

    if (id) {
      const res = (await updateShopBanner({ id, data: formData })) as TResponse;
      if (res?.data?.success) {
        toast.success("Banner Update Success");
        setImage(null);
      } else {
        toast.error(res?.error?.data?.message || "something went wrong!");
        console.log(res);
      }
    } else {
      const res = (await addShopBanner(formData)) as TResponse;
      if (res?.data?.success) {
        toast.success("Banner Add Success");
        setImage(null);
      } else {
        toast.error(res?.error?.data?.message || "something went wrong!");
        console.log(res);
      }
    }
  };

  const [deleteShopBanner] = useDeleteShopBannerMutation();
  const handleDelete = async (id: string) => {
    const isConfirm = window.confirm(
      "Are you sure you want to delete this Banner?"
    );
    if (isConfirm) {
      const res = (await deleteShopBanner(id)) as TResponse;
      if (res?.data?.success) {
        toast.success(res?.data?.message || "Banner deleted successfully!");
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
    <section className="bg-base-100 shadow rounded">
      <div className="p-4 border-b text-neutral font-medium flex justify-between items-center">
        <h3>Shop Banner</h3>
      </div>

      <Form {...form}>
        <form
          className="flex flex-col gap-2 p-4 form_group"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FormField
            control={form.control}
            name="image"
            render={({ field }) => (
              <FormItem>
                <label>
                  Image <small>(size: 700px * 240px)</small>
                </label>
                <FormControl>
                  <Input
                    type="file"
                    {...field}
                    value={field.value || ""}
                    onChange={(e) => {
                      if (
                        e.target.files &&
                        e.target.files[0].size > 1024 * 1024
                      ) {
                        toast.error("File size must be less than 1MB");
                        return;
                      }

                      setImage(e.target.files?.[0] as File);
                    }}
                  />
                </FormControl>
                <FormMessage className="text-xs font-light" />
              </FormItem>
            )}
          />

          {banner?.image && !image && (
            <div className="w-44 md:w-[250px] relative">
              <img
                src={`${import.meta.env.VITE_BACKEND_URL}/${banner?.image}`}
                alt="banner"
                className="w-full object-cover rounded mb-4"
              />

              <div
                onClick={() => handleDelete(banner?._id)}
                className="absolute top-0 right-0 z-10 bg-base-100 w-8 h-8 rounded-full flex justify-center items-center"
              >
                <AiOutlineDelete className="cursor-pointer text-red-500 text-xl opacity-80 hover:opacity-100 duration-300" />
              </div>
            </div>
          )}

          {image && (
            <div className="w-44 md:w-[250px] relative">
              <img
                src={URL.createObjectURL(image)}
                alt="logo"
                className="w-full object-cover rounded mb-4"
              />

              <div
                onClick={() => setImage(null)}
                className="absolute top-0 right-0"
              >
                <AiOutlineDelete className="cursor-pointer text-red-500 text-xl opacity-50 hover:opacity-100 duration-300" />
              </div>
            </div>
          )}

          <Button
            disabled={aLoading || uLoading}
            type="submit"
            className="w-max mt-2"
          >
            {aLoading || uLoading ? "Loading..." : "Submit"}
          </Button>
        </form>
      </Form>
    </section>
  );
}
