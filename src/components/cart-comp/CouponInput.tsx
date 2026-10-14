import { CartContext } from "../../contexts/CartContext";
import Button from "../atoms/Button";
import { useContext, useState } from "react";

export default function CouponInput() {
  const { applyCoupon, appliedCoupon, calculateCartSummary, removeCoupon } =
    useContext(CartContext);

  const [couponInputValue, setCouponInputValue] = useState("");

  const [errorText, setErrorText] = useState<string | null>(null);

  function handleApply() {
    if (!couponInputValue.trim()) return;
    const found = applyCoupon(couponInputValue);
    setErrorText(found ? null : "Coupon not found or expired");
    setCouponInputValue("");
  }

  const { subTotal } = calculateCartSummary();

  const wastedDiscount =
    appliedCoupon?.discountType === "fixed" &&
    appliedCoupon.discountValue > subTotal
      ? appliedCoupon.discountValue - subTotal
      : 0;

  return (
    <div className="coupon-area flex flex-col gap-y-10 md:w-125">
      <div
        className={`flex flex-wrap gap-x-4 gap-y-4 md:h-15 ${appliedCoupon ? "hidden" : ""}`}
      >
        <input
          value={couponInputValue}
          onChange={(e) => setCouponInputValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleApply();
            }
          }}
          className="border px-4 py-2 lg:w-64"
          type="text"
          placeholder="Coupon Code"
        />
        <Button
          name="Apply Coupon "
          btnWidth="200px"
          onClickFunc={handleApply}
          type="button"
        />
      </div>

      {errorText && (
        <p className="text-primary mb-10 font-semibold">{errorText}</p>
      )}
      {wastedDiscount > 0 && (
        <p className="text-primary mb-10 font-semibold">
          You don't use all the coupon discount. The remaining {wastedDiscount}{" "}
          EGP will not be carried over.
        </p>
      )}

      {appliedCoupon && (
        <div className="copoun-card relative mb-10 flex flex-col items-center justify-center rounded-lg bg-linear-to-r from-purple-500 via-pink-500 to-red-500 p-6 text-white shadow-lg">
          <h3 className="mb-2 flex items-center gap-x-2 text-xl font-extrabold">
            🎉 You are using a coupon!
          </h3>
          <p className="text-lg">
            Code:{" "}
            <span className="font-mono font-bold">{appliedCoupon?.code}</span>
          </p>
          <p className="mt-2 text-lg">
            Value:{" "}
            <span className="font-bold">
              {appliedCoupon?.discountValue}
              {appliedCoupon?.discountType === "percentage" ? "%" : " EGP"}
            </span>
          </p>
          <div className="absolute -top-2 -left-2 rounded-full bg-white px-3 py-1 text-sm font-bold text-purple-600 shadow-md">
            Active
          </div>
          <button
            className="text-primary absolute top-2 right-2 rounded-full bg-white px-3 py-1 text-sm font-bold"
            onClick={removeCoupon}
            type="button"
            aria-label="Remove coupon"
          >
            x
          </button>
        </div>
      )}
    </div>
  );
}
