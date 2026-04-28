import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useForm, type FieldValues, type SubmitHandler } from "react-hook-form";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import type { TResponse } from "@/interface/globalInterface";
import ImageUploader from "@/components/shared/ImageUploader/ImageUploader";
import { useAppSelector } from "@/redux/hook/hooks";
import {
  useGetCustomerByIdQuery,
  useUpdateCustomerProfileMutation,
} from "@/redux/features/customer/customerApi";
import { Textarea } from "@/components/ui/textarea";
import usePageView from "@/hooks/usePageView";

export default function EditProfile() {
  usePageView("Edit Profile");
  window.scrollTo(0, 0);
  const { loggedCustomer } = useAppSelector((state) => state.customer);
  const customerId = loggedCustomer?._id;

  const navigate = useNavigate();
  const form = useForm();
  const [image, setImage] = useState<File | null>(null);

  const { data, isLoading } = useGetCustomerByIdQuery(customerId);
  const customer = data?.data;

  useEffect(() => {
    if (customer) {
      form.reset({ ...customer });
    }
  }, [customer, form]);

  const [updateCustomerProfile, { isLoading: uIsLoading }] =
    useUpdateCustomerProfileMutation();

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const newData = {
      name: data?.name,
      email: data?.email,
      address: data?.address,
    };

    const formData = new FormData();
    formData.append("data", JSON.stringify(newData));
    if (image) formData.append("image", image);

    const res = (await updateCustomerProfile({
      id: customerId,
      data: formData,
    })) as TResponse;
    if (res?.data?.success) {
      form.reset();

      toast.success(res?.data?.message || "Profile update successfully!");
      navigate("/account/profile");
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

  if (isLoading) return <p>Loading...</p>;

  return (
    <section>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-3"
        >
          <ImageUploader
            label="Profile Image"
            value={image}
            onChange={setImage}
            maxSize={1}
            existImage={customer?.image}
          />

          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <label>Name</label>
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
            name="phone"
            render={({ field }) => (
              <FormItem>
                <label>Phone</label>
                <FormControl>
                  <Input
                    type="text"
                    {...field}
                    value={field.value || ""}
                    disabled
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
                  <Input type="email" {...field} value={field.value || ""} />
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
                <label>Address</label>
                <FormControl>
                  <Textarea {...field} value={field.value || ""} />
                </FormControl>
                <FormMessage className="text-xs font-light" />
              </FormItem>
            )}
          />

          <div className="mt-3 flex gap-3">
            <Link
              to="/account/profile"
              className="border rounded px-6 py-2 text-sm hover:bg-gray-200 duration-200"
            >
              Cancel
            </Link>
            <Button disabled={uIsLoading}>
              {uIsLoading ? "Loading..." : "Edit Profile"}
            </Button>
          </div>
        </form>
      </Form>
    </section>
  );
}
