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
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { IPaymentMethod } from "@/interface/accounts/paymentMethodInterface";
import {
  useGetIncomeByIdQuery,
  useUpdateIncomeMutation,
} from "@/redux/features/accounts/incomeApi";
import { useGetAllPaymentMethodQuery } from "@/redux/features/accounts/paymentMethodApi";

export default function EditIncome() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { page, limit, startDate, endDate } = location.state || {
    page: 1,
    limit: 50,
  };

  const form = useForm();
  const { loggedUser } = useAppSelector((state) => state.auth);
  const [date, setDate] = useState<Date | null>(new Date());

  const { data } = useGetIncomeByIdQuery(id);
  const income = data?.data;

  const { data: method } = useGetAllPaymentMethodQuery({ isActive: "true" });
  const paymentMethods = method?.data || [];

  useEffect(() => {
    if (income) {
      form.reset({
        amount: income?.amount,
        note: income?.note,
        source: income?.source,
        paymentMethod: income?.paymentMethod?._id,
      });
      setDate(new Date(income?.date));
    }
  }, [income, form]);

  const [updateIncome, { isLoading }] = useUpdateIncomeMutation();
  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const newData = {
      date,
      amount: Number(data?.amount),
      source: data?.source,
      paymentMethod: data?.paymentMethod,
      note: data?.note || "",
      updatedBy: loggedUser?._id,
    };

    const res = (await updateIncome({ id, newData })) as TResponse;
    if (res?.data?.success) {
      form.reset();

      toast.success(res?.data?.message || "Income update successfully!");
      navigate(
        `/admin/accounts/income/all?page=${page}&limit=${limit}&startDate=${startDate}&endDate=${endDate}`
      );
    } else {
      toast.error(
        Array.isArray(res?.error?.data?.error) &&
          res?.error?.data?.error.length > 0
          ? `${res?.error?.data?.error[0]?.path || ""} ${
              res?.error?.data?.error[0]?.message || ""
            }`.trim()
          : res?.error?.data?.message || "Failed to edit Investment!"
      );
      console.log(res);
    }
  };

  return (
    <section>
      <div className="bg-base-100 p-2 rounded shadow-lg flex justify-between items-center">
        <h2 className="font-medium">Edit Income</h2>
        <div>
          <Link
            to={`/admin/accounts/income/all?page=${page}&limit=${limit}&startDate=${startDate}&endDate=${endDate}`}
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
                name="source"
                render={({ field }) => (
                  <FormItem>
                    <label>Source</label>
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
                {isLoading ? "Loading..." : "Edit Income"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
}
