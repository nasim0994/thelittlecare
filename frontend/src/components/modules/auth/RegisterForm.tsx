import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useForm, type FieldValues, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AiFillEyeInvisible } from "react-icons/ai";
import { AiFillEye } from "react-icons/ai";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import type { TResponse } from "@/interface/globalInterface";
import { useCustomerRegisterMutation } from "@/redux/features/customer/customerApi";
import { registerZodValidation } from "./registerZodValidation";

export default function RegisterForm() {
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const form = useForm({ resolver: zodResolver(registerZodValidation) });

  const [customerRegister, { isLoading }] = useCustomerRegisterMutation();

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    setError(null);

    const name = data.name;
    const phone = data.phone;
    const email = data.email;
    const password = data.password;
    const rePassword = data.rePassword;

    if (!name || name == "") return toast.error("Name is required");
    if (!phone || phone == "") return toast.error("Phone is required");
    const phoneRegex = /^(?:\+88)?01[3-9]\d{8}$/;
    if (!phoneRegex.test(phone)) {
      return toast.error("Please enter a valid Bangladeshi phone number");
    }

    if (!password || password == "") return toast.error("Password is required");
    if (!rePassword || rePassword == "")
      return toast.error("Re-Password is required");

    if (password !== rePassword) return toast.error("Password not match!");

    const newData = {
      name,
      phone,
      email,
      password,
    };

    const res = (await customerRegister(newData)) as TResponse;

    if (res?.data?.success) {
      toast.success("Register successfully, Please login now.");
      setError(null);
      navigate("/login");
    } else {
      setError(res?.error?.data?.message || "Something went wrong");
      console.log(res);
    }
  };

  return (
    <Form {...form}>
      <form
        className="flex flex-col gap-4"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <label>Full Name *</label>
              <FormControl>
                <Input
                  type="text"
                  {...field}
                  value={field.value || ""}
                  className="rounded-full placeholder:text-[13px] placeholder:text-gray-400"
                  placeholder="Enter your full name"
                />
              </FormControl>
              <FormMessage className="text-xs font-light text-red-500" />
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
                  className="rounded-full placeholder:text-[13px] placeholder:text-gray-400"
                  placeholder="Enter your phone number"
                />
              </FormControl>
              <FormMessage className="text-xs font-light text-red-500" />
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
                  className="rounded-full placeholder:text-[13px] placeholder:text-gray-400"
                />
              </FormControl>
              <FormMessage className="text-xs font-light text-red-500" />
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
                <div className="relative">
                  <Input
                    type={showPass ? "text" : "password"}
                    {...field}
                    value={field.value || ""}
                    className="rounded-full placeholder:text-[13px] placeholder:text-gray-400"
                    placeholder="*********"
                  />
                  <span
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-3 cursor-pointer"
                  >
                    {showPass ? (
                      <AiFillEyeInvisible className="text-neutral-content" />
                    ) : (
                      <AiFillEye className="text-neutral-content" />
                    )}
                  </span>
                </div>
              </FormControl>
              <FormMessage className="text-xs font-light text-red-500" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="rePassword"
          render={({ field }) => (
            <FormItem>
              <label>Re Password *</label>
              <FormControl>
                <div className="relative">
                  <Input
                    type={showPass ? "text" : "password"}
                    {...field}
                    value={field.value || ""}
                    className="rounded-full placeholder:text-[13px] placeholder:text-gray-400"
                    placeholder="*********"
                  />
                </div>
              </FormControl>
              <FormMessage className="text-xs font-light text-red-500" />
            </FormItem>
          )}
        />

        {error && <p className="text-xs text-red-500">{error}</p>}

        <Button
          type="submit"
          className="w-full rounded-full bg-primary text-base-100 text-base"
          disabled={isLoading}
        >
          {isLoading ? "Loading..." : "Register"}
        </Button>

        <div className="flex items-center justify-center gap-1 text-sm">
          <p className="text-neutral-content">Already have an account?</p>
          <Link to="/login" className="font-semibold text-neutral">
            Sign In
          </Link>
        </div>
      </form>
    </Form>
  );
}
