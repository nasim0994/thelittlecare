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
import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router";
import type { TResponse } from "@/interface/globalInterface";
import {
  useGetColorByIdQuery,
  useUpdateColorMutation,
} from "@/redux/features/color/colorApi";

export default function EditColor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const form = useForm();

  const { data } = useGetColorByIdQuery(id);
  const color = data?.data;

  useEffect(() => {
    if (color) form.reset({ ...color });
  }, [color, form]);

  const [updateColor, { isLoading }] = useUpdateColorMutation();

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const res = (await updateColor({ id, data })) as TResponse;
    if (res?.data?.success) {
      form.reset();

      toast.success(res?.data?.message || "Color updated successfully!");
      navigate("/admin/product/color/all");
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
        <h2 className="font-medium">Edit Color</h2>
        <div>
          <Link to="/admin/product/color/all" className="primary_btn">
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

            <FormField
              control={form.control}
              name="code"
              render={({ field }) => (
                <FormItem>
                  <label>Code - {field.value}</label>
                  <FormControl>
                    <Input
                      type="color"
                      {...field}
                      value={field.value || ""}
                      required
                    />
                  </FormControl>
                  <FormMessage className="text-xs font-light" />
                </FormItem>
              )}
            />

            <div className="mt-3">
              <Button disabled={isLoading}>
                {isLoading ? "Loading..." : "Edit Color"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
}
