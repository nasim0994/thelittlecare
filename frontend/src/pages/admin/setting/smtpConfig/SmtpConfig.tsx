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
import { useEffect } from "react";
import toast from "react-hot-toast";
import type { TResponse } from "@/interface/globalInterface";
import {
  useAddSMTPConfigMutation,
  useGetSMTPConfigQuery,
  useUpdateSMTPConfigMutation,
} from "@/redux/features/smtpConfig/smtpConfigApi";

export default function SmtpConfig() {
  const form = useForm({
    defaultValues: {
      host: "smtp.gmail.com",
      port: "587",
      user: "",
      pass: "",
    },
  });

  const { data } = useGetSMTPConfigQuery({});
  const smsConfig = data?.data;
  const id = smsConfig?._id;

  useEffect(() => {
    if (smsConfig) form.reset({ ...smsConfig });
  }, [smsConfig, form]);

  const [addSMTPConfig, { isLoading: aIsLoading }] = useAddSMTPConfigMutation();
  const [updateSMTPConfig, { isLoading: uIsLoading }] =
    useUpdateSMTPConfigMutation();

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const newData = {
      ...data,
      port: Number(data.port),
    };

    if (id) {
      const res = (await updateSMTPConfig({ id, newData })) as TResponse;
      if (res?.data?.success) {
        toast.success("SMTP Config Update Success");
        form.reset();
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
    } else {
      const res = (await addSMTPConfig(newData)) as TResponse;
      if (res?.data?.success) {
        toast.success("SMTP Config Add Success");
        form.reset();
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
    }
  };

  return (
    <section>
      <div className="bg-base-100 p-2 rounded shadow-lg flex justify-between items-center">
        <h2 className="font-medium">SMTP Config</h2>
      </div>

      <div className="bg-base-100 p-4 rounded shadow-lg mt-1">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="grid grid-cols-1 gap-3">
              <FormField
                control={form.control}
                name="host"
                render={({ field }) => (
                  <FormItem>
                    <label>Host</label>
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
                name="port"
                render={({ field }) => (
                  <FormItem>
                    <label>Port</label>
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
                name="user"
                render={({ field }) => (
                  <FormItem>
                    <label>User</label>
                    <FormControl>
                      <Input type="text" {...field} value={field.value || ""} />
                    </FormControl>
                    <FormMessage className="text-xs font-light" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="pass"
                render={({ field }) => (
                  <FormItem>
                    <label>Password</label>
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
            </div>

            <div className="mt-3">
              <Button disabled={aIsLoading || uIsLoading}>
                {aIsLoading || uIsLoading ? "Loading..." : "Submit"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
}
