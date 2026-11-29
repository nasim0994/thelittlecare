import { useEffect, useRef, useState } from "react";
import type { IOrder, IOrderProduct } from "@/interface/orderInterface";
import { useReactToPrint } from "react-to-print";
import { currencyFormatter } from "@/utils/currencyFormatter";
import { useGetLogosQuery } from "@/redux/features/logo/logoApi";
import { useGetContactQuery } from "@/redux/features/contact/contactApi";
import moment from "moment";
import FullInvoice from "@/components/modules/admin/order/FullInvoice";

export default function BulkOrderPrint() {
    const contentRef = useRef<HTMLDivElement>(null);
    const [orders, setOrders] = useState<IOrder[]>([]);
    const reactToPrintFn = useReactToPrint({ contentRef });
    const [activeInvoiceType, setActiveInvoiceType] = useState<"full" | "label">("full");

    useEffect(() => {
        const stored = localStorage.getItem("printOrders");
        if (stored) {
            setOrders(JSON.parse(stored));
        }
    }, []);

    const { data: logoData } = useGetLogosQuery({});
    const logo = logoData?.data?.logo;

    const { data: contactData } = useGetContactQuery({});
    const contact = contactData?.data;

    return (
        <div className="p-4 bg-gray-50 min-h-screen">
            {/* Header */}
            <div className="flex justify-between items-center mb-8 print:hidden bg-white p-4 shadow-sm rounded-lg">
                <div>
                    <h2 className="text-xl font-semibold text-neutral">
                        Bulk Print Invoices ({orders.length})
                    </h2>
                    <div className="flex items-center gap-2 text-sm mt-1">
                        <button
                            className={activeInvoiceType === "full"
                                ? "bg-blue-500 text-white px-3 py-1 rounded"
                                : "bg-gray-200 px-3 py-1 rounded"}
                            onClick={() => setActiveInvoiceType("full")}
                        >
                            Full Invoice
                        </button>
                        <button
                            className={activeInvoiceType === "label"
                                ? "bg-blue-500 text-white px-3 py-1 rounded"
                                : "bg-gray-200 px-3 py-1 rounded"}
                            onClick={() => setActiveInvoiceType("label")}
                        >
                            Label Print
                        </button>
                    </div>
                </div>

                <button
                    onClick={() => reactToPrintFn()}
                    className="bg-black text-white px-8 py-2 rounded font-medium hover:bg-gray-800 transition-colors"
                >
                    Print Now
                </button>
            </div>

            {/* Print Area */}
            <div ref={contentRef}>
                {orders?.map((order, index) => {
                    const products: IOrderProduct[] = order?.products || [];

                    const subTotal = products.reduce((acc, item) => {
                        const discountPrice =
                            item.price - (item.price * (item.discount || 0)) / 100;
                        return acc + discountPrice * item.quantity;
                    }, 0);

                    return (
                        <div key={order?._id || index}>
                            {/* ================= FULL INVOICE ================= */}
                            {activeInvoiceType === "full" && (
                                <FullInvoice order={order} />
                            )}

                            {/* ================= LABEL INVOICE ================= */}
                            {activeInvoiceType === "label" && (
                                <div
                                    className="label-print"
                                    style={{
                                        width: "80mm",
                                        fontFamily: "monospace",
                                        fontSize: "12px",
                                        padding: "5px",
                                        lineHeight: "1.3",
                                        border: "1px dashed #999",
                                        marginBottom: "10px",
                                        pageBreakAfter: "always",
                                        breakAfter: "page",
                                        backgroundColor: "#fff",
                                    }}
                                >
                                    <div style={{ textAlign: "center" }}>
                                        <img
                                            src={`${import.meta.env.VITE_BACKEND_URL}/${logo}`}
                                            alt="logo"
                                            className="w-20 mx-auto mb-1"
                                        />
                                        <p>{contact?.address}</p>
                                        <p>Phone: {contact?.phone}</p>
                                        <p>------------------------------</p>
                                    </div>

                                    <p>Invoice: {order?.invoiceNumber}</p>
                                    <p>Date: {moment(order?.createdAt).format("DD/MM/YYYY HH:mm")}</p>

                                    <p>Customer: {order?.customer?.name}</p>
                                    <p>Phone: {order?.customer?.phone}</p>
                                    <p>Address: {order?.shippingInfo?.address}</p>
                                    <p>------------------------------</p>

                                    {products.map((p, i) => {
                                        const discountPrice =
                                            p.price - (p.price * (p.discount || 0)) / 100;
                                        return (
                                            <div key={i}>
                                                <p>
                                                    {p.productId?.title?.substring(0, 20)} × {p.quantity}
                                                </p>
                                                <p style={{ textAlign: "right" }}>
                                                    {currencyFormatter(discountPrice * p.quantity)}
                                                </p>
                                            </div>
                                        );
                                    })}

                                    <p>------------------------------</p>

                                    <p style={{ display: "flex", justifyContent: "space-between" }}>
                                        Subtotal: <span>{currencyFormatter(subTotal)}</span>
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

                                    <p style={{ textAlign: "center", marginTop: "5px" }}>
                                        Thank you ❤️
                                    </p>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Print CSS */}
            <style>{`
                @media print {
                    .full-invoice {
                    margin: 0 auto !important;
                    page-break-after: always;
                    break-after: page;
                    }

                    .full-invoice:last-child {
                    page-break-after: auto;
                    break-after: auto;
                    }

                    .label-print {
                    page-break-after: always;
                    break-after: page;
                    }
                }
                `}</style>
        </div>
    );
}
