import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useForm, type FieldValues, type SubmitHandler } from "react-hook-form";
import { BsArrowLeft } from "react-icons/bs";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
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
import {
  useGetAssetByIdQuery,
  useUpdateAssetMutation,
} from "@/redux/features/accounts/asset/assetApi";
import { useGetAllAssetCategoryQuery } from "@/redux/features/accounts/asset/assetCategoryApi";
import type { TResponse } from "@/interface/globalInterface";
import type { IAssetCategory } from "@/interface/accounts/assetInterface";

export default function EditAsset() {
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

  const { data: AssetData } = useGetAssetByIdQuery(id);
  const Asset = AssetData?.data;

  useEffect(() => {
    if (Asset) {
      form.reset({
        category: Asset?.category?._id,
        amount: Asset?.amount,
        note: Asset?.note,
        name: Asset?.name,
        quantity: Asset?.quantity,
      });
      setDate(new Date(Asset?.date));
    }
  }, [Asset, form]);

  const { data } = useGetAllAssetCategoryQuery({});
  const categories = data?.data || [];

  const [updateAsset, { isLoading }] = useUpdateAssetMutation();
  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const newData = {
      ...data,
      amount: Number(data?.amount),
      quantity: Number(data?.quantity),
      date,
      updatedBy: loggedUser?._id,
    };

    const res = (await updateAsset({ id, newData })) as TResponse;
    if (res?.data?.success) {
      form.reset();

      toast.success(res?.data?.message || "Asset update successfully!");
      navigate(
        `/admin/accounts/asset/all?page=${page}&limit=${limit}&category=${category}&startDate=${startDate}&endDate=${endDate}`
      );
    } else {
      toast.error(
        Array.isArray(res?.error?.data?.error) &&
          res?.error?.data?.error.length > 0
          ? `${res?.error?.data?.error[0]?.path || ""} ${
              res?.error?.data?.error[0]?.message || ""
            }`.trim()
          : res?.error?.data?.message || "Failed to edit Asset!"
      );
      console.log(res);
    }
  };

  return (
    <section>
      <div className="bg-base-100 p-2 rounded shadow-lg flex justify-between items-center">
        <h2 className="font-medium">Edit Asset </h2>
        <div>
          <Link
            to={`/admin/accounts/asset/all?page=${page}&limit=${limit}&category=${category}&startDate=${startDate}&endDate=${endDate}`}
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
            <div className="grid sm:grid-cols-3 md:grid-cols-4 gap-3">
              <div>
                <label>Onboard Date</label>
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
                    format="DD/MM/YYYY"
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
                          <SelectValue placeholder="Asset Category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {categories?.map((category: IAssetCategory) => (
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
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <label>Asset Name</label>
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
                name="quantity"
                render={({ field }) => (
                  <FormItem>
                    <label>Asset Quantity</label>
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
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <label>Asset Amount</label>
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

              <div className="sm:col-span-2 md:col-span-3">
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
                {isLoading ? "Loading..." : "Edit Asset"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
}
