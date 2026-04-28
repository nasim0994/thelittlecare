import type { IShippingConfig } from "@/interface/shippingConfigInterface";
import { useGetAllShippingConfigQuery } from "@/redux/features/shippingConfig/shippingConfigApi";
import { currencyFormatter } from "@/utils/currencyFormatter";
import { useEffect, useState } from "react";
import { useMemo } from "react";

interface ShippingMethodProps {
  setShipping: (charge: number) => void;
}

export default function ShippingArea({ setShipping }: ShippingMethodProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const { data } = useGetAllShippingConfigQuery({});
  const shippingConfig = useMemo(() => data?.data || [], [data]);

  useEffect(() => {
    if (shippingConfig.length > 1 && !selected) {
      setSelected(shippingConfig[1].area);
      setShipping(shippingConfig[1].charge);
    } else if (shippingConfig.length === 1 && !selected) {
      setSelected(shippingConfig[0].area);
      setShipping(shippingConfig[0].charge);
    }
  }, [shippingConfig, selected, setShipping]);

  return (
    <div>
      {shippingConfig?.map((option: IShippingConfig) => (
        <label
          key={option?._id}
          className={`mt-2 flex cursor-pointer items-center gap-3 rounded-md border p-4 transition ${
            selected === option?.area
              ? "border-green-500 bg-green-100"
              : "border-gray-300 bg-white"
          }`}
        >
          <input
            type="radio"
            name="delivery"
            value={option?.area}
            checked={selected === option?.area}
            onChange={() => {
              setSelected(option?.area);
              setShipping(option?.charge);
            }}
            className="text-primary focus:ring-0"
            style={{
              width: "12px",
              height: "12px",
              display: "inline",
            }}
          />
          <span className="pl-2">
            <span className="text-[17px] font-semibold">
              {currencyFormatter(option?.charge)}
            </span>
            <span className="ml-2 text-gray-600">
              {option?.area.charAt(0).toUpperCase() + option?.area.slice(1)}{" "}
              {option?.time}
            </span>
          </span>
        </label>
      ))}
    </div>
  );
}
