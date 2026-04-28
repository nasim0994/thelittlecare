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
import { useAddPaymentMethodMutation } from "@/redux/features/accounts/paymentMethodApi";
import type { TResponse } from "@/interface/globalInterface";
import { PaymentMethod } from "@/constants/paymentMethod";

export default function AddPaymentMethodModal() {
  const [open, setOpen] = useState(false);
  const form = useForm();

  const [addPaymentMethod, { isLoading }] = useAddPaymentMethodMutation();
  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const newData = { ...data, balance: Number(data.balance) };
    const res = (await addPaymentMethod(newData)) as TResponse;
    if (res?.data?.success) {
      form.reset();
      setOpen(false);
      toast.success(res?.data?.message || "Payment Method added successfully!");
    } else {
      toast.error(
        Array.isArray(res?.error?.data?.error) &&
          res?.error?.data?.error.length > 0
          ? `${res?.error?.data?.error[0]?.path || ""} ${
              res?.error?.data?.error[0]?.message || ""
            }`.trim()
          : res?.error?.data?.message || "Customer add failed!"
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
          <DialogTitle>Add New Payment Method</DialogTitle>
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
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <label>Name</label>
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

                <FormField
                  control={form.control}
                  name="type"
                  render={({ field }) => (
                    <FormItem>
                      <label>Type</label>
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
                              <SelectItem value={PaymentMethod.cash}>
                                Cash
                              </SelectItem>
                              <SelectItem value={PaymentMethod.bank}>
                                Bank
                              </SelectItem>
                              <SelectItem value={PaymentMethod.mobileBanking}>
                                Mobile Banking
                              </SelectItem>
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage className="text-xs font-light" />
                    </FormItem>
                  )}
                />

                {form.watch("type") !== PaymentMethod.cash && (
                  <>
                    <FormField
                      control={form.control}
                      name="accNumber"
                      render={({ field }) => (
                        <FormItem>
                          <label>Account Number</label>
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
                    <FormField
                      control={form.control}
                      name="accHolderName"
                      render={({ field }) => (
                        <FormItem>
                          <label>Account Holder Name</label>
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
                    {form.watch("type") === PaymentMethod.bank && (
                      <>
                        <FormField
                          control={form.control}
                          name="bankName"
                          render={({ field }) => (
                            <FormItem>
                              <label>Bank Name</label>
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

                        <FormField
                          control={form.control}
                          name="branch"
                          render={({ field }) => (
                            <FormItem>
                              <label>Branch Name</label>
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
                      </>
                    )}
                  </>
                )}

                <FormField
                  control={form.control}
                  name="balance"
                  render={({ field }) => (
                    <FormItem>
                      <label>Initial Balance</label>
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
              </div>

              <Button
                type="submit"
                className="w-full rounded bg-primary text-base-100 text-[15px]"
                disabled={isLoading}
              >
                {isLoading ? "Loading..." : "Add Payment Method"}
              </Button>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
