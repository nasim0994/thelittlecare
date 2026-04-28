import type { IOrder, IOrderProduct } from "@/interface/orderInterface";
import { useGetContactQuery } from "@/redux/features/contact/contactApi";
import { useGetLogosQuery } from "@/redux/features/logo/logoApi";
import { currencyFormatter } from "@/utils/currencyFormatter";
import moment from "moment";

export default function LabelInvoice({ order }: { order: IOrder }) {
  const products: IOrderProduct[] = order?.products || [];

  const { data: contactData } = useGetContactQuery({});
  const contact = contactData?.data;

  const { data: logoData } = useGetLogosQuery({});
  const logo = logoData?.data?.logo;

  const subTotal = products.reduce((acc, item) => {
    const discountPrice =
      item.price - (item.price * (item.discount || 0)) / 100;
    return acc + discountPrice * item.quantity;
  }, 0);

  return (
    <div
      style={{
        width: "80mm",
        fontFamily: "monospace",
        fontSize: "12px",
        padding: "5px",
        lineHeight: "1.3",
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "5px" }}>
        <img
          src={`${import.meta.env.VITE_BACKEND_URL}/${logo}`}
          alt="logo"
          className="w-24 mx-auto mb-1"
          loading="lazy"
        />
        <p style={{ margin: 0 }}>{contact?.address || "Store Address"}</p>
        <p style={{ margin: 0 }}>Phone: {contact?.phone || "N/A"}</p>
        <p style={{ margin: 0 }}>----------------------------------</p>
      </div>

      {/* Invoice Info */}
      <div>
        <p>Invoice: {order?.invoiceNumber}</p>
        <p>Date: {moment(order?.createdAt).format("DD/MM/YYYY HH:mm")}</p>
        <p>Cashier: {"N/A"}</p>
        <p className="border-t w-full border-dashed my-2 border-gray-500"></p>
      </div>

      {/* Customer Info */}
      <div style={{ marginBottom: "5px" }}>
        <p>Customer:</p>
        <p>Name: {order?.customer?.name || "N/A"}</p>
        <p>Phone: {order?.customer?.phone || "N/A"}</p>
        {order?.customer?.email && <p>Email: {order.customer.email}</p>}
        <p>Address: {order?.shippingInfo?.address || "N/A"}</p>
        <p className="border-t w-full border-dashed my-2 border-gray-500"></p>
      </div>

      {/* Products */}
      <div>
        {products.map((p, i) => {
          const discountPrice = p.price - (p.price * (p.discount || 0)) / 100;
          return (
            <div key={i} style={{ marginBottom: "2px" }}>
              <p style={{ margin: 0 }}>
                {p.productId?.title?.substring(0, 20)} x {p.quantity}
              </p>
              <p style={{ margin: 0, textAlign: "right" }}>
                {currencyFormatter(discountPrice * p.quantity)}
              </p>
            </div>
          );
        })}
        <p className="border-t w-full border-dashed my-2 border-gray-500"></p>
      </div>

      {/* Summary */}
      <div>
        <p style={{ display: "flex", justifyContent: "space-between" }}>
          Subtotal: <span>{currencyFormatter(subTotal)}</span>
        </p>
        {order?.shippingCharge > 0 && (
          <p style={{ display: "flex", justifyContent: "space-between" }}>
            Shipping: <span>{currencyFormatter(order?.shippingCharge)}</span>
          </p>
        )}

        <p style={{ display: "flex", justifyContent: "space-between" }}>
          Discount:{" "}
          <span>
            {currencyFormatter(
              (order?.couponDiscount || 0) + (order?.posDiscount || 0)
            )}
          </span>
        </p>

        <p
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontWeight: "bold",
          }}
        >
          Total: <span>{currencyFormatter(order?.totalPrice)}</span>
        </p>
        <p className="border-t w-full border-dashed my-2 border-gray-500"></p>
      </div>

      {/* Footer */}
      <div style={{ textAlign: "center", marginTop: "5px" }}>
        <p>Thank you for shopping!</p>
        <p>Visit Again</p>
      </div>
    </div>
  );
}
