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
import type { IProduct } from "@/interface/productInterface";
import type { ISupplier } from "@/interface/supplierInterface";
import { useGetAllSupplierQuery } from "@/redux/features/supplier/supplierApi";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { BiArrowBack } from "react-icons/bi";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  useEditPurchaseMutation,
  useGetPurchaseByIdQuery,
} from "@/redux/features/purchase/purchaseApi";
import type { TResponse } from "@/interface/globalInterface";
import SelectPurchaseProduct from "@/components/modules/admin/purchase/SelectPurchaseProduct";
import type { ISelectedPurchaseProduct } from "./AddPurchase";
import { useGetAllPaymentMethodQuery } from "@/redux/features/accounts/paymentMethodApi";
import type { IPaymentMethod } from "@/interface/accounts/paymentMethodInterface";

type IPurchaseProduct = {
  product: IProduct;
  purchasePrice: number;
  quantity: number;
  sku?: string;
  _id: string;
};

export default function EditPurchase() {
  const { id } = useParams();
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

  const { data: paymentMethodsData } = useGetAllPaymentMethodQuery({
    isActive: true,
  });
  const paymentMethods = paymentMethodsData?.data || [];

  const { data: purchaseData, isLoading: pIsLoading } =
    useGetPurchaseByIdQuery(id);
  const purchase = purchaseData?.data;

  useEffect(() => {
    if (purchase) {
      setSelectedSupplier(purchase?.supplier?._id);
      setDate(new Date(purchase?.date).toISOString().split("T")[0]);
      setSelectedProducts(
        purchase?.products?.map((product: IPurchaseProduct) => ({
          product: product?.product?._id,
          purchasePrice: product?.purchasePrice,
          quantity: product?.quantity,
          sku: product?.sku,
          productTitle: product?.product?.title,
        }))
      );
      setSubtotalAmount(
        purchase?.products.reduce(
          (acc: number, product: ISelectedPurchaseProduct) => {
            return acc + product?.purchasePrice * product?.quantity;
          },
          0
        )
      );
      setTotalAmount(purchase?.totalAmount);
      setVat(purchase?.vat);
      setVatType(purchase?.vatType);
      setDiscount(purchase?.discount);
      setDiscountType(purchase?.discountType);
      setPaidAmount(purchase?.paidAmount);
      setDueAmount(purchase?.dueAmount);
      setPaymentMethod(purchase?.paymentMethod?._id);
      setNote(purchase?.notes || "");
    }
  }, [purchase]);

  const { data } = useGetAllSupplierQuery({ isActive: true });
  const suppliers = data?.data || [];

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

  const [editPurchase, { isLoading }] = useEditPurchaseMutation();
  const handleEditPurchase = async () => {
    if (!selectedSupplier) return toast.error("Please select a supplier");
    if (selectedProducts.length === 0)
      return toast.error("Please add at least one product");
    if (!date) return toast.error("Please select a date");

    const formattedData = {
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

    const res = (await editPurchase({ id, formattedData })) as TResponse;
    if (res?.data?.success) {
      toast.success(res?.data?.message || "Purchase edit successfully");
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

  if (pIsLoading) return <div>Loading...</div>;

  return (
    <section>
      <div className="bg-base-100 border px-3 py-1.5 rounded border-neutral-content flex justify-between items-center">
        <div>
          <h2 className="flex flex-wrap items-end sm:gap-1">
            <span className="font-semibold text-xl text-neutral">
              Edit Purchase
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
                      onValueChange={setSelectedSupplier}
                      value={selectedSupplier || purchase?.supplier?._id}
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
                      value={date || purchase?.date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                    />
                  </div>

                  <div className="col-span-2">
                    <label>Note</label>
                    <textarea
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                    />
                  </div>
                </div>
              </form>

              <SelectPurchaseProduct
                selectedProducts={selectedProducts}
                setSelectedProducts={setSelectedProducts}
              />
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

                        <td>
                          <input
                            type="number"
                            value={product?.purchasePrice || ""}
                            onChange={(e) => {
                              const value = Number(e.target.value);
                              setSelectedProducts((prev) =>
                                prev.map((p, i) =>
                                  i === index
                                    ? { ...p, purchasePrice: value }
                                    : p
                                )
                              );
                            }}
                            className="border p-1 w-20 rounded border-input"
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            value={product?.quantity || ""}
                            onChange={(e) => {
                              const value = Number(e.target.value);
                              setSelectedProducts((prev) =>
                                prev.map((p, i) =>
                                  i === index ? { ...p, quantity: value } : p
                                )
                              );
                            }}
                            className="border p-1 w-20 rounded border-input"
                          />
                        </td>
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
                      required
                      onChange={(e) => setVat(Number(e.target.value))}
                      value={vat || ""}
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
                      value={discount || ""}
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
                    value={paidAmount || ""}
                    readOnly
                  />
                </div>
                <div>
                  <label>Due</label>
                  <Input type="number" required value={dueAmount} readOnly />
                </div>

                <div>
                  <label>Payment Method</label>
                  <Select value={paymentMethod || ""}>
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
                  onClick={handleEditPurchase}
                >
                  {isLoading ? "Loading..." : "Edit Purchase"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
