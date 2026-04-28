import type { ICategory } from "@/interface/categoryInterface";
import type { TResponse } from "@/interface/globalInterface";
import { useGetAllCategoryQuery } from "@/redux/features/category/categoryApi";
import { useGetAllSubCategoryQuery } from "@/redux/features/subCategory/subCategoryApi";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router";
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
import { useState } from "react";
import { useAddSubSubCategoryMutation } from "@/redux/features/subSubCategory/subSubCategoryApi";

export default function AddSubSubCategory() {
  const navigate = useNavigate();
  const form = useForm();
  const [selectedCategory, setSelectedCategory] = useState<string>("");

  const { data } = useGetAllCategoryQuery({});
  const categories = data?.data || [];

  const { data: subCategory } = useGetAllSubCategoryQuery({
    category: selectedCategory,
  });
  const subCategories = subCategory?.data || [];

  const [addSubSubCategory, { isLoading }] = useAddSubSubCategoryMutation();

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const newData = { ...data, category: selectedCategory };

    const res = (await addSubSubCategory(newData)) as TResponse;
    if (res?.data?.success) {
      form.reset();

      toast.success("Sub Sub-category added successfully!");
      navigate("/admin/product/sub-sub-category/all");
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
        <h2 className="font-medium">Add Sub Sub-Category</h2>
        <div>
          <Link
            to="/admin/product/sub-sub-category/all"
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
                  <label>Name *</label>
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
              render={() => (
                <FormItem>
                  <label>Category *</label>
                  <FormControl>
                    <Select
                      value={selectedCategory}
                      onValueChange={(value) => setSelectedCategory(value)}
                    >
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

            <FormField
              control={form.control}
              name="subCategory"
              render={({ field }) => (
                <FormItem>
                  <label>Sub Category</label>
                  <FormControl>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select Sub Category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          {selectedCategory &&
                            subCategories?.map((category: ICategory) => (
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
                {isLoading ? "Loading..." : "Add Sub Sub-Category"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
}
