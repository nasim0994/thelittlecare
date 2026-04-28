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
  useGetCampaignBannerByIdQuery,
  useUpdateCampaignBannerMutation,
} from "@/redux/features/campaignBanner/campaignBannerApi";

export default function EditCampaignBanner() {
  const { id } = useParams();
  const navigate = useNavigate();
  const form = useForm();
  const [image, setImage] = useState<File | null>(null);

  const { data } = useGetCampaignBannerByIdQuery(id);
  const banner = data?.data;

  useEffect(() => {
    if (banner) {
      form.reset({ ...banner });
    }
  }, [banner, form]);

  const [updateCampaignBanner, { isLoading }] =
    useUpdateCampaignBannerMutation();

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const newData = {
      ...data,
      order: Number(data.order),
    };

    const formData = new FormData();
    formData.append("data", JSON.stringify(newData));
    if (image) formData.append("image", image);

    const res = (await updateCampaignBanner({
      id,
      data: formData,
    })) as TResponse;
    if (res?.data?.success) {
      form.reset();

      toast.success(res?.data?.message || "Banner update successfully!");
      navigate("/admin/banner/campaign/all");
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
        <h2 className="font-medium">Edit Banner</h2>
        <div>
          <Link to="/admin/banner/campaign/all" className="primary_btn">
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
              name="link"
              render={({ field }) => (
                <FormItem>
                  <label>Link</label>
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
                  <label>Order</label>
                  <FormControl>
                    <Input type="number" {...field} value={field.value || ""} />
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
              existImage={banner?.image}
              labelSmall="Size: 700px * 240px"
            />

            <div className="mt-3">
              <Button disabled={isLoading}>
                {isLoading ? "Loading..." : "Edit Banner"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
}
