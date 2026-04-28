import type { IManualPayment } from "@/interface/manualPaymentInterface";
import type { IPaymentMethod } from "@/pages/main/Checkout";
import { useGetAllManualPaymentQuery } from "@/redux/features/manualPayment/manualPaymentApi";
import { useGetPaymentGatewayQuery } from "@/redux/features/paymentGateway/paymentGatewayApi";
import { useEffect, useState } from "react";
import { useMemo } from "react";

interface PaymentMethodProps {
  setPaymentMethod: (method: IPaymentMethod) => void;
}

export default function PaymentMethod({
  setPaymentMethod,
}: PaymentMethodProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const { data } = useGetAllManualPaymentQuery({ isActive: true });

  const { data: onlinePaymentData } = useGetPaymentGatewayQuery({});

  const paymentMethods = useMemo(() => {
    const methods: IPaymentMethod[] = [
      { _id: "cod", name: "Cash On Delivery", type: "cod" },
    ];

    const onlinePayment = onlinePaymentData?.data || {};

    if (onlinePayment?.SslCommerz && onlinePayment?.SslCommerz?.isLive) {
      methods.push({ _id: "SslCommerz", name: "SslCommerz", type: "online" });
    }

    if (onlinePayment?.bkash && onlinePayment?.bkash?.isLive) {
      methods.push({ _id: "bkash", name: "Bkash", type: "online" });
    }

    const manualPayments = data?.data || [];

    manualPayments?.forEach((m: IManualPayment) => {
      methods.push({
        _id: m.name,
        name: m.name,
        type: "manual",
        instruction: m?.instruction,
      });
    });

    return methods;
  }, [data, onlinePaymentData]);

  useEffect(() => {
    if (paymentMethods.length > 0) {
      setSelected(paymentMethods[0]._id);
      setPaymentMethod(paymentMethods[0]);
    }
  }, [paymentMethods, setPaymentMethod]);

  return (
    <div>
      {paymentMethods?.map((method) => (
        <label
          key={method._id}
          className={`mt-2 flex cursor-pointer items-center gap-3 rounded-md border p-4 transition ${
            selected === method._id
              ? "border-blue-400 bg-blue-50"
              : "border-gray-300 bg-white"
          }`}
        >
          <input
            type="radio"
            name="payment"
            value={method._id}
            checked={selected === method._id}
            onChange={() => {
              setSelected(method._id);
              setPaymentMethod(method);
            }}
            className="text-primary focus:ring-0"
            style={{ width: "12px", height: "12px", display: "inline" }}
          />
          <span className="pl-2 text-[15px] font-medium">{method.name}</span>
        </label>
      ))}
    </div>
  );
}
