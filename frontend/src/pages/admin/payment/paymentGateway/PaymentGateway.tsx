import { useEffect, useState } from "react";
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
  useAddPaymentGatewayMutation,
  useGetPaymentGatewayQuery,
  useUpdatePaymentGatewayMutation,
} from "@/redux/features/paymentGateway/paymentGatewayApi";

export default function PaymentGateway() {
  const form = useForm();
  const [sslIsLive, setSslIsLive] = useState<boolean>(false);
  const [bkashIsLive, setBkashIsLive] = useState<boolean>(false);

  const { data } = useGetPaymentGatewayQuery({});
  const paymentGateway = data?.data;
  const id = paymentGateway?._id;

  useEffect(() => {
    if (paymentGateway) {
      form.reset({
        ...paymentGateway.SslCommerz,
        ...paymentGateway.bkash,
      });
      setSslIsLive(paymentGateway?.SslCommerz?.isLive || false);
      setBkashIsLive(paymentGateway?.bkash?.isLive || false);
    }
  }, [paymentGateway, form]);

  const [addPaymentGateway, { isLoading }] = useAddPaymentGatewayMutation();
  const [updatePaymentGateway, { isLoading: uLoading }] =
    useUpdatePaymentGatewayMutation();

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const newData = {
      SslCommerz: {
        store_id: data.store_id,
        store_password: data.store_password,
        isLive: sslIsLive,
      },
      bkash: {
        app_key: data.app_key,
        app_secret: data.app_secret,
        username: data.username,
        password: data.password,
        isLive: bkashIsLive,
      },
    };

    if (id) {
      const res = (await updatePaymentGateway({
        id,
        data: newData,
      })) as TResponse;
      if (res?.data?.success) {
        toast.success("Payment Gateway Update Success");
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
      const res = (await addPaymentGateway(newData)) as TResponse;
      if (res?.data?.success) {
        toast.success("Payment Gateway Add Success");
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
      <div className="bg-base-100 p-2 rounded shadow-lg flex justify-between items-center border">
        <h2 className="font-medium">Payment Gateway Configuration</h2>
      </div>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-3"
        >
          <div className="grid md:grid-cols-2 gap-4 mt-1 items-start">
            <div className="bg-base-100 border rounded p-4 shadow">
              <h3 className="text-center text-lg font-medium text-neutral">
                Bkash
              </h3>

              <div className="mt-6 flex flex-col gap-3">
                <FormField
                  control={form.control}
                  name="app_key"
                  render={({ field }) => (
                    <FormItem>
                      <label>App Key *</label>
                      <FormControl>
                        <Input
                          type="text"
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
                  name="app_secret"
                  render={({ field }) => (
                    <FormItem>
                      <label>App Secret *</label>
                      <FormControl>
                        <Input
                          type="text"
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
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <label>Username *</label>
                      <FormControl>
                        <Input
                          type="text"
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
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <label>Password *</label>
                      <FormControl>
                        <Input
                          type="text"
                          {...field}
                          value={field.value || ""}
                        />
                      </FormControl>
                      <FormMessage className="text-xs font-light" />
                    </FormItem>
                  )}
                />

                <div className="flex items-center gap-2">
                  <label>Is Live *</label>
                  <label className="relative inline-flex cursor-pointer items-center">
                    <input
                      checked={bkashIsLive}
                      type="checkbox"
                      value={bkashIsLive ? "true" : "false"}
                      className="peer sr-only"
                      onChange={() => setBkashIsLive(!bkashIsLive)}
                    />
                    <div className="peer h-[23px] w-11 rounded-full bg-gray-200 after:absolute after:start-[1px] after:top-[1.5px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-primary peer-checked:after:translate-x-full peer-checked:after:border-white rtl:peer-checked:after:-translate-x-full"></div>
                  </label>
                </div>
              </div>
            </div>

            <div className="bg-base-100 border rounded p-4 shadow">
              <h3 className="text-center text-lg font-medium text-neutral">
                SSLCOMMERZ
              </h3>

              <div className="mt-6 flex flex-col gap-3">
                <FormField
                  control={form.control}
                  name="store_id"
                  render={({ field }) => (
                    <FormItem>
                      <label>Store ID *</label>
                      <FormControl>
                        <Input
                          type="text"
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
                  name="store_password"
                  render={({ field }) => (
                    <FormItem>
                      <label>Store Password *</label>
                      <FormControl>
                        <Input
                          type="text"
                          {...field}
                          value={field.value || ""}
                        />
                      </FormControl>
                      <FormMessage className="text-xs font-light" />
                    </FormItem>
                  )}
                />

                <div className="flex items-center gap-2">
                  <label>Is Live *</label>
                  <label className="relative inline-flex cursor-pointer items-center">
                    <input
                      checked={sslIsLive}
                      type="checkbox"
                      value={sslIsLive ? "true" : "false"}
                      className="peer sr-only"
                      onChange={() => setSslIsLive(!sslIsLive)}
                    />
                    <div className="peer h-[23px] w-11 rounded-full bg-gray-200 after:absolute after:start-[1px] after:top-[1.5px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-primary peer-checked:after:translate-x-full peer-checked:after:border-white rtl:peer-checked:after:-translate-x-full"></div>
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-3">
            <Button disabled={isLoading || uLoading}>
              {isLoading || uLoading ? "Loading..." : "Save Configuration"}
            </Button>
          </div>
        </form>
      </Form>
    </section>
  );
}
