import InvoiceCom from "@/components/shared/InvoiceCom";
import usePageView from "@/hooks/usePageView";
import { useRef } from "react";
import { AiFillCheckCircle } from "react-icons/ai";
import { Link, useParams } from "react-router-dom";
import { useReactToPrint } from "react-to-print";

export default function OrderSuccess() {
  usePageView("Order Success");
  const { id } = useParams<{ id: string }>();
  const contentRef = useRef<HTMLDivElement>(null);
  const reactToPrintFn = useReactToPrint({ contentRef });

  return (
    <section className="py-5">
      <div className="container">
        <div className="h-[60vh] flex flex-col items-center justify-center gap-2">
          <AiFillCheckCircle className="text-7xl text-green-600" />
          <h2 className="text-neutral text-2xl font-medium">
            Thank you for your Purchase!
          </h2>
          <p className="text-sm text-neutral/80 md:w-2/3 text-center">
            Your order has been successfully placed! We’re preparing everything
            with care and will notify you once it’s on the way. Thank you for
            choosing us!
          </p>

          <div className="mt-4 flex gap-3">
            <Link to="/products" className="primary_btn">
              Continue Shopping
            </Link>
            <button
              onClick={reactToPrintFn}
              className="bg-orange-600 px-4 py-2 rounded text-base-100 text-[15px] hover:bg-transparent hover:text-orange-600 duration-300 border border-orange-600"
            >
              Save Invoice
            </button>
          </div>
        </div>
      </div>

      <div ref={contentRef}>
        <InvoiceCom orderId={id || ""} />
      </div>
    </section>
  );
}
