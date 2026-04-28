import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useForm, type FieldValues, type SubmitHandler } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useUpdateProfileMutation } from "@/redux/features/user/userApi";
import type { TResponse } from "@/interface/globalInterface";
import { AiOutlineDelete } from "react-icons/ai";
import { updateLoggedUser } from "@/redux/features/user/authSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hook/hooks";

export default function MyProfile() {
  const { loggedUser } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const form = useForm();

  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    if (loggedUser?.name)
      form.reset({
        name: loggedUser?.name,
      });
  }, [loggedUser, form]);

  const [updateProfile, { isLoading }] = useUpdateProfileMutation();
  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const newData = {
      name: data?.name,
    };

    const formData = new FormData();
    if (file) formData.append("image", file as Blob);
    formData.append("data", JSON.stringify(newData));

    const res = (await updateProfile({
      id: loggedUser?._id,
      data: formData,
    })) as TResponse;

    if (res?.data?.success) {
      toast.success("Profile Update Success");
      dispatch(
        updateLoggedUser({
          name: res?.data?.data?.name,
          profileUrl: res?.data?.data?.profileUrl,
        })
      );
      form.reset();
      setFile(null);
    } else {
      toast.error(res?.error?.data?.message || "something went wrong!");
      console.log(res);
    }
  };

  return (
    <section>
      <div className="bg-base-100 p-2 rounded shadow-lg flex justify-between items-center">
        <h2 className="font-medium">My Profile</h2>
      </div>

      <div className="bg-base-100 p-4 rounded shadow-lg mt-1">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-3"
          >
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
              name="profileUrl"
              render={({ field }) => (
                <FormItem>
                  <label>Profile Image</label>
                  <FormControl>
                    <Input
                      type="file"
                      {...field}
                      value={field.value || ""}
                      className="cursor-pointer"
                      onChange={(e) => {
                        if (
                          e.target.files &&
                          e.target.files[0].size > 1024 * 1024
                        ) {
                          toast.error("File size must be less than 1MB");
                          return;
                        }

                        setFile(e.target.files?.[0] as File);
                      }}
                    />
                  </FormControl>
                  <FormMessage className="text-xs font-light" />
                </FormItem>
              )}
            />

            {loggedUser?.profileUrl && !file && (
              <div className="w-20 relative">
                <img
                  src={`${import.meta.env.VITE_BACKEND_URL}/${
                    loggedUser?.profileUrl
                  }`}
                  alt="profileUrl"
                  className="w-full object-cover rounded mb-4"
                />
              </div>
            )}

            {file && (
              <div className="w-20 relative">
                <img
                  src={URL.createObjectURL(file)}
                  alt="favicon"
                  className="w-full object-cover rounded mb-4"
                />

                <div
                  onClick={() => setFile(null)}
                  className="absolute top-0 right-0"
                >
                  <AiOutlineDelete className="cursor-pointer text-red-500 text-xl opacity-50 hover:opacity-100 duration-300" />
                </div>
              </div>
            )}

            <div className="mt-3">
              <Button disabled={isLoading}>
                {isLoading ? "Loading..." : "Submit"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
}
