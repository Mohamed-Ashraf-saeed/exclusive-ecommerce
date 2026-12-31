import { useContext } from "react";
import { CartContext } from "./CartContext";
import Button from "../atoms/Button";
import CartItem from "./CartItem";
import CouponInput from "./CouponInput";
import Breadcrumbs from "../atoms/BreadCramp";

export default function Cart() {
  const {
    cartItems,
    cartContent,
    summary,
    isCalculating,
    summaryError,
    calculateCartSummary,
    storageError,
    isLoading,
  } = useContext(CartContext);

  return (
    <div className="cart-page main-page">
      <Breadcrumbs items={[{ label: "Home", link: "/" }, { label: "Cart" }]} />

      {/* Cart Items */}
      <div className="cart-items-container mb-10">
        {cartItems.length === 0 ? (
          <div className="text-textmuted flex h-60 items-center justify-center text-xl">
            {isLoading ? "Loading your cart..." : "Your cart is empty."}
          </div>
        ) : (
          <>
            {/* Desktop Header */}
            <div className="hidden border-b px-3 py-4 font-medium md:flex md:justify-between">
              <span className="w-[40%]">Product</span>
              <div className="flex flex-1 justify-around">
                <span>Price</span>
                <span>Quantity</span>
                <span>Subtotal</span>
                <span></span>
              </div>
            </div>

            {/* Responsive Items */}
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </>
        )}
      </div>

      {/* Storage Error */}
      {storageError && (
        <p className="mb-5 text-red-600" role="alert">
          {storageError}
        </p>
      )}

      {/* Cart Footer */}
      <div className="flex flex-wrap justify-between gap-x-5 gap-y-10 lg:flex-nowrap">
        <CouponInput />

        <div className="cart-total flex w-full flex-col gap-y-4 border px-6 py-8 shadow lg:w-2/5">
          <h4 className="text-lg font-medium">Cart Total</h4>

          {isCalculating ? (
            <p>Calculating cart total...</p>
          ) : summaryError ? (
            <div className="text-red-600" role="alert">
              <p>{summaryError}</p>

              <button
                type="button"
                onClick={calculateCartSummary}
                className="mt-2 underline"
              >
                Try again
              </button>
            </div>
          ) : summary ? (
            <>
              <p className="flex justify-between border-b border-gray-400 py-2">
                <span>Subtotal</span>
                <span>{summary.subTotal} EGP</span>
              </p>

              {summary.discount > 0 && (
                <p className="text-primary flex justify-between border-b border-gray-400 py-2">
                  <span>Discount</span>
                  <span>{summary.discount} EGP</span>
                </p>
              )}

              <p className="flex justify-between border-b border-gray-400 py-2">
                <span>Shipping</span>
                <span>{summary.shipping} EGP</span>
              </p>

              <p className="mb-6 flex justify-between border-b border-gray-400 py-2 font-medium">
                <span>Total</span>
                <span>{summary.total} EGP</span>
              </p>
            </>
          ) : null}

          {cartContent.length > 0 &&
            !isCalculating &&
            !summaryError &&
            summary && (
              <Button
                name="Proceed to checkout"
                to="/checkout"
                btnWidth="auto"
                type="button"
              />
            )}
        </div>
      </div>
    </div>
  );
}
