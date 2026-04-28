import type { IOrder } from "@/interface/orderInterface";
import {
  FaShoppingCart,
  FaTruck,
  FaHome,
  FaBoxOpen,
  FaUndoAlt,
} from "react-icons/fa";
import { MdCheckCircle, MdPending, MdCancel } from "react-icons/md";

export default function TrackOrderCom({ order }: { order: IOrder }) {
  const mainFlow = [
    "pending",
    "confirm",
    "ready-to-ship",
    "shipped",
    "delivered",
  ];

  const status = order?.status;

  const steps = [
    { label: "pending", icon: <MdPending size={22} /> },
    { label: "confirm", icon: <FaShoppingCart size={22} /> },
    { label: "ready-to-ship", icon: <FaBoxOpen size={22} /> },
    { label: "shipped", icon: <FaTruck size={22} /> },
    { label: "delivered", icon: <FaHome size={22} /> },
    { label: "returned", icon: <FaUndoAlt size={22} /> },
  ];

  const statusIndex = steps.findIndex((s) => s.label === status);

  // Calculate progressPercent only based on mainFlow sequence.
  const mainIndex = mainFlow.indexOf(status);
  const progressPercent = (() => {
    if (mainIndex === -1) {
      // status not in main flow (e.g., cancelled/returned) => 0 or 100 as appropriate
      return status === "delivered" ? 100 : 0;
    }
    const pct = (mainIndex / (mainFlow.length - 1)) * 100;
    return Math.max(0, Math.min(100, pct));
  })();

  return (
    <div className="border rounded-2xl p-6 shadow-md bg-white max-w-4xl mx-auto">
      {/* Order details */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6 gap-2">
        <p className="text-gray-700 text-sm md:text-base">
          <span className="font-semibold">Order ID:</span> #{order?._id}
        </p>
        <p className="text-sm md:text-base">
          <span className="font-semibold">Tracking ID:</span>{" "}
          <span className="bg-red-500 text-white px-2 md:px-3 py-1 rounded-full text-xs md:text-sm">
            {order?.invoiceNumber}
          </span>
        </p>
      </div>

      {/* If order is cancelled, show banner */}
      {status === "cancelled" ? (
        <div className="p-6 bg-red-100 text-red-700 text-center rounded-xl font-semibold flex flex-col items-center gap-2">
          <MdCancel size={40} className="text-red-600" />
          <p className="text-lg md:text-xl">This order has been cancelled.</p>
        </div>
      ) : (
        <>
          {/* Progress bar (desktop) */}
          <div className="hidden md:flex relative justify-between items-center">
            {/* Background line */}
            <div className="absolute top-6 left-0 w-full h-1 bg-gray-300 rounded-full"></div>

            {/* Active progress line */}
            <div
              className="absolute top-6 left-0 h-1 bg-green-500 rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            ></div>

            {/* Steps */}
            {steps.map((step, index) => {
              const isCompleted = index < statusIndex;
              const isActive = index === statusIndex;

              return (
                <div
                  key={index}
                  className="flex flex-col items-center flex-1 relative z-10"
                >
                  <div
                    className={`w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full border-2 mb-2
                  ${
                    isCompleted || isActive
                      ? "bg-green-500 border-green-500 text-white"
                      : "bg-white border-gray-300 text-gray-400"
                  }
                  ${isActive ? "ring-4 ring-green-200" : ""}`}
                  >
                    {isCompleted ? <MdCheckCircle size={20} /> : step.icon}
                  </div>
                  <span
                    className={`text-xs md:text-sm text-center ${
                      isCompleted || isActive
                        ? "text-green-600 font-medium"
                        : "text-gray-500"
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Vertical progress bar (mobile) */}
          <div className="flex md:hidden flex-col relative items-start pl-8">
            {/* Background line */}
            <div className="absolute left-5 top-0 h-full w-1 bg-gray-300 rounded-full"></div>

            {/* Active progress line */}
            <div
              className="absolute left-5 top-0 w-1 bg-green-500 rounded-full transition-all duration-500"
              style={{
                height: `${Math.max(0, Math.min(100, progressPercent))}%`,
              }}
            ></div>

            {steps.map((step, index) => {
              const isCompleted = index < statusIndex;
              const isActive = index === statusIndex;

              return (
                <div
                  key={index}
                  className="flex items-center mb-6 relative z-10"
                >
                  <div
                    className={`w-8 h-8 flex items-center justify-center rounded-full border-2 mr-3
                  ${
                    isCompleted || isActive
                      ? "bg-green-500 border-green-500 text-white"
                      : "bg-white border-gray-300 text-gray-400"
                  }
                  ${isActive ? "ring-4 ring-green-200" : ""}`}
                  >
                    {isCompleted ? <MdCheckCircle size={18} /> : step.icon}
                  </div>
                  <span
                    className={`text-sm ${
                      isCompleted || isActive
                        ? "text-green-600 font-medium"
                        : "text-gray-500"
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
