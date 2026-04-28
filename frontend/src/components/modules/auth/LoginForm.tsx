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
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { loginZodValidation } from "./loginZodValidation";
import type { TResponse } from "@/interface/globalInterface";
import { useCustomerLoginMutation } from "@/redux/features/customer/customerApi";
import { verifyToken } from "@/utils/verifyToken";
import {
  customerLoggedIn,
  type TCustomer,
} from "@/redux/features/customer/customerSlice";
import { useAppSelector } from "@/redux/hook/hooks";

export default function LoginForm() {
  const { loggedCustomer, token } = useAppSelector((state) => state.customer);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const form = useForm({ resolver: zodResolver(loginZodValidation) });

  useEffect(() => {
    if (loggedCustomer || token) navigate(from, { replace: true });
  }, [navigate, token, loggedCustomer, from]);

  const [customerLogin, { isLoading }] = useCustomerLoginMutation();

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    setError(null);

    const res = (await customerLogin(data)) as TResponse;

    if (res?.data?.success) {
      const customer = verifyToken(res?.data?.data?.accessToken) as TCustomer;

      dispatch(
        customerLoggedIn({ customer, token: res?.data?.data?.accessToken })
      );
      toast.success(res?.data?.message || "Logged in successfully");
      setError(null);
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
          name="phone"
          render={({ field }) => (
            <FormItem>
              <label>Phone</label>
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
          name="password"
          render={({ field }) => (
            <FormItem>
              <label>Password</label>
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

        <div className="flex justify-end text-xs">
          <Link
            to="/forgot-password"
            className="text-neutral-content hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        {error && <p className="text-xs text-red-500">{error}</p>}

        <Button
          type="submit"
          className="w-full rounded-full bg-primary text-base-100 text-base"
          disabled={isLoading}
        >
          {isLoading ? "Loading..." : "Sign In"}
        </Button>

        <div className="flex items-center justify-center gap-1 text-sm">
          <p className="text-neutral-content">No have an account?</p>
          <Link to="/register" className="font-semibold text-neutral">
            Sign Up
          </Link>
        </div>
      </form>
    </Form>
  );
}
