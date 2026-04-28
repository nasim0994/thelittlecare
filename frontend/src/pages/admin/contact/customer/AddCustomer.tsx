import { BsArrowLeft } from "react-icons/bs";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import type { TResponse } from "@/interface/globalInterface";
import toast from "react-hot-toast";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { type FieldValues, type SubmitHandler, useForm } from "react-hook-form";
import { Textarea } from "@/components/ui/textarea";
import { useAddCustomerMutation } from "@/redux/features/customer/customerApi";

export default function AddCustomer() {
  const navigate = useNavigate();
  const form = useForm();

  const [addCustomer, { isLoading }] = useAddCustomerMutation();
  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const res = (await addCustomer({ ...data, source: "admin" })) as TResponse;
    if (res?.data?.success) {
      form.reset();
      toast.success("Customer added successfully");
      navigate("/admin/contact/customer/all");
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
        <h2 className="font-medium">Add Customer</h2>
        <div>
          <Link to="/admin/contact/customer/all" className="primary_btn">
            <BsArrowLeft /> Back
          </Link>
        </div>
      </div>

      <div className="bg-base-100 p-3 rounded shadow-lg mt-1">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="mt-4 grid md:grid-cols-2 gap-3">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <label>Customer Name *</label>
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
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <label>Email</label>
                    <FormControl>
                      <Input
                        type="email"
                        {...field}
                        value={field.value || ""}
                      />
                    </FormControl>
                    <FormMessage className="text-xs font-light" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <label>Phone *</label>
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
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <label>Address </label>
                    <FormControl>
                      <Textarea {...field} value={field.value || ""} />
                    </FormControl>
                    <FormMessage className="text-xs font-light" />
                  </FormItem>
                )}
              />
            </div>

            <div className="mt-3">
              <Button disabled={isLoading}>
                {isLoading ? "Loading..." : "Add Customer"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
}
