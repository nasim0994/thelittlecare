import type { IOrder, IOrderProduct } from "@/interface/orderInterface";
import { useGetContactQuery } from "@/redux/features/contact/contactApi";
import { useGetLogosQuery } from "@/redux/features/logo/logoApi";
import { currencyFormatter } from "@/utils/currencyFormatter";
import moment from "moment";

export default function FullInvoice({ order }: { order: IOrder }) {
  const products: IOrderProduct[] = order?.products;

  const { data: logoData } = useGetLogosQuery({});
  const logo = logoData?.data?.logo;

  const { data: contactData } = useGetContactQuery({});
  const contact = contactData?.data;

  const subTotal = products?.reduce((acc, item) => {
    const price = item?.price;
    const discount = item?.discount || 0;
    const discountPrice = price - (price * discount) / 100;
    const totalPrice = item?.quantity * discountPrice;
    return acc + totalPrice;
  }, 0);

  const numberToWords = (num: number): string => {
    if (num === null || num === undefined) return "zero";
    const a = [
      "",
      "one",
      "two",
      "three",
      "four",
      "five",
      "six",
      "seven",
      "eight",
      "nine",
      "ten",
      "eleven",
      "twelve",
      "thirteen",
      "fourteen",
      "fifteen",
      "sixteen",
      "seventeen",
      "eighteen",
      "nineteen",
    ];
    const b = [
      "",
      "",
      "twenty",
      "thirty",
      "forty",
      "fifty",
      "sixty",
      "seventy",
      "eighty",
      "ninety",
    ];

    const inWords = (n: number): string => {
      if (n < 20) return a[n];
      if (n < 100)
        return b[Math.floor(n / 10)] + (n % 10 ? " " + a[n % 10] : "");
      if (n < 1000)
        return (
          a[Math.floor(n / 100)] +
          " hundred" +
          (n % 100 ? " " + inWords(n % 100) : "")
        );
      if (n < 1000000)
        return (
          inWords(Math.floor(n / 1000)) +
          " thousand" +
          (n % 1000 ? " " + inWords(n % 1000) : "")
        );
      if (n < 1000000000)
        return (
          inWords(Math.floor(n / 1000000)) +
          " million" +
          (n % 1000000 ? " " + inWords(n % 1000000) : "")
        );
      return (
        inWords(Math.floor(n / 1000000000)) +
        " billion" +
        (n % 1000000000 ? " " + inWords(n % 1000000000) : "")
      );
    };

    const parts = String(Math.round(num)).split(".");
    const whole = parseInt(parts[0], 10) || 0;
    if (whole === 0) return "zero";
    return inWords(whole);
  };

  return (
    <div className="mx-auto flex h-screen w-[1000px] flex-col justify-between px-6">
      <div>
        <div>
          <div className="border-title flex justify-between items-end gap-10 border-b-2 px-2 pb-3">
            <div className="flex gap-3">
              <div>
                <img
                  src={`${import.meta.env.VITE_BACKEND_URL}/${logo}`}
                  alt="logo"
                  className="w-72"
                  loading="lazy"
                />
                <div className="text-base">
                  <p>
                    <strong>Call:</strong> {contact?.phone}
                  </p>
                  <p>
                    <strong>Email:</strong> {contact?.email}
                  </p>
                  <p>
                    <strong>Address:</strong> {contact?.address}
                  </p>
                </div>
              </div>
            </div>

            <div className="text-title w-[30%]">
              <h2 className="title text-end text-3xl font-extrabold italic">
                INVOICE
              </h2>
              <div className="grid grid-cols-2 items-center border-t border-dashed border-gray-400 py-px">
                <p className="text-title/70">Invoice Number</p>
                <p className="font-semibold text-end">{order?.invoiceNumber}</p>
              </div>

              <div className="grid grid-cols-2 items-center border-t border-dashed border-gray-400 py-px">
                <p className="text-title/70">Payment Type</p>
                <p className="text-end font-semibold">{order?.paymentMethod}</p>
              </div>

              <div className="grid grid-cols-2 items-center border-t border-dashed border-gray-400 py-px">
                <p className="text-title/70">Order Date</p>
                <p className="text-end font-semibold">
                  {moment(order?.createdAt).format("DD MMM YYYY")}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Shipping Info */}
        <div className="my-4 flex space-x-4">
          <div className="w-1/2">
            <h2 className="border-b text-lg font-semibold">Billing To</h2>
            <p className="text-sm">
              <strong>Name:</strong> {order?.customer?.name}
            </p>
            <p className="text-sm">
              <strong>Phone:</strong> {order?.customer?.phone}
            </p>
            {order?.customer?.email && (
              <p className="text-sm">
                <strong>Email:</strong> {order?.customer?.email}
              </p>
            )}
            <p className="text-sm">
              <strong>Address:</strong> {order?.shippingInfo?.address}
            </p>
          </div>
          <div className="w-1/2">
            <h2 className="border-b text-lg font-semibold">Shipping</h2>
            <p className="text-sm">
              <strong>Shipping Address:</strong> {order?.shippingInfo?.address}
            </p>
            <p className="text-sm">
              <strong>Payment Status:</strong>{" "}
              {order?.isPaid ? "Paid" : "Not Paid"}
            </p>
            <p className="text-sm">
              <strong>Payment Method:</strong> {order?.paymentMethod}
            </p>
            <p className="text-sm">
              <strong>Order Status:</strong> {order?.status}
            </p>
          </div>
        </div>

        {/* Table */}
        <div className="relative mt-2 overflow-x-auto rounded-md">
          <div className="rounded-md border">
            <table>
              <thead>
                <tr>
                  <th>SL</th>
                  <th>Product</th>
                  <th>Quantity</th>
                  <th className="w-[13%]">Price</th>
                  <th className="w-[13%]">Total</th>
                </tr>
              </thead>
              <tbody>
                {products?.map((product: IOrderProduct, i: number) => {
                  const price = product?.price;
                  const discount = product?.discount || 0;
                  const discountPrice = price - (price * discount) / 100;
                  const totalPrice = product?.quantity * discountPrice;

                  return (
                    <tr
                      key={`${product?.productId?._id || product?.sku || i
                        }-${i}`}
                    >
                      <td>{i + 1}</td>
                      <td>
                        <div className="flex items-center gap-2">
                          <img
                            src={`${import.meta.env.VITE_BACKEND_URL}/${product?.productId?.thumbnail
                              }`}
                            alt={product?.productId?.title}
                            className="h-9 w-9 rounded-full"
                            loading="eager"
                          />

                          <div>
                            <p>
                              {product?.productId?.title}{" "}
                              {product?.sku && `- ${product?.sku}`}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td>{product?.quantity}</td>
                      <td>
                        <p>{currencyFormatter(price)}</p>
                      </td>
                      <td>{currencyFormatter(totalPrice)}</td>
                    </tr>
                  );
                })}
              </tbody>

              <tfoot>
                <tr>
                  <th colSpan={4}>SubTotal</th>
                  <th>{currencyFormatter(subTotal)}</th>
                </tr>
                <tr>
                  <td colSpan={4} className="border-r">
                    Shipping
                  </td>
                  <td>{currencyFormatter(order?.shippingCharge)}</td>
                </tr>


                <tr>
                  <td colSpan={4} className="border-r">
                    <span className="text-red-500">Discount</span>
                  </td>
                  <td>
                    <span className="text-red-500">
                      {currencyFormatter(
                        (order?.couponDiscount || 0) +
                        (order?.posDiscount || 0)
                      )}
                    </span>
                  </td>
                </tr>


                <tr>
                  <th colSpan={4}>Total</th>
                  <th>{currencyFormatter(order?.totalPrice)}</th>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="mt-4">
            {order?.shippingInfo?.note && (
              <p className="mt-1 w-full whitespace-pre-wrap break-words text-sm">
                <strong>Note: </strong> {order?.shippingInfo?.note || "-"}
              </p>
            )}

            <p className="mt-1 text-sm capitalize">
              <strong>In Words: </strong>
              {numberToWords(order?.totalPrice || 0)} taka only
            </p>
          </div>
        </div>
      </div>

      <div className="mt-28 pb-5">
        <div className="mt-4 flex justify-between">
          <p className="border-t-[1px] border-dashed border-black pt-2">
            Prepared by
          </p>
          <p className="border-t-[1px] border-dashed border-black pt-2">
            Authorized by
          </p>
        </div>
      </div>
    </div>
  );
}
