import { Button } from "@/components/ui/button";
import { useForm, type FieldValues, type SubmitHandler } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useUpdatePasswordMutation } from "@/redux/features/customer/customerApi";
import { useAppDispatch, useAppSelector } from "@/redux/hook/hooks";
import toast from "react-hot-toast";
import type { TResponse } from "@/interface/globalInterface";
import { customerLogout } from "@/redux/features/customer/customerSlice";
import usePageView from "@/hooks/usePageView";

export default function Setting() {
  usePageView("Setting");
  window.scrollTo(0, 0);
  const { loggedCustomer } = useAppSelector((state) => state.customer);
  const customerId = loggedCustomer?._id;
  const form = useForm();
  const dispatch = useAppDispatch();

  const [updatePassword, { isLoading }] = useUpdatePasswordMutation();

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const oldPassword = data?.oldPassword;
    const newPassword = data?.newPassword;
    const rePassword = data?.rePassword;

    if (newPassword !== rePassword) return toast.error("Password not match!");

    const res = (await updatePassword({
      id: customerId,
      data: { oldPassword, newPassword },
    })) as TResponse;

    if (res?.data?.success) {
      form.reset();
      toast.success(res?.data?.message || "Password update successfully!");
      dispatch(customerLogout());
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
      <h2 className="text-xl font-medium mb-4">Update Password</h2>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-3"
        >
          <FormField
            control={form.control}
            name="oldPassword"
            render={({ field }) => (
              <FormItem>
                <label>Old Password</label>
                <FormControl>
                  <Input type="password" {...field} value={field.value || ""} />
                </FormControl>
                <FormMessage className="text-xs font-light" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="newPassword"
            render={({ field }) => (
              <FormItem>
                <label>New Password</label>
                <FormControl>
                  <Input type="password" {...field} value={field.value || ""} />
                </FormControl>
                <FormMessage className="text-xs font-light" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="rePassword"
            render={({ field }) => (
              <FormItem>
                <label>Re Password</label>
                <FormControl>
                  <Input type="password" {...field} value={field.value || ""} />
                </FormControl>
                <FormMessage className="text-xs font-light" />
              </FormItem>
            )}
          />

          <div className="mt-3 flex gap-3">
            <Button disabled={isLoading}>
              {isLoading ? "Loading..." : "Edit Password"}
            </Button>
          </div>
        </form>
      </Form>
    </section>
  );
}
