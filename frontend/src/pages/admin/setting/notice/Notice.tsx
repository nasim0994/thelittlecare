import { useEffect, useState } from "react";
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
  useAddNoticeMutation,
  useGetNoticeQuery,
  useUpdateNoticeMutation,
} from "@/redux/features/notice/noticeApi";

export default function Notice() {
  const form = useForm();
  const [image, setImage] = useState<File | null>(null);
  const [active, setActive] = useState(false);

  const { data } = useGetNoticeQuery({});
  const notice = data?.data;
  const id = notice?._id;

  useEffect(() => {
    if (notice) {
      form.reset({
        link: notice.link,
      });
      setActive(notice?.isActive);
    }
  }, [notice, form]);

  const [addNotice, { isLoading: aLoading }] = useAddNoticeMutation();
  const [updateNotice, { isLoading: uLoading }] = useUpdateNoticeMutation();

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const newData = {
      link: data.link,
      isActive: active,
    };

    const formData = new FormData();
    formData.append("image", image as Blob);
    formData.append("data", JSON.stringify(newData));

    if (id) {
      const res = (await updateNotice({ id, data: formData })) as TResponse;
      if (res?.data?.success) {
        toast.success("Notice Update Success");
        setImage(null);
      } else {
        toast.error(res?.error?.data?.message || "something went wrong!");
        console.log(res);
      }
    } else {
      if (!image) return toast.error("Image is required");

      const res = (await addNotice(formData)) as TResponse;
      if (res?.data?.success) {
        toast.success("Notice Add Success");
        setImage(null);
      } else {
        toast.error(res?.error?.data?.message || "something went wrong!");
        console.log(res);
      }
    }
  };

  return (
    <section className="bg-base-100 shadow rounded">
      <div className="p-4 border-b text-neutral font-medium flex justify-between items-center">
        <h3>Popup Notice</h3>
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
                <label>Image *</label>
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

          {notice?.image && !image && (
            <div className="w-44 md:w-[250px] relative">
              <img
                src={`${import.meta.env.VITE_BACKEND_URL}/${notice?.image}`}
                alt="notice"
                className="w-full object-cover rounded mb-4"
              />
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

          <FormField
            control={form.control}
            name="link"
            render={({ field }) => (
              <FormItem>
                <label>Link *</label>
                <FormControl>
                  <Input type="text" {...field} value={field.value || ""} />
                </FormControl>
                <FormMessage className="text-xs font-light" />
              </FormItem>
            )}
          />

          <div className="flex items-center gap-2">
            <label>Active *</label>
            <label className="relative inline-flex cursor-pointer items-center">
              <input
                checked={active}
                type="checkbox"
                value={active ? "true" : "false"}
                className="peer sr-only"
                onChange={() => setActive(!active)}
              />
              <div className="peer h-[23px] w-11 rounded-full bg-gray-200 after:absolute after:start-[1px] after:top-[1.5px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-primary peer-checked:after:translate-x-full peer-checked:after:border-white rtl:peer-checked:after:-translate-x-full"></div>
            </label>
          </div>

          <Button
            disabled={aLoading || uLoading}
            type="submit"
            className="w-max"
          >
            {aLoading || uLoading ? "Loading..." : "Save"}
          </Button>
        </form>
      </Form>
    </section>
  );
}
