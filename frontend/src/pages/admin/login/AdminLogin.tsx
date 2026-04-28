import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useLocation, useNavigate } from "react-router-dom";
import { AiFillEyeInvisible } from "react-icons/ai";
import { AiFillEye } from "react-icons/ai";
import { useEffect, useState } from "react";
import { type FieldValues, type SubmitHandler, useForm } from "react-hook-form";
import { useLoginMutation } from "@/redux/features/user/authApi";
import { toast } from "react-hot-toast";
import { useAppDispatch, useAppSelector } from "@/redux/hook/hooks";
import { verifyToken } from "@/utils/verifyToken";
import { type TUser, userLoggedIn } from "@/redux/features/user/authSlice";
import type { TResponse } from "@/interface/globalInterface";

export default function AdminLogin() {
  const { loggedUser, token } = useAppSelector((state) => state.auth);
  const [showPass, setShowPass] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const form = useForm();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/admin/dashboard";
  const [login, { isLoading }] = useLoginMutation();

  useEffect(() => {
    if (loggedUser || token) navigate(from, { replace: true });
  }, [navigate, token, loggedUser, from]);

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    if (!data.email || !data.password) {
      toast.error("Please fill all the fields");
      setErrorMessage("Please fill all the fields");
      return;
    }

    const res = (await login(data)) as TResponse;

    if (res?.data?.success) {
      const user = verifyToken(res?.data?.data?.accessToken) as TUser;

      dispatch(userLoggedIn({ user, token: res?.data?.data?.accessToken }));
      setErrorMessage("");

      navigate(from, { replace: true });
    } else {
      setErrorMessage(res?.error?.data?.message || "Something went wrong");
      console.log(res);
    }
  };

  return (
    <section className="grid md:grid-cols-2 h-screen w-full">
      <div className="h-full relative hidden md:block">
        <img
          src="/images/login_bg.jpg"
          alt="login_image"
          className="w-full h-full object-cover"
        />

        <div className="absolute top-0 left-0 h-full w-full bg-primary/70">
          <div className="px-20 text-center h-full flex justify-center items-center flex-col text-base-100">
            <h1 className="text-4xl font-bold text-white">
              Welcome Back, Admin!
            </h1>
            <p className="text-sm mt-2 text-gray-200">
              Manage your e-commerce dashboard to efficiently manage products,
              track orders, monitor sales, and handle customer queries—all in
              one place. Your store’s performance and insights are just a login
              away.
            </p>
          </div>
        </div>
      </div>

      <div className="h-full flex justify-center items-center bg-base-100">
        <div className="w-[90%] sm:w-[430px]">
          <div className="text-center mb-10">
            <h2 className="font-semibold text-4xl text-neutral">Login</h2>
            <p className="text-sm mt-3 text-neutral-content">
              Enter your admin credentials to securely access your dashboard.
              Make sure your password is kept confidential.
            </p>
          </div>

          <Form {...form}>
            <form
              className="flex flex-col gap-4"
              onSubmit={form.handleSubmit(onSubmit)}
            >
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    {/* <label>Email</label> */}
                    <FormControl>
                      <Input
                        type="email"
                        {...field}
                        value={field.value || ""}
                        placeholder="Enter your email"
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
                    {/* <label>Password</label> */}
                    <FormControl>
                      <div className="relative">
                        <Input
                          type={showPass ? "text" : "password"}
                          {...field}
                          value={field.value || ""}
                          placeholder="*********"
                        />
                        <span
                          onClick={() => setShowPass(!showPass)}
                          className="absolute top-3 right-3 cursor-pointer"
                        >
                          {showPass ? (
                            <AiFillEyeInvisible className="text-neutral-content" />
                          ) : (
                            <AiFillEye className="text-neutral-content" />
                          )}
                        </span>
                      </div>
                    </FormControl>
                    <FormMessage className="text-xs font-light" />
                  </FormItem>
                )}
              />

              {errorMessage && (
                <small className="text-red-500">{errorMessage}</small>
              )}

              <Button
                type="submit"
                className="text-[15px]"
                disabled={isLoading}
              >
                {isLoading ? "Loading..." : "Login"}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </section>
  );
}
