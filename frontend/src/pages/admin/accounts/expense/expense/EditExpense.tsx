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
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { type TResponse } from "@/interface/globalInterface";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import DatePicker from "react-multi-date-picker";
import { useAppSelector } from "@/redux/hook/hooks";
import {
  useGetExpenseByIdQuery,
  useUpdateExpenseMutation,
} from "@/redux/features/accounts/expense/expenseApi";
import { useGetAllExpenseCategoryQuery } from "@/redux/features/accounts/expense/expenseCategoryApi";
import type { IExpenseCategory } from "@/interface/accounts/expenseInterface";
import { useGetAllPaymentMethodQuery } from "@/redux/features/accounts/paymentMethodApi";
import type { IPaymentMethod } from "@/interface/accounts/paymentMethodInterface";
import Spinner from "@/components/shared/Spinner";

export default function EditExpense() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { page, limit, startDate, endDate, category } = location.state || {
    page: 1,
    limit: 50,
  };
  const form = useForm();
  const { loggedUser } = useAppSelector((state) => state.auth);
  const [date, setDate] = useState<Date | null>(new Date());
  const [paymentMethod, setPaymentMethod] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");

  const { data: expenseData, isLoading: loading } = useGetExpenseByIdQuery(id);
  const expense = expenseData?.data;

  const { data } = useGetAllExpenseCategoryQuery({});
  const categories = data?.data || [];

  const { data: method } = useGetAllPaymentMethodQuery({ isActive: "true" });
  const paymentMethods = method?.data || [];

  useEffect(() => {
    if (expense) {
      form.reset({
        amount: expense?.amount,
        note: expense?.note,
        approvedBy: expense?.approvedBy,
        purpose: expense?.purpose,
      });
      setDate(new Date(expense?.date));
      setPaymentMethod(expense?.paymentMethod?._id);
      setSelectedCategory(expense?.category?._id);
    }
  }, [expense, form]);

  const [updateExpense, { isLoading }] = useUpdateExpenseMutation();
  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const newData = {
      ...data,
      amount: Number(data?.amount),
      date,
      updatedBy: loggedUser?._id,
      paymentMethod,
      category: selectedCategory,
    };

    const res = (await updateExpense({ id, newData })) as TResponse;
    if (res?.data?.success) {
      form.reset();

      toast.success(res?.data?.message || "Expense update successfully!");
      navigate(
        `/admin/accounts/expense/all?page=${page}&limit=${limit}&category=${category}&startDate=${startDate}&endDate=${endDate}`
      );
    } else {
      toast.error(
        Array.isArray(res?.error?.data?.error) &&
          res?.error?.data?.error.length > 0
          ? `${res?.error?.data?.error[0]?.path || ""} ${
              res?.error?.data?.error[0]?.message || ""
            }`.trim()
          : res?.error?.data?.message || "Failed to edit Expense!"
      );
      console.log(res);
    }
  };

  if (loading) return <Spinner />;

  return (
    <section>
      <div className="bg-base-100 p-2 rounded shadow-lg flex justify-between items-center">
        <h2 className="font-medium">Edit Expense </h2>
        <div>
          <Link
            to={`/admin/accounts/expense/all?page=${page}&limit=${limit}&category=${category}&startDate=${startDate}&endDate=${endDate}`}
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
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label>Date</label>
                <div className="date_ranger">
                  <DatePicker
                    value={date}
                    onChange={(date) =>
                      setDate(date ? new Date(date.toDate()) : null)
                    }
                    rangeHover
                    highlightToday
                    shadow={false}
                    multiple={false}
                    format="DD MMM YYYY"
                  />
                </div>
              </div>

              <FormField
                control={form.control}
                name="category"
                render={() => (
                  <FormItem>
                    <label>Category</label>
                    <FormControl>
                      <select
                        value={selectedCategory || ""}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                      >
                        {categories?.map((category: IExpenseCategory) => (
                          <option key={category?._id} value={category?._id}>
                            {category?.name}
                          </option>
                        ))}
                      </select>
                    </FormControl>
                    <FormMessage className="text-xs font-light" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="purpose"
                render={({ field }) => (
                  <FormItem>
                    <label>Purpose</label>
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
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <label>Amount</label>
                    <FormControl>
                      <Input
                        type="number"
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
                name="paymentMethod"
                render={() => (
                  <FormItem>
                    <label>Payment Method</label>
                    <FormControl>
                      <select
                        value={paymentMethod || ""}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      >
                        {paymentMethods?.map((method: IPaymentMethod) => (
                          <option key={method?._id} value={method?._id}>
                            {method?.name}
                          </option>
                        ))}
                      </select>
                    </FormControl>
                    <FormMessage className="text-xs font-light" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="approvedBy"
                render={({ field }) => (
                  <FormItem>
                    <label>Approved By</label>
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

              <div>
                <FormField
                  control={form.control}
                  name="note"
                  render={({ field }) => (
                    <FormItem>
                      <label>Note</label>
                      <FormControl>
                        <Input
                          type="text"
                          {...field}
                          value={field.value || ""}
                        />
                      </FormControl>
                      <FormMessage className="text-xs font-light" />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <div>
              <Button disabled={isLoading}>
                {isLoading ? "Loading..." : "Edit Expense"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
}
