import { AiOutlineClose } from "react-icons/ai";
import { GoVerified } from "react-icons/go";
import type { TResponse } from "@/interface/globalInterface";
import { useApplyCouponMutation } from "@/redux/features/coupon/couponApi";
import { currencyFormatter } from "@/utils/currencyFormatter";
import { useState } from "react";

export default function Coupon({
  subTotal,
  setCouponDiscount,
  couponCode,
  setCouponCode,
}: {
  subTotal: number | undefined;
  setCouponDiscount: (value: number) => void;
  couponCode: string;
  setCouponCode: (value: string) => void;
}) {
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [successMessage, setSuccessMessage] = useState<string>("");

  const [applyCoupon, { isLoading }] = useApplyCouponMutation();

  const handleSubmit = async () => {
    if (!subTotal || subTotal <= 0) {
      setErrorMessage("Subtotal must be greater than zero to apply coupon.");
      return;
    }

    const res = (await applyCoupon({
      coupon: couponCode,
      totalShopping: subTotal,
    })) as TResponse;

    if (res?.data?.success) {
      const coupon = res?.data?.data;
      setErrorMessage("");
      let discountAmount = 0;

      if (coupon?.discountType === "flat") {
        discountAmount = coupon?.discount;
      } else if (coupon?.discountType === "percentage") {
        discountAmount = (subTotal * coupon?.discount) / 100;
      }
      setSuccessMessage(coupon?.code + ` ${currencyFormatter(discountAmount)}`);
      setCouponDiscount(discountAmount);
    } else {
      setErrorMessage(
        Array.isArray(res?.error?.data?.error) &&
          res?.error?.data?.error.length > 0
          ? `${res?.error?.data?.error[0]?.path || ""} ${
              res?.error?.data?.error[0]?.message || ""
            }`.trim()
          : res?.error?.data?.message || "Something went wrong!"
      );
      setSuccessMessage("");
      setCouponCode("");
      setCouponDiscount(0);
      console.log(res);
    }
  };

  const handleRemoveCoupon = () => {
    setErrorMessage("");
    setSuccessMessage("");
    setCouponCode("");
    setCouponDiscount(0);
  };

  return (
    <div className="border rounded-lg bg-base-100 p-3">
      <h2 className="text-lg font-medium">Discount</h2>
      <div className="mt-3">
        <label>REFERRAL OR PROMO CODE</label>
        <div className="flex gap-1">
          <input
            type="text"
            className="input"
            placeholder="Enter Code"
            value={couponCode}
            onChange={(e) => setCouponCode(e.target.value)}
          />
          <button
            disabled={isLoading}
            onClick={handleSubmit}
            className="primary_btn"
          >
            {isLoading ? "Loading..." : "Apply"}
          </button>
        </div>
      </div>

      <small className="mt-1 text-red-500">{errorMessage}</small>
      {successMessage && successMessage !== "" && (
        <div className="mt-2 rounded-lg text-sm border border-dashed border-green-500 p-1.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="bg-green-300 w-10 h-10 rounded-lg flex items-center justify-center">
              <GoVerified className="text-xl" />
            </div>
            <div>
              <h3 className="font-semibold text-neutral">Coupon Applied</h3>
              <p className="-mt-px text-neutral/80">{successMessage}</p>
            </div>
          </div>

          <button onClick={handleRemoveCoupon}>
            <AiOutlineClose />
          </button>
        </div>
      )}
    </div>
  );
}
