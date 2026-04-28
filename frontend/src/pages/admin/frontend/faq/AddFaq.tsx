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
import { useAddFAQMutation } from "@/redux/features/faq/faqApi";
import { Textarea } from "@/components/ui/textarea";

export default function AddFaq() {
  const navigate = useNavigate();
  const form = useForm();

  const [addFAQ, { isLoading }] = useAddFAQMutation();
  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const res = (await addFAQ({ ...data })) as TResponse;
    if (res?.data?.success) {
      form.reset();

      toast.success(res?.data?.message || "FAQ added successfully!");
      navigate("/admin/frontend/faq/all");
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
        <h2 className="font-medium">Add FAQ</h2>
        <div>
          <Link to="/admin/frontend/faq/all" className="primary_btn">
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
              name="question"
              render={({ field }) => (
                <FormItem>
                  <label>Question *</label>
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
              name="ans"
              render={({ field }) => (
                <FormItem>
                  <label>Answer *</label>
                  <FormControl>
                    <Textarea
                      rows={4}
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
                {isLoading ? "Loading..." : "Add FAQ"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
}
