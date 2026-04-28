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
  useAddCourierConfigMutation,
  useGetCourierConfigQuery,
  useUpdateCourierConfigMutation,
} from "@/redux/features/courierConfig/courierConfigApi";

export default function CourierConfig() {
  const form = useForm();
  const [steadfastIsLive, setSteadfastIsLive] = useState<boolean>(false);
  const [pathaoIsLive, setPathaoIsLive] = useState<boolean>(false);

  const { data } = useGetCourierConfigQuery({});
  const courierConfig = data?.data;
  const id = courierConfig?._id;

  useEffect(() => {
    if (courierConfig) {
      form.reset({
        ...courierConfig.steadfast,
        ...courierConfig.pathao,
      });
      setSteadfastIsLive(courierConfig?.steadfast?.isLive || false);
      setPathaoIsLive(courierConfig?.pathao?.isLive || false);
    }
  }, [courierConfig, form]);

  const [addCourierConfig, { isLoading }] = useAddCourierConfigMutation();
  const [updateCourierConfig, { isLoading: uLoading }] =
    useUpdateCourierConfigMutation();

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const newData = {
      steadfast: {
        api_key: data.api_key,
        secret_key: data.secret_key,
        isLive: steadfastIsLive,
      },
      pathao: {
        url: data.url,
        clientId: data.clientId,
        clientSecret: data.clientSecret,
        username: data.username,
        password: data.password,
        storeId: data.storeId,
        deliveryType: data.deliveryType,
        itemType: data.itemType,
        defaultWeight: data.defaultWeight,
        isLive: pathaoIsLive,
      },
    };

    if (id) {
      const res = (await updateCourierConfig({
        id,
        data: newData,
      })) as TResponse;
      if (res?.data?.success) {
        toast.success("Courier Config Update Success");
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
      const res = (await addCourierConfig(newData)) as TResponse;
      if (res?.data?.success) {
        toast.success("Courier Config Add Success");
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
        <h2 className="font-medium">Courier Configuration</h2>
      </div>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-3"
        >
          <div className="grid md:grid-cols-2 gap-4 mt-1 items-start">
            <div className="bg-base-100 border rounded p-4 shadow">
              <h3 className="text-center text-lg font-medium text-neutral">
                Steadfast
              </h3>

              <div className="mt-6 flex flex-col gap-3">
                <FormField
                  control={form.control}
                  name="api_key"
                  render={({ field }) => (
                    <FormItem>
                      <label>API Key</label>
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
                  name="secret_key"
                  render={({ field }) => (
                    <FormItem>
                      <label>Secret Key</label>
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
                      checked={steadfastIsLive}
                      type="checkbox"
                      value={steadfastIsLive ? "true" : "false"}
                      className="peer sr-only"
                      onChange={() => setSteadfastIsLive(!steadfastIsLive)}
                    />
                    <div className="peer h-[23px] w-11 rounded-full bg-gray-200 after:absolute after:start-[1px] after:top-[1.5px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-primary peer-checked:after:translate-x-full peer-checked:after:border-white rtl:peer-checked:after:-translate-x-full"></div>
                  </label>
                </div>
              </div>
            </div>

            <div className="bg-base-100 border rounded p-4 shadow">
              <h3 className="text-center text-lg font-medium text-neutral">
                Pathao
              </h3>

              <div className="mt-6 flex flex-col gap-3">
                <FormField
                  control={form.control}
                  name="url"
                  render={({ field }) => (
                    <FormItem>
                      <label>Base Url</label>
                      <FormControl>
                        <Input
                          type="text"
                          {...field}
                          value={field.value || ""}
                          placeholder="https://api-hermes.pathao.com"
                        />
                      </FormControl>
                      <FormMessage className="text-xs font-light" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="clientId"
                  render={({ field }) => (
                    <FormItem>
                      <label>Client ID</label>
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
                  name="clientSecret"
                  render={({ field }) => (
                    <FormItem>
                      <label>Client Secret</label>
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
                      <label>Username</label>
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
                      <label>Password</label>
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
                  name="storeId"
                  render={({ field }) => (
                    <FormItem>
                      <label>Store ID</label>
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
                  name="deliveryType"
                  render={({ field }) => (
                    <FormItem>
                      <label>Delivery Type</label>
                      <FormControl>
                        <Input
                          type="text"
                          {...field}
                          value={field.value || ""}
                          placeholder="48 for Normal Delivery, 12 for On Demand Delivery"
                        />
                      </FormControl>
                      <FormMessage className="text-xs font-light" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="itemType"
                  render={({ field }) => (
                    <FormItem>
                      <label>Item Type</label>
                      <FormControl>
                        <Input
                          type="text"
                          {...field}
                          value={field.value || ""}
                          placeholder="1 for Document, 2 for Parcel"
                        />
                      </FormControl>
                      <FormMessage className="text-xs font-light" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="defaultWeight"
                  render={({ field }) => (
                    <FormItem>
                      <label>Default Weight</label>
                      <FormControl>
                        <Input
                          type="text"
                          {...field}
                          value={field.value || ""}
                          placeholder="0.5kg"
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
                      checked={pathaoIsLive}
                      type="checkbox"
                      value={pathaoIsLive ? "true" : "false"}
                      className="peer sr-only"
                      onChange={() => setPathaoIsLive(!pathaoIsLive)}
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
