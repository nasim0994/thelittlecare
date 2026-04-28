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
import { Link, useLocation, useNavigate } from "react-router-dom";
import { type TResponse } from "@/interface/globalInterface";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import DatePicker from "react-multi-date-picker";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAppSelector } from "@/redux/hook/hooks";
import { useAddExpenseMutation } from "@/redux/features/accounts/expense/expenseApi";
import { useGetAllExpenseCategoryQuery } from "@/redux/features/accounts/expense/expenseCategoryApi";
import type { IExpenseCategory } from "@/interface/accounts/expenseInterface";
import { useGetAllPaymentMethodQuery } from "@/redux/features/accounts/paymentMethodApi";
import type { IPaymentMethod } from "@/interface/accounts/paymentMethodInterface";

export default function AddExpense() {
  const navigate = useNavigate();
  const location = useLocation();
  const { page, limit } = location.state || { page: 1, limit: 50 };
  const form = useForm();
  const { loggedUser } = useAppSelector((state) => state.auth);
  const [date, setDate] = useState<Date | null>(new Date());

  const { data } = useGetAllExpenseCategoryQuery({});
  const categories = data?.data || [];

  const { data: method } = useGetAllPaymentMethodQuery({ isActive: "true" });
  const paymentMethods = method?.data || [];

  const [addExpense, { isLoading }] = useAddExpenseMutation();
  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const newData = {
      ...data,
      amount: Number(data?.amount),
      date,
      addedBy: loggedUser?._id,
    };

    const res = (await addExpense(newData)) as TResponse;
    if (res?.data?.success) {
      form.reset();

      toast.success(res?.data?.message || "Expense added successfully!");
      navigate(`/admin/accounts/expense/all?page=${page}&limit=${limit}`);
    } else {
      toast.error(
        Array.isArray(res?.error?.data?.error) &&
          res?.error?.data?.error.length > 0
          ? `${res?.error?.data?.error[0]?.path || ""} ${
              res?.error?.data?.error[0]?.message || ""
            }`.trim()
          : res?.error?.data?.message || "Failed to add Expense!"
      );
      console.log(res);
    }
  };

  return (
    <section>
      <div className="bg-base-100 p-2 rounded shadow-lg flex justify-between items-center">
        <h2 className="font-medium">Add Expense </h2>
        <div>
          <Link
            to={`/admin/accounts/expense/all?page=${page}&limit=${limit}`}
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
                render={({ field }) => (
                  <FormItem>
                    <label>Category</label>
                    <FormControl>
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Expense Category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {categories?.map((category: IExpenseCategory) => (
                              <SelectItem
                                key={category?._id}
                                value={category?._id}
                              >
                                {category?.name}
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
                render={({ field }) => (
                  <FormItem>
                    <label>Payment Method</label>
                    <FormControl>
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select Payment Method" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {paymentMethods?.map((method: IPaymentMethod) => (
                              <SelectItem key={method?._id} value={method?._id}>
                                {method?.name}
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

              <div className="sm:col-span-2">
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
                {isLoading ? "Loading..." : "Add Expense"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
}
