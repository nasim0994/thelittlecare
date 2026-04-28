import { useGetAllBrandQuery } from "@/redux/features/brand/brandApi";
import { useGetAllCategoryQuery } from "@/redux/features/category/categoryApi";
import { useGetAllProductQuery } from "@/redux/features/product/productApi";
import { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { useGetAllSubCategoryQuery } from "@/redux/features/subCategory/subCategoryApi";
import type { ICategory } from "@/interface/categoryInterface";
import type { IBrand } from "@/interface/brandInterface";
import type { ISubCategory } from "@/interface/subCategoryInterface";
import { useGetAllSubSubCategoryQuery } from "@/redux/features/subSubCategory/subSubCategoryApi";
import type { ISubSubCategory } from "@/interface/subSubCategoryInterface";
import type { IProduct } from "@/interface/productInterface";
import { useAppSelector } from "@/redux/hook/hooks";
import type { ICustomer } from "@/interface/customerInterface";
import PosProductCard from "@/components/modules/admin/pos/PosProductCard";
import PosCustomer from "@/components/modules/admin/pos/PosCustomer";
import OrderItems from "@/components/modules/admin/pos/OrderItems";
import { useAddOrderMutation } from "@/redux/features/order/orderApi";
import type { TResponse } from "@/interface/globalInterface";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { clearPosCart } from "@/redux/features/cart/posCartSlice";
import { currencyFormatter } from "@/utils/currencyFormatter";
import { useGetAllPaymentMethodQuery } from "@/redux/features/accounts/paymentMethodApi";
import type { IPaymentMethod } from "@/interface/accounts/paymentMethodInterface";

type Payment = { method: string; amount: string };

export default function POS() {
  const dispatch = useDispatch();
  const { posCarts } = useAppSelector((state) => state.posCart);
  const [currentPage, setCurrentPage] = useState<number | string>(1);
  const [search, setSearch] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>("");
  const [selectedSubSubCategory, setSelectedSubSubCategory] =
    useState<string>("");
  const [selectedBrand, setSelectedBrand] = useState<string>("");

  const [selectedCustomer, setSelectedCustomer] = useState<ICustomer | null>(
    null
  );

  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [address, setAddress] = useState<string>("");
  const [note, setNote] = useState<string>("");
  const [shippingCharge, setShippingCharge] = useState<number | string>("");
  const [discount, setDiscount] = useState<number | string>("");

  const [payments, setPayments] = useState<Payment[]>([
    { method: "", amount: "" },
  ]);

  const handleAddPaymentRow = () => {
    setPayments([...payments, { method: "", amount: "" }]);
  };

  const handlePaymentChange = (
    index: number,
    field: keyof Payment,
    value: string
  ) => {
    const newPayments = [...payments];
    newPayments[index] = { ...newPayments[index], [field]: value } as Payment;
    setPayments(newPayments);
  };

  const handleRemovePaymentRow = (index: number) => {
    const newPayments = payments.filter((_, i) => i !== index);
    setPayments(
      newPayments.length ? newPayments : [{ method: "", amount: "" }]
    );
  };

  const subTotal = posCarts?.reduce((acc, item) => {
    const finalPrice = item.price * item.quantity;
    return acc + finalPrice;
  }, 0);

  useEffect(() => {
    if (selectedCustomer) {
      setCustomerName(selectedCustomer.name);
      setCustomerPhone(selectedCustomer.phone);
      setCustomerEmail(selectedCustomer?.email || "");
      setAddress(selectedCustomer?.address || "");
    }
  }, [selectedCustomer]);

  const { data: category } = useGetAllCategoryQuery({});
  const categories = category?.data || [];

  const { data: subCategory } = useGetAllSubCategoryQuery({
    category: selectedCategory,
  });
  const subCategories = subCategory?.data || [];

  const { data: subSubCategory } = useGetAllSubSubCategoryQuery({
    subCategory: selectedSubCategory,
  });
  const subSubCategories = subSubCategory?.data || [];

  const { data: brand } = useGetAllBrandQuery({});
  const brands = brand?.data || [];

  const { data } = useGetAllProductQuery({
    limit: 20,
    page: currentPage,
    search,
    category: selectedCategory,
    subCategory: selectedSubCategory,
    subSubCategory: selectedSubSubCategory,
    brand: selectedBrand,
  });
  const products = data?.data || [];

  const { data: paymentMethodData } = useGetAllPaymentMethodQuery({
    isActive: true,
  });
  const paymentMethods = paymentMethodData?.data || [];

  const [addOrder, { isLoading }] = useAddOrderMutation();

  const handlePlaceOrder = async () => {
    if (posCarts?.length < 1) {
      return alert("Please add some products to the cart");
    }

    const data = {
      customer: {
        name: customerName,
        phone: customerPhone,
        email: customerEmail,
        address: address,
      },
      shippingInfo: {
        address,
        note: note || "",
      },
      shippingCharge: Number(shippingCharge) || 0,
      products: posCarts?.map((item) => ({
        productId: item?._id,
        quantity: Number(item?.quantity),
        sku: item?.sku,
        price: Number(item?.price),
      })),
      posDiscount: Number(discount) || 0,
      orderType: "pos",
      posPayments: payments
        .filter((pay) => pay.method && pay.amount)
        .map((pay) => ({
          method: pay.method,
          amount: Number(pay.amount),
        })),
    };

    const res = (await addOrder(data)) as TResponse;
    if (res?.data?.success) {
      toast.success(res?.data?.message || "Order placed successfully!");
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setAddress("");
      setSelectedCustomer(null);
      setShippingCharge("");
      setDiscount("");
      setPayments([{ method: "", amount: "" }]);
      dispatch(clearPosCart());
    } else {
      toast.error(
        Array.isArray(res?.error?.data?.error) &&
          res?.error?.data?.error.length > 0
          ? `${res?.error?.data?.error[0]?.path || ""} ${res?.error?.data?.error[0]?.message || ""
            }`.trim()
          : res?.error?.data?.message || "Something went wrong!"
      );
      console.log(res);
    }
  };

  return (
    <section>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <div className="bg-base-100 rounded p-2">
            <div className="flex flex-wrap items-center gap-2 text-sm text-neutral">
              <div>
                <Input
                  placeholder="search product..."
                  className="w-60"
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  value={search}
                />
              </div>

              <Select
                value={selectedCategory}
                onValueChange={(value) => setSelectedCategory(value)}
              >
                <SelectTrigger className="min-w-28 w-max text-[13px]">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="null">All</SelectItem>
                    {categories?.map((category: ICategory) => (
                      <SelectItem key={category?._id} value={category?._id}>
                        {category?.name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>

              <Select
                value={selectedSubCategory}
                onValueChange={(value) => setSelectedSubCategory(value)}
              >
                <SelectTrigger className="min-w-28 w-max text-[13px]">
                  <SelectValue placeholder="Filter by sub-category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="null">All</SelectItem>
                    {selectedCategory &&
                      subCategories?.map((category: ISubCategory) => (
                        <SelectItem key={category?._id} value={category?._id}>
                          {category?.name}
                        </SelectItem>
                      ))}
                  </SelectGroup>
                </SelectContent>
              </Select>

              <Select
                value={selectedSubSubCategory}
                onValueChange={(value) => setSelectedSubSubCategory(value)}
              >
                <SelectTrigger className="min-w-28 w-max text-[13px]">
                  <SelectValue placeholder="Filter by sub-sub-category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="null">All</SelectItem>
                    {selectedSubCategory &&
                      subSubCategories?.map((category: ISubSubCategory) => (
                        <SelectItem key={category?._id} value={category?._id}>
                          {category?.name}
                        </SelectItem>
                      ))}
                  </SelectGroup>
                </SelectContent>
              </Select>

              <Select
                value={selectedBrand}
                onValueChange={(value) => setSelectedBrand(value)}
              >
                <SelectTrigger className="min-w-28 w-max text-[13px]">
                  <SelectValue placeholder="Filter by brand" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="null">All</SelectItem>
                    {brands?.map((brand: IBrand) => (
                      <SelectItem key={brand?._id} value={brand?._id}>
                        {brand?.name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-2">
            {products?.map((product: IProduct) => (
              <PosProductCard key={product?._id} product={product} />
            ))}
          </div>
        </div>

        <div className="bg-base-100 sticky top-2 p-2 h-[91vh] rounded flex flex-col justify-between">
          <div>
            <PosCustomer
              customerName={customerName}
              setCustomerName={setCustomerName}
              setCustomerPhone={setCustomerPhone}
              setCustomerEmail={setCustomerEmail}
              setAddress={setAddress}
              selectedCustomer={selectedCustomer}
              setSelectedCustomer={setSelectedCustomer}
              setNote={setNote}
            />

            <OrderItems />
          </div>

          <div>
            <div className="grid grid-cols-2 gap-1">
              <div>
                <Input
                  type="number"
                  value={shippingCharge}
                  onChange={(e) => setShippingCharge(Number(e.target.value))}
                  placeholder="shipping charge (optional)"
                  className="placeholder:text-xs"
                />
              </div>

              <div>
                <Input
                  type="number"
                  value={discount}
                  onChange={(e) => setDiscount(Number(e.target.value))}
                  placeholder="discount (optional)"
                  className="placeholder:text-xs"
                />
              </div>
            </div>

            {payments.map((pay, index) => (
              <div key={index} className="mt-1 flex items-center gap-1">
                <Select
                  value={pay.method}
                  onValueChange={(value) =>
                    handlePaymentChange(index, "method", value)
                  }
                >
                  <SelectTrigger className="w-full text-[13px]">
                    <SelectValue placeholder="select payment method" />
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

                {/* Amount Input */}
                <Input
                  type="number"
                  className="placeholder:text-xs min-w-20"
                  placeholder="amount"
                  value={pay.amount}
                  onChange={(e) =>
                    handlePaymentChange(index, "amount", e.target.value)
                  }
                />

                {/* Add Button */}
                {index === payments.length - 1 && (
                  <button
                    onClick={handleAddPaymentRow}
                    className="border rounded px-2 py-1"
                  >
                    +
                  </button>
                )}

                <button
                  onClick={() => handleRemovePaymentRow(index)}
                  className="border rounded px-2 py-1 bg-red-500 text-white"
                >
                  -
                </button>
              </div>
            ))}

            <div className="mt-2 flex justify-between items-center font-semibold">
              <p className="text-primary">Total</p>
              <p className="text-neutral">
                {currencyFormatter(
                  subTotal + Number(shippingCharge) - Number(discount || 0)
                )}
              </p>
            </div>

            <div className="mt-2">
              <button
                disabled={isLoading}
                onClick={handlePlaceOrder}
                className="text-[15px] bg-primary text-primary-foreground py-1.5 rounded-lg w-full flex justify-center"
              >
                {isLoading ? "Placing Order..." : "Place Order"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
