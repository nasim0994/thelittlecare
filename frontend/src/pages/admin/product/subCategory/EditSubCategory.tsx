import type { ICategory } from "@/interface/categoryInterface";
import type { TResponse } from "@/interface/globalInterface";
import { useGetAllCategoryQuery } from "@/redux/features/category/categoryApi";
import {
  useGetSubCategoryByIdQuery,
  useUpdateSubCategoryMutation,
} from "@/redux/features/subCategory/subCategoryApi";
import toast from "react-hot-toast";
import { Link, useNavigate, useParams } from "react-router";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { BsArrowLeft } from "react-icons/bs";
import { useForm, type FieldValues, type SubmitHandler } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useEffect, useMemo } from "react";

export default function EditSubCategory() {
  const { id } = useParams();
  const navigate = useNavigate();
  const form = useForm();
  const { data } = useGetAllCategoryQuery({ fields: "name" });
  const categories = useMemo(() => data?.data || [], [data]);

  const { data: subCategoryData } = useGetSubCategoryByIdQuery(id);
  const subCategory = subCategoryData?.data;

  useEffect(() => {
    if (subCategory) {
      form.reset({ ...subCategory });
    }
    if (subCategory?.category && categories?.length > 0) {
      form.reset({ ...subCategory, category: subCategory?.category?._id });
    }
  }, [subCategory, form, categories]);

  const [updateSubCategory, { isLoading }] = useUpdateSubCategoryMutation();

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const res = (await updateSubCategory({ id, data })) as TResponse;
    if (res?.data?.success) {
      form.reset();

      toast.success(res?.data?.message || "Sub-category updated successfully!");
      navigate("/admin/product/sub-category/all");
    } else {
      toast.error(
        Array.isArray(res?.error?.data?.error) &&
          res?.error?.data?.error.length > 0
          ? `${res?.error?.data?.error[0]?.path || ""} ${
              res?.error?.data?.error[0]?.message || ""
            }`.trim()
          : res?.error?.data?.message || "Something went wrong!"
      );
      console.log(res);
    }
  };

  return (
    <section>
      <div className="bg-base-100 p-2 rounded shadow-lg flex justify-between items-center">
        <h2 className="font-medium">Edit Sub-Category</h2>
        <div>
          <Link to="/admin/product/sub-category/all" className="primary_btn">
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

            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <label>Category</label>
                  <FormControl>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select Category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          {categories?.map((category: ICategory) => (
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

            <div className="mt-3">
              <Button disabled={isLoading}>
                {isLoading ? "Loading..." : "Edit Sub-Category"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
}
