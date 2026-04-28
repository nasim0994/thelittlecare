import { useState } from "react";
import { toast } from "react-hot-toast";
import { Form } from "@/components/ui/form";
import { type FieldValues, type SubmitHandler, useForm } from "react-hook-form";
import type { TResponse } from "@/interface/globalInterface";
import { Button } from "@/components/ui/button";
import {
  useAddLogoMutation,
  useGetLogosQuery,
  useUpdateLogoMutation,
} from "@/redux/features/logo/logoApi";
import ImageUploader from "@/components/shared/ImageUploader/ImageUploader";

export default function Logo() {
  const [logo, setLogo] = useState<File | null>(null);
  const [logoLight, setLogoLight] = useState<File | null>(null);
  const form = useForm();

  const { data } = useGetLogosQuery({});
  const logoData = data?.data;
  const id = logoData?._id;

  const [addLogo, { isLoading: aLoading }] = useAddLogoMutation();
  const [updateLogo, { isLoading: uLoading }] = useUpdateLogoMutation();

  const onSubmit: SubmitHandler<FieldValues> = async () => {
    const formData = new FormData();
    formData.append("logo", logo as Blob);
    if (logoLight) formData.append("logoLight", logoLight as Blob);

    if (id) {
      const res = (await updateLogo({ id, formData })) as TResponse;
      if (res?.data?.success) {
        toast.success("Logo Update Success");
        setLogo(null);
        setLogoLight(null);
      } else {
        toast.error(res?.error?.data?.message || "something went wrong!");
        console.log(res);
      }
    } else {
      const res = (await addLogo(formData)) as TResponse;
      if (res?.data?.success) {
        toast.success("Logo Add Success");
        setLogo(null);
        setLogoLight(null);
      } else {
        toast.error(res?.error?.data?.message || "something went wrong!");
        console.log(res);
      }
    }
  };

  return (
    <section className="bg-base-100 shadow rounded">
      <div className="p-4 border-b text-neutral font-medium flex justify-between items-center">
        <h3>Logo Setting</h3>
      </div>

      <Form {...form}>
        <form
          className="flex flex-col gap-2 p-4 form_group"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <ImageUploader
            label="Logo *"
            value={logo}
            onChange={setLogo}
            maxSize={1}
            labelSmall="(Size: 176px * 56px, Max: 1MB)"
            existImage={logoData?.logo}
          />

          <ImageUploader
            label="Logo Light"
            value={logoLight}
            onChange={setLogoLight}
            maxSize={1}
            labelSmall="(Size: 176px * 56px, Max: 1MB)"
            existImage={logoData?.logoLight}
          />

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
