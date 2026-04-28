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
import {
  useGetInvestmentByIdQuery,
  useUpdateInvestmentMutation,
} from "@/redux/features/accounts/investmentApi";
import { useGetAllPaymentMethodQuery } from "@/redux/features/accounts/paymentMethodApi";
import type { IPaymentMethod } from "@/interface/accounts/paymentMethodInterface";

export default function EditInvestment() {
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

  const { data } = useGetInvestmentByIdQuery(id);
  const investment = data?.data;

  const { data: method } = useGetAllPaymentMethodQuery({ isActive: "true" });
  const paymentMethods = method?.data || [];

  useEffect(() => {
    if (investment) {
      form.reset({
        amount: investment?.amount,
        note: investment?.note,
        investBy: investment?.investBy,
        paymentMethod: investment?.paymentMethod?._id,
      });
      setDate(new Date(investment?.date));
    }
  }, [investment, form]);

  const [updateInvestment, { isLoading }] = useUpdateInvestmentMutation();
  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const newData = {
      amount: Number(data?.amount),
      date,
      note: data?.note || "",
      updatedBy: loggedUser?._id,
      investBy: data?.investBy,
      paymentMethod: data?.paymentMethod,
    };

    const res = (await updateInvestment({ id, newData })) as TResponse;
    if (res?.data?.success) {
      form.reset();

      toast.success(res?.data?.message || "Investment update successfully!");
      navigate(
        `/admin/accounts/investment/all?page=${page}&limit=${limit}&startDate=${startDate}&endDate=${endDate}`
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
        <h2 className="font-medium">Edit Investment </h2>
        <div>
          <Link
            to={`/admin/accounts/investment/all?page=${page}&limit=${limit}&startDate=${startDate}&endDate=${endDate}`}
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
                name="investBy"
                render={({ field }) => (
                  <FormItem>
                    <label>Invest By</label>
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

            <div className="mt-3">
              <Button disabled={isLoading}>
                {isLoading ? "Loading..." : "Edit Investment"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
}
