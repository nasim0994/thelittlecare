import type { ICategory } from "@/interface/categoryInterface";
import type { TResponse } from "@/interface/globalInterface";
import { useGetAllCategoryQuery } from "@/redux/features/category/categoryApi";
import { useGetAllSubCategoryQuery } from "@/redux/features/subCategory/subCategoryApi";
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
import { useEffect, useState } from "react";
import {
  useGetSubSubCategoryByIdQuery,
  useUpdateSubSubCategoryMutation,
} from "@/redux/features/subSubCategory/subSubCategoryApi";
import type { ISubCategory } from "@/interface/subCategoryInterface";

export default function EditSubSubCategory() {
  const { id } = useParams();
  const navigate = useNavigate();
  const form = useForm();
  const [selectedCategory, setSelectedCategory] = useState<string>("");

  const { data } = useGetAllCategoryQuery({});
  const categories = data?.data || [];

  const { data: subCategory } = useGetAllSubCategoryQuery({
    category: selectedCategory,
  });
  const subCategories = subCategory?.data || [];

  const { data: subSubSubCategoryData } = useGetSubSubCategoryByIdQuery(id);
  const subSubCategory = subSubSubCategoryData?.data;

  useEffect(() => {
    if (subSubCategory) {
      form.reset({
        name: subSubCategory?.name,
        subCategory: subSubCategory?.subCategory?._id,
      });
      setSelectedCategory(subSubCategory?.category?._id);
    }
  }, [subSubCategory, form]);

  const [updateSubSubCategory, { isLoading }] =
    useUpdateSubSubCategoryMutation();

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const newData = { ...data, category: selectedCategory };

    const res = (await updateSubSubCategory({
      id,
      data: newData,
    })) as TResponse;
    if (res?.data?.success) {
      form.reset();

      toast.success("Sub Sub-category updated successfully!");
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
        <h2 className="font-medium">Edit Sub Sub-Category</h2>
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
              render={() => (
                <FormItem>
                  <label>Category *</label>
                  <FormControl>
                    <Select
                      value={selectedCategory || subSubCategory?.category?._id}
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
                    <Select
                      value={field.value || subSubCategory?.subCategory?._id}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select Sub Category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          {subCategories?.map((subCategory: ISubCategory) => (
                            <SelectItem
                              key={subCategory?._id}
                              value={subCategory?._id}
                            >
                              {subCategory?.name}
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
                {isLoading ? "Loading..." : "Edit Sub Sub-Category"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
}
