import { useContext } from "react";
import { CartContext } from "../contexts/CartContext";

import Button from "../components/atoms/Button";
import DT_CartItem from "../components/cart-comp/cart-item-pc";
import Mobile_CartItem from "../components/cart-comp/cart-item-mobile";
import CouponInput from "../components/cart-comp/CouponInput";
import Breadcrumbs from "../components/BreadCramp";

export default function Cart() {
  const {
    calculateCartSummary,

    cartContent,
  } = useContext(CartContext);

  //   =================================================================
  const { subTotal, discount, shipping, total } = calculateCartSummary();

  return (
    <div className="cart-page main-page">
      <Breadcrumbs items={[{ label: "Home", link: "/" }, { label: "cart" }]} />

      <DT_CartItem />
      <Mobile_CartItem />

      <div className="flex flex-wrap justify-between gap-x-5 gap-y-10 lg:flex-nowrap">
        <CouponInput />

        <div className="cart-total flex w-full flex-col gap-y-4 border px-6 py-8 shadow lg:w-2/5">
          <h4 className="text-lg font-medium">Cart Total</h4>
          <p className="flex justify-between border-b border-gray-400 py-2">
            <span>subtotal</span>
            <span>{subTotal} EGP</span>
          </p>
          {discount > 0 && (
            <p className="text-primary flex justify-between border-b border-gray-400 py-2">
              <span>discount</span>
              <span>{discount} EGP</span>
            </p>
          )}
          <p className="flex justify-between border-b border-gray-400 py-2">
            <span>shipping</span>
            <span>{shipping}</span>
          </p>
          <p className="mb-6 flex justify-between border-b border-gray-400 py-2">
            <span>total</span>
            <span>{total} EGP</span>
          </p>
          {cartContent.length > 0 && (
            <Button
              name="Procees to checkout"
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
