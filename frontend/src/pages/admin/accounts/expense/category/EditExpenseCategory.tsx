import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { type FieldValues, type SubmitHandler, useForm } from "react-hook-form";
import { BsArrowLeft } from "react-icons/bs";
import { Link, useNavigate, useParams } from "react-router-dom";
import { type TResponse } from "@/interface/globalInterface";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";
import {
  useGetExpenseCategoryByIdQuery,
  useUpdateExpenseCategoryMutation,
} from "@/redux/features/accounts/expense/expenseCategoryApi";

export default function EditExpenseCategory() {
  const { id } = useParams();
  const navigate = useNavigate();
  const form = useForm();

  const { data } = useGetExpenseCategoryByIdQuery(id);
  const service = data?.data;

  useEffect(() => {
    if (service) form.reset({ ...service });
  }, [service, form]);

  const [updateExpenseCategory, { isLoading }] =
    useUpdateExpenseCategoryMutation();

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const res = (await updateExpenseCategory({ id, data })) as TResponse;
    if (res?.data?.success) {
      form.reset();

      toast.success(
        res?.data?.message || "ExpenseCategory update successfully!"
      );
      navigate("/admin/accounts/expense/category/all");
    } else {
      toast.error(
        res?.error?.data?.message || "Failed to update ExpenseCategory!"
      );
      console.log(res);
    }
  };

  return (
    <section>
      <div className="bg-base-100 p-2 rounded shadow-lg flex justify-between items-center">
        <h2 className="font-medium">Edit Expense Category</h2>
        <div>
          <Link
            to="/admin/accounts/expense/category/all"
            className="primary_btn"
          >
            <BsArrowLeft /> Back
          </Link>
        </div>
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

            <div className="mt-3">
              <Button disabled={isLoading}>
                {isLoading ? "Loading..." : "Edit Category"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
}
