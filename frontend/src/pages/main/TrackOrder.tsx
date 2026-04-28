import { FiSend } from "react-icons/fi";
import TrackOrderCom from "@/components/modules/trackOrder/TrackOrderCom";
import Spinner from "@/components/shared/Spinner";
import { useLazyTrackOrderQuery } from "@/redux/features/order/orderApi";
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import toast from "react-hot-toast";
import usePageView from "@/hooks/usePageView";

export default function TrackOrder() {
  usePageView("Track Order");
  scrollTo(0, 0);
  const [trackOrder, { data, isLoading, error }] = useLazyTrackOrderQuery();

  const handleTrackOrder = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const target = e.currentTarget;
    const invoice = target.invoice.value;
    const phone = target.phone.value;

    if (!invoice || !phone)
      return toast.error("Invoice & Phone Number is required");

    try {
      await trackOrder({ invoiceNumber: invoice, phone });
    } catch {
      toast.error("Failed to fetch order");
    }
  };

  return (
    <section className="py-5">
      <div className="container">
        <h2 className="text-xl md:text-3xl font-semibold text-center text-primary mb-6">
          Track Your Order
        </h2>

        <form
          onSubmit={handleTrackOrder}
          className="flex flex-col sm:flex-row gap-2 sm:gap-3 mb-4 items-stretch md:mx-40"
        >
          <input
            type="text"
            placeholder="Invoice No (e.g., 00001) or Order ID"
            name="invoice"
          />
          <input type="text" placeholder="Phone number" name="phone" />

          <button className="primary_btn">
            <FiSend />
            Track
          </button>
        </form>

        {error && (
          <p className="text-red-500 text-center mt-2">
            {(() => {
              if ("data" in (error as FetchBaseQueryError)) {
                const errData = (error as FetchBaseQueryError).data as {
                  message?: string;
                };
                return errData?.message || "Something went wrong.";
              } else if ("message" in (error as any)) {
                return (error as any).message;
              }
              return "Something went wrong.";
            })()}
          </p>
        )}

        {isLoading ? (
          <Spinner />
        ) : (
          !error && data?.data && <TrackOrderCom order={data?.data} />
        )}
      </div>
    </section>
  );
}
