import { Button } from "@/components/ui/button";
import {
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { TResponse } from "@/interface/globalInterface";
import type { IFundTransfer } from "@/interface/accounts/fundTransferInterface";
import type { IPaymentMethod } from "@/interface/accounts/paymentMethodInterface";
import { useGetAllPaymentMethodQuery } from "@/redux/features/accounts/paymentMethodApi";
import { useUpdateFundTransferMutation } from "@/redux/features/accounts/fundTransferApi";

export default function EditFundTransferModal({
  selectedFundTransfer,
  setOpen,
}: {
  selectedFundTransfer: IFundTransfer | null;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const form = useForm({
    values: {
      ...selectedFundTransfer,
      fromPaymentMethod: selectedFundTransfer?.fromPaymentMethod?._id,
      toPaymentMethod: selectedFundTransfer?.toPaymentMethod?._id,
    },
  });

  const { data } = useGetAllPaymentMethodQuery({ isActive: "true" });
  const paymentMethods = data?.data || [];

  const [updateFundTransfer, { isLoading }] = useUpdateFundTransferMutation();
  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const newData = {
      ...data,
      amount: Number(data.amount),
    };

    const res = (await updateFundTransfer({
      id: selectedFundTransfer?._id,
      data: newData,
    })) as TResponse;

    if (res?.data?.success) {
      form.reset();
      setOpen(false);
      toast.success(
        res?.data?.message || "Fund Transfer updated successfully!"
      );
    } else {
      toast.error(
        Array.isArray(res?.error?.data?.error) &&
          res?.error?.data?.error.length > 0
          ? `${res?.error?.data?.error[0]?.path || ""} ${
              res?.error?.data?.error[0]?.message || ""
            }`.trim()
          : res?.error?.data?.message || "Fund Transfer update failed!"
      );
      console.log(res);
    }
  };

  return (
    <DialogContent className="max-w-xl">
      <DialogHeader>
        <DialogTitle>Edit Fund Transfer</DialogTitle>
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
                      <Input type="text" {...field} value={field.value || ""} />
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
              {isLoading ? "Loading..." : "Edit Fund Transfer"}
            </Button>
          </form>
        </Form>
      </div>
    </DialogContent>
  );
}
