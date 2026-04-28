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
import { useAddPagesMutation } from "@/redux/features/pages/pagesApi";
import { lazy, Suspense, useRef, useState } from "react";
const JoditEditor = lazy(() => import("jodit-react"));

export default function AddPages() {
  const navigate = useNavigate();
  const form = useForm();
  const editor = useRef(null);
  const [description, setDescription] = useState<string>("");

  const [addPages, { isLoading }] = useAddPagesMutation();

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const newData = { title: data.title, content: description };

    const res = (await addPages(newData)) as TResponse;
    if (res?.data?.success) {
      form.reset();

      toast.success(res?.data?.message || "Page added successfully!");
      navigate("/admin/frontend/custom-pages/all");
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
        <h2 className="font-medium">Add Page</h2>
        <div>
          <Link to="/admin/frontend/custom-pages/all" className="primary_btn">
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
                  <label>Page Name *</label>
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

            <div>
              <label>Content *</label>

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

            <div className="mt-3">
              <Button disabled={isLoading}>
                {isLoading ? "Loading..." : "Add Page"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
}
