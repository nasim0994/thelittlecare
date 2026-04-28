import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { type FieldValues, type SubmitHandler, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import type { TResponse } from "@/interface/globalInterface";
import { useUpdatePasswordMutation } from "@/redux/features/user/userApi";
import { useAppSelector } from "@/redux/hook/hooks";

export default function ChangePassword() {
  const { loggedUser } = useAppSelector((state) => state.auth);
  const form = useForm();

  const [updatePassword, { isLoading }] = useUpdatePasswordMutation();

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    if (data.newPassword !== data.rePassword) {
      return toast.error("New Password and Re Password do not match");
    }

    const newData = {
      oldPassword: data.oldPassword,
      newPassword: data.newPassword,
    };

    const res = (await updatePassword({
      id: loggedUser?._id,
      newData,
    })) as TResponse;
    if (res?.data?.success) {
      toast.success("Password Update Success");
      form.reset();
    } else {
      toast.error(res?.error?.data?.message || "something went wrong!");
      console.log(res);
    }
  };

  return (
    <section>
      <div className="bg-base-100 p-2 rounded shadow-lg flex justify-between items-center">
        <h2 className="font-medium">Change Password</h2>
      </div>

      <div className="bg-base-100 p-4 rounded shadow-lg mt-1">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
            <FormField
              control={form.control}
              name="oldPassword"
              render={({ field }) => (
                <FormItem>
                  <label>Old Password</label>
                  <FormControl>
                    <Input
                      type="password"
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
              name="newPassword"
              render={({ field }) => (
                <FormItem>
                  <label>New Password</label>
                  <FormControl>
                    <Input
                      type="password"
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
              name="rePassword"
              render={({ field }) => (
                <FormItem>
                  <label>Re Password</label>
                  <FormControl>
                    <Input
                      type="password"
                      {...field}
                      value={field.value || ""}
                    />
                  </FormControl>
                  <FormMessage className="text-xs font-light" />
                </FormItem>
              )}
            />

            <div className="mt-3">
              <Button disabled={isLoading}>
                {isLoading ? "Loading..." : "Update Password"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
}
