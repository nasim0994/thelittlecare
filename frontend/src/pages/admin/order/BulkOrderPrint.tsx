import { useEffect, useRef, useState } from "react";
import type { IOrder, IOrderProduct } from "@/interface/orderInterface";
import { useReactToPrint } from "react-to-print";
import { currencyFormatter } from "@/utils/currencyFormatter";
import { useGetLogosQuery } from "@/redux/features/logo/logoApi";
import { useGetContactQuery } from "@/redux/features/contact/contactApi";
import moment from "moment";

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
            <div ref={contentRef} className="max-w-[760px] mx-auto">
                {orders.map((order, index) => {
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
                                <div className="h-[49.2vh] w-full bg-white mb-[1vh] flex flex-col overflow-hidden text-[#111]">
                                    <div className="p-3 flex justify-between border-b border-gray-200">
                                        <div className="space-y-1">
                                            <img
                                                src={`${import.meta.env.VITE_BACKEND_URL}/${logo}`}
                                                alt="logo"
                                                className="w-24 mb-2"
                                            />
                                            <div className="text-[12px] leading-tight text-gray-700">
                                                <p>Phone: {contact?.phone || ""}</p>
                                                <p>Email: {contact?.email || ""}</p>
                                                <p>Address: {contact?.address || ""}</p>
                                            </div>
                                        </div>

                                        <div className="text-right text-[13px]">
                                            <h2 className="text-2xl font-extrabold italic">INVOICE</h2>
                                            <p>Invoice: {order?.invoiceNumber}</p>
                                            <p>Date: {moment(order?.createdAt).format("DD MMM YYYY")}</p>
                                            <p>Payment: {order?.paymentMethod}</p>
                                        </div>
                                    </div>

                                    <div className="flex flex-1 text-[13px]">
                                        <div className="w-1/2 border-r border-gray-200 p-2">
                                            <h3 className="font-medium border-b mb-1">Customer</h3>
                                            <p>Name: {order?.customer?.name}</p>
                                            <p>Phone: {order?.customer?.phone}</p>
                                            <p>Address: {order?.shippingInfo?.address}</p>
                                        </div>

                                        <div className="w-1/2 p-2 flex flex-col justify-between">
                                            <div>
                                                <h3 className="font-medium border-b mb-1">Items</h3>
                                                <ul className="list-disc list-inside">
                                                    {products.map((item, idx) => (
                                                        <li key={idx}>
                                                            {item?.productId?.title} × {item?.quantity}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                            <div className="border-t pt-2 font-bold flex justify-between">
                                                <span>Total:</span>
                                                <span>{currencyFormatter(order?.totalPrice)}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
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
                .label-print {
                    page-break-after: always;
                    break-after: page;
                }
                }
            `}</style>
        </div>
    );
}
