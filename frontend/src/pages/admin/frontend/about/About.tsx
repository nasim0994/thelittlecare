import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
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
import toast from "react-hot-toast";
import {
  useAddAboutMutation,
  useGetAboutQuery,
  useUpdateAboutMutation,
} from "@/redux/features/about/aboutApi";
const JoditEditor = lazy(() => import("jodit-react"));

export default function About() {
  const form = useForm();
  const editor = useRef(null);
  const [description, setDescription] = useState<string>("");

  const { data } = useGetAboutQuery({});
  const about = data?.data;
  const id = about?._id;

  useEffect(() => {
    if (about) {
      form.reset({
        title: about.title || "",
      });
      setDescription(about.description || "");
    }
  }, [about, form]);

  const [addAbout, { isLoading }] = useAddAboutMutation();
  const [updateAbout, { isLoading: uLoading }] = useUpdateAboutMutation();

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const newData = {
      title: data.title,
      description,
    };

    if (id) {
      const res = (await updateAbout({ id, data: newData })) as TResponse;
      if (res?.data?.success) {
        toast.success("About Update Success");
        form.reset();
      } else {
        toast.error(res?.error?.data?.message || "something went wrong!");
        console.log(res);
      }
    } else {
      const res = (await addAbout(newData)) as TResponse;
      if (res?.data?.success) {
        toast.success("About Add Success");
        form.reset();
      } else {
        toast.error(res?.error?.data?.message || "something went wrong!");
        console.log(res);
      }
    }
  };

  return (
    <section className="bg-base-100 shadow rounded">
      <div className="p-4 border-b text-neutral font-medium flex justify-between items-center">
        <h3>About Setting</h3>
      </div>

      <Form {...form}>
        <form
          className="flex flex-col gap-4 p-4 form_group"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <label>Title</label>
                <FormControl>
                  <Input type="text" {...field} value={field.value || ""} />
                </FormControl>
                <FormMessage className="text-xs font-light" />
              </FormItem>
            )}
          />

          <div>
            <label>Description *</label>

            <div className="mt-2 h400">
              <Suspense fallback={<div>Loading Editor...</div>}>
                <JoditEditor
                  ref={editor}
                  value={description}
                  tabIndex={1}
                  onChange={(newContent) => setDescription(newContent)}
                />
              </Suspense>
            </div>
          </div>

          <Button type="submit" className="w-max">
            {isLoading || uLoading ? "Loading..." : "Submit"}
          </Button>
        </form>
      </Form>
    </section>
  );
}
