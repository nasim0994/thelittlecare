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
  useGetHeadlineByIdQuery,
  useUpdateHeadlineMutation,
} from "@/redux/features/headline/headlineApi";

export default function EditHeadline() {
  const { id } = useParams();
  const navigate = useNavigate();
  const form = useForm();

  const { data } = useGetHeadlineByIdQuery(id);
  const headline = data?.data;

  useEffect(() => {
    if (headline) form.reset({ ...headline });
  }, [headline, form]);

  const [updateHeadline, { isLoading }] = useUpdateHeadlineMutation();
  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const res = (await updateHeadline({ id, data })) as TResponse;
    if (res?.data?.success) {
      form.reset();

      toast.success(res?.data?.message || "Headline updated successfully!");
      navigate("/admin/frontend/headline/all");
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
        <h2 className="font-medium">Edit Headline</h2>
        <div>
          <Link to="/admin/frontend/headline/all" className="primary_btn">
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
                  <label>Headline Title *</label>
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

            <div className="mt-3">
              <Button disabled={isLoading}>
                {isLoading ? "Loading..." : "Edit Headline"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
}
