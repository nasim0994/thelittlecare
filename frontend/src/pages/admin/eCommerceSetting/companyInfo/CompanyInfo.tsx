import { useEffect } from "react";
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
  useAddCompanyInfoMutation,
  useGetCompanyInfoQuery,
  useUpdateCompanyInfoMutation,
} from "@/redux/features/companyInfo/companyInfoApi";

export default function CompanyInfo() {
  const form = useForm();

  const { data } = useGetCompanyInfoQuery({});
  const companyInfo = data?.data;
  const id = companyInfo?._id;

  useEffect(() => {
    if (companyInfo) form.reset({ ...companyInfo });
  }, [companyInfo, form]);

  const [addCompanyInfo, { isLoading }] = useAddCompanyInfoMutation();
  const [updateCompanyInfo, { isLoading: uLoading }] =
    useUpdateCompanyInfoMutation();

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    if (id) {
      const res = (await updateCompanyInfo({ id, data: data })) as TResponse;
      if (res?.data?.success) {
        toast.success("Company Info Update Success");
        form.reset();
      } else {
        toast.error(res?.error?.data?.message || "something went wrong!");
        console.log(res);
      }
    } else {
      const res = (await addCompanyInfo(data)) as TResponse;
      if (res?.data?.success) {
        toast.success("Company Info Add Success");
        form.reset();
      } else {
        toast.error(res?.error?.data?.message || "something went wrong!");
        console.log(res);
      }
    }
  };

  return (
    <section className="bg-base-100 shadow rounded">
      <div className="p-4 border-b text-neutral font-medium flex justify-between items-center">
        <h3>Company Info</h3>
      </div>

      <Form {...form}>
        <form
          className="flex flex-col gap-4 p-4 form_group"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <label>Name</label>
                <FormControl>
                  <Input type="text" {...field} value={field.value || ""} />
                </FormControl>
                <FormMessage className="text-xs font-light" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="startYear"
            render={({ field }) => (
              <FormItem>
                <label>Start Year</label>
                <FormControl>
                  <Input type="text" {...field} value={field.value || ""} />
                </FormControl>
                <FormMessage className="text-xs font-light" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="bio"
            render={({ field }) => (
              <FormItem>
                <label>Bio</label>
                <FormControl>
                  <Input type="text" {...field} value={field.value || ""} />
                </FormControl>
                <FormMessage className="text-xs font-light" />
              </FormItem>
            )}
          />

          <Button type="submit" className="w-max">
            {isLoading || uLoading ? "Loading..." : "Submit"}
          </Button>
        </form>
      </Form>
    </section>
  );
}
