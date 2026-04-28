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
import {
  useAddSMSConfigMutation,
  useGetSMSConfigQuery,
  useUpdateSMSConfigMutation,
} from "@/redux/features/smsConfig/smsConfigApi";
import type { TResponse } from "@/interface/globalInterface";
import { ExternalLink, Info } from "lucide-react"; // Icons for better UI

export default function SMSConfig() {
  const form = useForm();

  const { data } = useGetSMSConfigQuery({});
  const smsConfig = data?.data;
  const id = smsConfig?._id;

  useEffect(() => {
    if (smsConfig) form.reset({ ...smsConfig });
  }, [smsConfig, form]);

  const [addSMSConfig, { isLoading: aIsLoading }] = useAddSMSConfigMutation();
  const [updateSMSConfig, { isLoading: uIsLoading }] =
    useUpdateSMSConfigMutation();

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    if (id) {
      const res = (await updateSMSConfig({ id, data })) as TResponse;
      if (res?.data?.success) {
        toast.success("SMS Config Update Success");
      } else {
        toast.error("Something went wrong!");
      }
    } else {
      const res = (await addSMSConfig(data)) as TResponse;
      if (res?.data?.success) {
        toast.success("SMS config Add Success");
      } else {
        toast.error("Something went wrong!");
      }
    }
  };

  return (
    <section>
      <div className="bg-base-100 p-4 rounded shadow-sm border mb-4 flex justify-between items-center">
        <h2 className="font-semibold text-lg text-primary">SMS Gateway Configuration</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Side: Form */}
        <div className="bg-base-100 p-6 rounded-lg shadow-md border">
          <h3 className="font-medium mb-4 border-b pb-2">Configuration Form</h3>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <div className="grid grid-cols-1 gap-4">
                <FormField
                  control={form.control}
                  name="apiKey"
                  render={({ field }) => (
                    <FormItem>
                      <label className="text-sm font-medium">API Key</label>
                      <FormControl>
                        <Input
                          placeholder="Enter your API Key"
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
                  name="userName"
                  render={({ field }) => (
                    <FormItem>
                      <label className="text-sm font-medium">User Name</label>
                      <FormControl>
                        <Input placeholder="Enter User Name" type="text" {...field} value={field.value || ""} required />
                      </FormControl>
                      <FormMessage className="text-xs font-light" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="senderId"
                  render={({ field }) => (
                    <FormItem>
                      <label className="text-sm font-medium">Sender ID</label>
                      <FormControl>
                        <Input
                          placeholder="Enter Sender ID"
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

              <div className="mt-6">
                <Button className="w-full lg:w-auto px-10" disabled={aIsLoading || uIsLoading}>
                  {aIsLoading || uIsLoading ? "Saving..." : "Save Settings"}
                </Button>
              </div>
            </form>
          </Form>
        </div>

        {/* Right Side: Instructions */}
        <div className="bg-blue-50/50 p-6 rounded-lg border border-blue-100">
          <div className="flex items-center gap-2 mb-4 text-blue-700">
            <Info size={20} />
            <h3 className="font-semibold text-lg">How to get these details?</h3>
          </div>

          <div className="space-y-6 text-sm text-gray-700">
            <div className="bg-white p-4 rounded border">
              <p className="font-bold mb-1">Step 1: Create Account</p>
              <p>First, create an account and purchase SMS credits from MimSMS.</p>
              <a
                href="https://sms.mimsms.com/Client"
                target="_blank"
                className="text-blue-600 flex items-center gap-1 mt-2 hover:underline"
              >
                Go to MimSMS Client <ExternalLink size={14} />
              </a>
            </div>

            <div className="bg-white p-4 rounded border">
              <p className="font-bold mb-1">Step 2: Get API Key & Username</p>
              <p>Navigate to the Developer Option to find your credentials.</p>
              <a
                href="https://sms.mimsms.com/Client/Home/DeveloperOption"
                target="_blank"
                className="text-blue-600 flex items-center gap-1 mt-2 hover:underline"
              >
                Get API Credentials <ExternalLink size={14} />
              </a>
            </div>

            <div className="bg-white p-4 rounded border">
              <p className="font-bold mb-1">Step 3: Get Sender ID</p>
              <p>Approved Sender IDs can be found in the Sender ID Management section.</p>
              <a
                href="https://sms.mimsms.com/Client/Home/SenderIdManage"
                target="_blank"
                className="text-blue-600 flex items-center gap-1 mt-2 hover:underline"
              >
                Manage Sender IDs <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}