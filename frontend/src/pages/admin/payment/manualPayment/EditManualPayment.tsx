import { lazy, Suspense, useEffect, useRef, useState } from "react";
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
import { Link, useNavigate, useParams } from "react-router";
import type { TResponse } from "@/interface/globalInterface";
const JoditEditor = lazy(() => import("jodit-react"));
import {
  useGetManualPaymentByIdQuery,
  useUpdateManualPaymentMutation,
} from "@/redux/features/manualPayment/manualPaymentApi";

export default function EditManualPayment() {
  const { id } = useParams();
  const navigate = useNavigate();
  const form = useForm();
  const editor = useRef(null);
  const [description, setDescription] = useState<string>("");

  const { data } = useGetManualPaymentByIdQuery(id);
  const method = data?.data;

  useEffect(() => {
    if (method) {
      form.reset({ ...method });
      setDescription(method.instruction);
    }
  }, [method, form]);

  const [updateManualPayment, { isLoading }] = useUpdateManualPaymentMutation();
  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const res = (await updateManualPayment({
      id,
      data: { ...data, instruction: description },
    })) as TResponse;
    if (res?.data?.success) {
      form.reset();

      toast.success(
        res?.data?.message || "Manual Payment updated successfully!"
      );
      navigate("/admin/payment/manual-payment-method/all");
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
        <h2 className="font-medium">Edit Manual Payment Method</h2>
        <div>
          <Link
            to="/admin/payment/manual-payment-method/all"
            className="primary_btn"
          >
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
                  <label>Name *</label>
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
              <label>Instruction *</label>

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
                {isLoading ? "Loading..." : "Edit Method"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
}
