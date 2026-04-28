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
  useAddFraudCheckMutation,
  useGetFraudCheckQuery,
  useUpdateFraudCheckMutation,
} from "@/redux/features/fraudCheck/fraudCheckApi";
import { ExternalLink } from "lucide-react";

export default function FraudCheckConfig() {
  const form = useForm();

  const { data } = useGetFraudCheckQuery({});
  const smsConfig = data?.data;
  const id = smsConfig?._id;

  useEffect(() => {
    if (smsConfig) form.reset({ ...smsConfig });
  }, [smsConfig, form]);

  const [addFraudCheck, { isLoading: aIsLoading }] = useAddFraudCheckMutation();
  const [updateFraudCheck, { isLoading: uIsLoading }] =
    useUpdateFraudCheckMutation();

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const newData = {
      ...data,
    };

    if (id) {
      const res = (await updateFraudCheck({ id, newData })) as TResponse;
      if (res?.data?.success) {
        toast.success("Fraud Check Update Success");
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
      const res = (await addFraudCheck(newData)) as TResponse;
      if (res?.data?.success) {
        toast.success("Fraud Check Add Success");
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
        <h2 className="font-medium">Fraud Check Config</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
        {/* LEFT SIDE — Form Section */}
        <div className="bg-base-100 p-4 rounded shadow-lg">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <div>
                <FormField
                  control={form.control}
                  name="apiKey"
                  render={({ field }) => (
                    <FormItem>
                      <label className="font-medium text-sm">API Key</label>
                      <FormControl>
                        <Input
                          type="text"
                          {...field}
                          value={field.value || ""}
                          placeholder="Enter your API Key"
                          className="mt-1"
                        />
                      </FormControl>
                      <FormMessage className="text-xs font-light" />
                    </FormItem>
                  )}
                />
              </div>

              <div className="mt-4">
                <Button disabled={aIsLoading || uIsLoading} className="w-full">
                  {aIsLoading || uIsLoading ? "Loading..." : "Submit"}
                </Button>
              </div>
            </form>
          </Form>
        </div>

        {/* RIGHT SIDE — Instruction Section */}
        <div className="bg-base-100 p-4 rounded shadow-lg">
          <h3 className="text-lg font-semibold mb-2">How to get API Key</h3>
          <p className="text-sm leading-6 text-gray-700">
            Fraud Check ব্যবহার করতে হলে আগে আপনাকে <strong>BDCourier</strong> এ
            একটি অ্যাকাউন্ট তৈরি করতে হবে।
          </p>

          <ol className="list-decimal ml-5 mt-3 space-y-2 text-gray-700 text-sm">
            <li>
              প্রথমে ভিজিট করুন —
              <a
                href="https://bdcourier.com/"
                target="_blank"
                className="text-blue-600 underline inline-flex items-center ml-1"
              >
                bdcourier.com <ExternalLink size={14} className="ml-1" />
              </a>
            </li>
            <li>নতুন অ্যাকাউন্ট রেজিস্টার করুন।</li>
            <li>এরপর আপনার প্যানেলে লগইন করুন।</li>
            <li>
              Menu থেকে <strong>Developer API</strong> অপশনে যান।
            </li>
            <li>
              সেখানে আপনার <strong>API Key</strong> দেখতে পাবেন।
            </li>
            <li>API Key কপি করে বাম পাশের ফর্মে পেস্ট করুন এবং Submit করুন।</li>
          </ol>

          <div className="mt-4">
            <a
              href="https://bdcourier.com/"
              target="_blank"
              className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition-all"
            >
              Go to BDCourier Website
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
