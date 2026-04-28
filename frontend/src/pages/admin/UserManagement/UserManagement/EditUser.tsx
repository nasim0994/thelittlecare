import { BsArrowLeft } from "react-icons/bs";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import type { TResponse } from "@/interface/globalInterface";
import toast from "react-hot-toast";
import { useGetAllRoleQuery } from "@/redux/features/role/roleApi";
import type { IRole } from "@/interface/roleInterface";
import {
  useGetUserByIdQuery,
  useUpdateUserMutation,
} from "@/redux/features/user/userApi";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { type FieldValues, type SubmitHandler, useForm } from "react-hook-form";
import { useEffect } from "react";
import type { IUser } from "@/interface/userInterface";

export default function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();
  const form = useForm();

  const { data: userData } = useGetUserByIdQuery(id);
  const user: IUser = userData?.data;

  const { data } = useGetAllRoleQuery(null);
  const roles: IRole[] = data?.data;

  useEffect(() => {
    if (user) {
      form.reset({ ...user, role: user?.rolePermission });
    }
  }, [user, form]);

  const [editUser, { isLoading }] = useUpdateUserMutation();

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const res = (await editUser({ id, data })) as TResponse;
    if (res?.data?.success) {
      form.reset();
      toast.success("user update success");
      navigate("/admin/user-management/user/all");
    } else {
      toast.error(res?.error?.data?.message || "user update fail");
      console.log(res);
    }
  };

  return (
    <section>
      <div className="bg-base-100 p-2 rounded shadow-lg flex justify-between items-center">
        <h2 className="font-medium">Edit User</h2>
        <div>
          <Link to="/admin/user-management/user/all" className="primary_btn">
            <BsArrowLeft /> Back
          </Link>
        </div>
      </div>

      <div className="bg-base-100 p-3 rounded shadow-lg mt-1">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="mt-4 grid md:grid-cols-2 gap-3">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <label>User Name</label>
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
                name="designation"
                render={({ field }) => (
                  <FormItem>
                    <label>Designation</label>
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
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <label>Email</label>
                    <FormControl>
                      <Input
                        type="email"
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
                name="role"
                render={({ field }) => (
                  <FormItem>
                    <label>Role</label>
                    <FormControl>
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Role Permission" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {roles?.map((role) => (
                              <SelectItem key={role?._id} value={role?._id}>
                                {role?.name}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage className="text-xs font-light" />
                  </FormItem>
                )}
              />
            </div>

            <div className="mt-3">
              <Button disabled={isLoading}>
                {isLoading ? "Loading..." : "Edit User"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
}
