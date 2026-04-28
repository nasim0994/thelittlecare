import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { AiOutlinePlusCircle } from "react-icons/ai";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useForm, type FieldValues, type SubmitHandler } from "react-hook-form";
import toast from "react-hot-toast";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { TResponse } from "@/interface/globalInterface";
import { useAddFundTransferMutation } from "@/redux/features/accounts/fundTransferApi";
import { useGetAllPaymentMethodQuery } from "@/redux/features/accounts/paymentMethodApi";
import type { IPaymentMethod } from "@/interface/accounts/paymentMethodInterface";

export default function AddFundTransferModal() {
  const [open, setOpen] = useState(false);
  const form = useForm();

  const { data } = useGetAllPaymentMethodQuery({ isActive: "true" });
  const paymentMethods = data?.data || [];

  const [addFundTransfer, { isLoading }] = useAddFundTransferMutation();
  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const newData = { ...data, amount: Number(data.amount) };

    const res = (await addFundTransfer(newData)) as TResponse;
    if (res?.data?.success) {
      form.reset();
      setOpen(false);
      toast.success(res?.data?.message || "Fund Transfer success");
    } else {
      toast.error(
        Array.isArray(res?.error?.data?.error) &&
          res?.error?.data?.error.length > 0
          ? `${res?.error?.data?.error[0]?.path || ""} ${
              res?.error?.data?.error[0]?.message || ""
            }`.trim()
          : res?.error?.data?.message || "Fund Transfer failed!"
      );
      console.log(res);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="primary_btn">
        <AiOutlinePlusCircle className="text-base" />
        <span>Add New</span>
      </DialogTrigger>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>Add New Fund Transfer</DialogTitle>
        </DialogHeader>

        <div>
          <Form {...form}>
            <form
              className="flex flex-col gap-4"
              onSubmit={form.handleSubmit(onSubmit)}
            >
              <div className="grid grid-cols-2 gap-3">
                <FormField
                  control={form.control}
                  name="fromPaymentMethod"
                  render={({ field }) => (
                    <FormItem>
                      <label>From Payment Method</label>
                      <FormControl>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value || ""}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              {paymentMethods?.map((method: IPaymentMethod) => (
                                <SelectItem value={method?._id}>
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
                  name="toPaymentMethod"
                  render={({ field }) => (
                    <FormItem>
                      <label>To Payment Method</label>
                      <FormControl>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value || ""}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              {paymentMethods?.map((method: IPaymentMethod) => (
                                <SelectItem value={method?._id}>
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
                  name="amount"
                  render={({ field }) => (
                    <FormItem>
                      <label>Amount</label>
                      <FormControl>
                        <Input
                          type="number"
                          {...field}
                          value={field.value || ""}
                        />
                      </FormControl>
                      <FormMessage className="text-xs font-light" />
                    </FormItem>
                  )}
                />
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

              <Button
                type="submit"
                className="w-full rounded bg-primary text-base-100 text-[15px]"
                disabled={isLoading}
              >
                {isLoading ? "Loading..." : "Fund Transfer"}
              </Button>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
