import { AiTwotoneDelete } from "react-icons/ai";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useGetAllSupplierQuery } from "@/redux/features/supplier/supplierApi";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { BiArrowBack } from "react-icons/bi";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAddPurchaseMutation } from "@/redux/features/purchase/purchaseApi";
import type { TResponse } from "@/interface/globalInterface";
import type { ISupplier } from "@/interface/supplierInterface";
import SelectPurchaseProduct from "@/components/modules/admin/purchase/SelectPurchaseProduct";
import { useGetAllPaymentMethodQuery } from "@/redux/features/accounts/paymentMethodApi";
import type { IPaymentMethod } from "@/interface/accounts/paymentMethodInterface";

export type ISelectedPurchaseProduct = {
  product: string;
  productTitle: string;
  purchasePrice: number;
  quantity: number;
  sku?: string;
};

export default function AddPurchase() {
  const navigate = useNavigate();
  const [selectedSupplier, setSelectedSupplier] = useState("");
  const [date, setDate] = useState("");
  const [selectedProducts, setSelectedProducts] = useState<
    ISelectedPurchaseProduct[] | []
  >([]);
  const [subtotalAmount, setSubtotalAmount] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);
  const [vat, setVat] = useState(0);
  const [vatType, setVatType] = useState("percentage");
  const [discount, setDiscount] = useState(0);
  const [discountType, setDiscountType] = useState("percentage");
  const [paidAmount, setPaidAmount] = useState(0);
  const [dueAmount, setDueAmount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("");
  const [note, setNote] = useState("");

  const { data } = useGetAllSupplierQuery({ isActive: true });
  const suppliers = data?.data || [];

  const { data: paymentMethodsData } = useGetAllPaymentMethodQuery({
    isActive: true,
  });
  const paymentMethods = paymentMethodsData?.data || [];

  useEffect(() => {
    const total = selectedProducts.reduce((acc, product) => {
      return acc + product?.purchasePrice * product?.quantity;
    }, 0);
    setSubtotalAmount(parseFloat(total.toFixed(2)));
  }, [selectedProducts]);

  // calculate total amount
  useEffect(() => {
    let netAmount = subtotalAmount;

    // Apply Discount first
    if (discountType == "percentage") {
      netAmount -= (subtotalAmount * discount) / 100;
    } else {
      netAmount -= discount;
    }

    // Apply VAT after discount
    if (vatType === "percentage") {
      netAmount += (netAmount * vat) / 100;
    } else {
      netAmount += vat;
    }

    setTotalAmount(parseFloat(netAmount.toFixed(2)));
  }, [subtotalAmount, vat, vatType, discount, discountType]);

  // calculate due amount
  useEffect(() => {
    const due = totalAmount - paidAmount;
    setDueAmount(parseFloat(due.toFixed(2)));
  }, [totalAmount, paidAmount]);

  const [addPurchase, { isLoading }] = useAddPurchaseMutation();

  const handleAddPurchase = async () => {
    if (!selectedSupplier) return toast.error("Please select a supplier");
    if (selectedProducts.length === 0)
      return toast.error("Please add at least one product");
    if (!date) return toast.error("Please select a date");

    const purchaseData = {
      date,
      supplier: selectedSupplier,
      products: selectedProducts,
      vat: Number(vat),
      vatType,
      discount: Number(discount),
      discountType,
      paidAmount: Number(paidAmount),
      paymentMethod,
      notes: note,
    };

    const res = (await addPurchase(purchaseData)) as TResponse;
    if (res?.data?.success) {
      toast.success(res?.data?.message || "Purchase added successfully");
      setSelectedProducts([]);
      setSubtotalAmount(0);
      setTotalAmount(0);
      setPaidAmount(0);
      setDueAmount(0);
      setNote("");
      setSelectedSupplier("");
      setDate("");
      setVat(0);
      setVatType("percentage");
      setDiscount(0);
      setDiscountType("percentage");
      setPaymentMethod("");
      navigate("/admin/purchase/all");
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
      <div className="bg-base-100 px-3 py-1.5 rounded flex justify-between items-center border">
        <div>
          <h2 className="flex flex-wrap items-end sm:gap-1">
            <span className="font-semibold text-xl text-neutral">
              Add New Purchase
            </span>
          </h2>
        </div>

        <div>
          <Link to="/admin/purchase/all" className="primary_btn">
            <BiArrowBack />
            <span>Back</span>
          </Link>
        </div>
      </div>

      <div className="mt-2">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-start">
          <div className="md:col-span-2">
            <div>
              <form className="border bg-base-100 rounded p-3">
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label>Supplier</label>
                    <Select
                      onValueChange={(value) => setSelectedSupplier(value)}
                      value={selectedSupplier || ""}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select Supplier" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          {suppliers?.map((supplier: ISupplier) => (
                            <SelectItem
                              key={supplier?._id}
                              value={supplier?._id}
                            >
                              {supplier?.name}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label>Date</label>
                    <Input
                      type="date"
                      value={date || ""}
                      onChange={(e) => setDate(e.target.value)}
                      required
                    />
                  </div>

                  <div className="col-span-2">
                    <label>Note</label>
                    <textarea
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                    />
                  </div>
                </div>

                <SelectPurchaseProduct
                  selectedProducts={selectedProducts}
                  setSelectedProducts={setSelectedProducts}
                />
              </form>
            </div>

            <div className="mt-2 border rounded-md bg-base-100 p-3">
              <table>
                <thead>
                  <tr>
                    <th>SL</th>
                    <th>Product</th>
                    <th>Purchase Price</th>
                    <th>Qty</th>
                    <th>SKU</th>
                    <th>Total</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedProducts?.map(
                    (product: ISelectedPurchaseProduct, index: number) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{product?.productTitle}</td>
                        <td>{product?.purchasePrice}</td>
                        <td>{product?.quantity}</td>
                        <td>{product?.sku}</td>
                        <td>{product?.purchasePrice * product?.quantity}</td>
                        <td>
                          <button
                            onClick={() => {
                              setSelectedProducts((prevProducts) =>
                                prevProducts.filter(
                                  (item) => item?.product !== product?.product
                                )
                              );
                              toast.success("Product removed successfully");
                            }}
                          >
                            <AiTwotoneDelete className="bg-red-500 text-base-100 rounded text-lg w-5 h-5 p-1" />
                          </button>
                        </td>
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="border bg-base-100 rounded p-3">
            <h2 className="text-neutral-content/80">Amount</h2>

            <form>
              <div className="mt-3 flex flex-col gap-2">
                <div>
                  <label>Subtotal</label>
                  <Input
                    type="number"
                    required
                    readOnly
                    value={subtotalAmount}
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label>Vat</label>
                    <Input
                      type="number"
                      onChange={(e) => setVat(Number(e.target.value))}
                    />
                  </div>

                  <div>
                    <label>Vat Type</label>
                    <Select
                      onValueChange={(value) => setVatType(value)}
                      value={vatType || ""}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select Vat Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="percentage">Percentage</SelectItem>
                          <SelectItem value="fixed">Fixed</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label>Discount</label>
                    <Input
                      type="number"
                      onChange={(e) => setDiscount(Number(e.target.value))}
                    />
                  </div>

                  <div>
                    <label>Discount Type</label>
                    <Select
                      onValueChange={(value) => setDiscountType(value)}
                      value={discountType || ""}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select Discount Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="percentage">Percentage</SelectItem>
                          <SelectItem value="fixed">Fixed</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label>Total</label>
                  <Input type="number" required value={totalAmount} readOnly />
                </div>

                <div>
                  <label>Paid Amount</label>
                  <Input
                    type="number"
                    required
                    onChange={(e) => setPaidAmount(Number(e.target.value))}
                  />
                </div>
                <div>
                  <label>Due</label>
                  <Input type="number" required value={dueAmount} readOnly />
                </div>

                <div>
                  <label>Payment Method</label>
                  <Select
                    onValueChange={(value) => setPaymentMethod(value)}
                    value={paymentMethod || ""}
                  >
                    <SelectTrigger>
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
                </div>
              </div>

              <div className="mt-3">
                <Button
                  disabled={isLoading}
                  className="w-full"
                  onClick={handleAddPurchase}
                >
                  {isLoading ? "Loading..." : "Add Purchase"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
