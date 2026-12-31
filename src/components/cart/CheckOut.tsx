import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import iconPayment from "@assets/icon-payment.png";

import Button from "../atoms/Button";
import Breadcrumbs from "../atoms/BreadCramp";
import CouponInput from "./CouponInput";

import { CartContext } from "./CartContext";

import { prepareOrderItems, saveOrder } from "../../services/orderService";

import type { Order, OrderItem } from "../../types/GlopalTypes";

export default function CheckOut() {
  const { cartContent, summary, isCalculating, summaryError, clearCart } =
    useContext(CartContext);

  const navigate = useNavigate();

  // ==================================================
  // Order items preparation

  const [preparedData, setPreparedData] = useState<{
    cart: typeof cartContent;
    items: OrderItem[];
  } | null>(null);

  const [orderError, setOrderError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;

    prepareOrderItems(cartContent)
      .then((items) => {
        if (!isActive) return;

        setPreparedData({
          cart: cartContent,
          items,
        });
      })
      .catch((error) => {
        if (!isActive) return;

        console.error("Order preparation error:", error);

        setOrderError("Unable to prepare your order. Please try again.");
      });

    return () => {
      isActive = false;
    };
  }, [cartContent]);

  const isPreparingOrderItems = preparedData?.cart !== cartContent;

  const orderItems =
    preparedData?.cart === cartContent ? preparedData.items : [];

  // ==================================================
  // Cart summary

  const subTotal = summary?.subTotal ?? 0;
  const discount = summary?.discount ?? 0;
  const shipping = summary?.shipping ?? 0;
  const total = summary?.total ?? 0;

  // ==================================================
  // Submit order

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (
      cartContent.length === 0 ||
      !summary ||
      isCalculating ||
      isPreparingOrderItems
    ) {
      return;
    }

    if (orderError) {
      return;
    }

    const formData = new FormData(e.currentTarget);

    // Payment method validation
    const paymentMethod = formData.get("paymentMethod");

    if (paymentMethod !== "Bank" && paymentMethod !== "Cash") {
      return;
    }

    // Get user data
    const firstName = formData.get("First-Name")?.toString().trim() ?? "";

    const companyName =
      formData.get("company-name")?.toString().trim() || undefined;

    const streetAddress =
      formData.get("Street_Address")?.toString().trim() ?? "";

    const appartment = formData.get("floor")?.toString().trim() || undefined;

    const town = formData.get("Town")?.toString().trim() ?? "";

    const phone = formData.get("Phone")?.toString().trim() ?? "";

    const email = formData.get("Email")?.toString().trim() ?? "";

    if (!firstName || !streetAddress || !town || !phone || !email) {
      return;
    }

    // ==================================================
    // Create order

    const order: Order = {
      id: crypto.randomUUID(),

      fname: firstName,
      cname: companyName,

      street: streetAddress,
      appartment,

      town,
      phone,
      email,

      createdAt: new Date().toISOString(),

      status: "pending",

      items: orderItems,

      total,

      paymentMethod,
    };

    // ==================================================
    // Save order
    try {
      await saveOrder(order);

      clearCart();

      navigate(`/order-complete/${order.id}`);
    } catch (error) {
      console.error("Order saving error:", error);

      setOrderError("Unable to save your order. Please try again.");
    }
  }

  // ==================================================

  return (
    <form
      className="checkout-page main-page"
      onSubmit={handleSubmit}
      data-testid="checkout-form"
    >
      <Breadcrumbs
        items={[
          { label: "Home", link: "/" },
          { label: "My account", link: "/account" },
          { label: "Cart", link: "/cart" },
          { label: "checkout" },
        ]}
      />

      <h1 className="mb-12 text-2xl font-medium">Billing Details</h1>

      <div className="content flex flex-col justify-around gap-y-20 lg:flex-row">
        {/* ========================================== */}
        {/* User Data */}

        <div className="user-data-section flex flex-col gap-y-2">
          <label className="text-textmuted" htmlFor="First-Name">
            First-Name <span className="text-red-600">*</span>
          </label>

          <input
            id="First-Name"
            name="First-Name"
            type="text"
            className="bg-muted mb-8 px-2 py-2"
            required
            pattern="[A-Za-z\u0600-\u06FF ]+"
          />

          {/* ================================== */}

          <label className="text-textmuted" htmlFor="company-name">
            company-name
          </label>

          <input
            id="company-name"
            name="company-name"
            type="text"
            className="bg-muted mb-8 px-2 py-2"
          />

          {/* ================================== */}

          <label className="text-textmuted" htmlFor="Street_Address">
            Street_Address <span className="text-red-600">*</span>
          </label>

          <input
            id="Street_Address"
            name="Street_Address"
            type="text"
            className="bg-muted mb-8 px-2 py-2"
            required
          />

          {/* ================================== */}

          <label className="text-textmuted" htmlFor="floor">
            Apartment, floor, etc. (optional)
          </label>

          <input
            id="floor"
            name="floor"
            type="text"
            className="bg-muted mb-8 px-2 py-2"
          />

          {/* ================================== */}

          <label className="text-textmuted" htmlFor="Town">
            Town/City <span className="text-red-600">*</span>
          </label>

          <input
            id="Town"
            name="Town"
            type="text"
            required
            className="bg-muted mb-8 px-2 py-2"
          />

          {/* ================================== */}

          <label className="text-textmuted" htmlFor="Phone">
            Phone number <span className="text-red-600">*</span>
          </label>

          <input
            id="Phone"
            name="Phone"
            type="tel"
            required
            pattern="(\+?[0-9]+)"
            className="bg-muted mb-8 px-2 py-2"
          />

          {/* ================================== */}

          <label className="text-textmuted" htmlFor="Email">
            Email address <span className="text-red-600">*</span>
          </label>

          <input
            id="Email"
            name="Email"
            type="email"
            required
            className="bg-muted mb-8 px-2 py-2"
          />

          {/* ================================== */}

          <label className="mb-4 flex gap-x-2">
            <input type="checkbox" className="accent-primary h-5 w-5" />
            Save this information for faster check-out next time
          </label>
        </div>

        {/* ========================================== */}
        {/* Order Data */}

        <div className="order-data flex flex-col gap-y-5 md:px-30">
          {/* Order Items */}

          <div className="order-item flex flex-col gap-y-4 lg:w-130">
            {orderItems.map((item) => (
              <div
                className="cart-item flex items-center justify-between"
                key={`${item.productId}-${item.size ?? "normal"}-${item.color ?? "normal"}`}
              >
                <p className="flex items-center gap-x-2">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="bg-muted h-10 w-10"
                  />
                  {item.name} x {item.quantity}
                </p>

                <p>{item.price * item.quantity} EGP</p>
              </div>
            ))}

            {isPreparingOrderItems && <p>Preparing your order...</p>}
          </div>

          {/* ========================================== */}
          {/* Cart Summary */}

          <div className="calculating">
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
              <span>{shipping} EGP</span>
            </p>

            <p className="mb-6 flex justify-between border-b border-gray-400 py-2">
              <span>total</span>
              <span>{total} EGP</span>
            </p>
          </div>

          {/* ========================================== */}
          {/* Payment Method */}

          <div className="payment-method flex flex-col gap-y-4">
            <label className="flex items-center gap-x-3">
              <input type="radio" name="paymentMethod" value="Bank" required />
              Bank
              <span className="ml-auto">
                <img src={iconPayment} alt="bank payment" />
              </span>
            </label>

            <label className="flex items-center gap-x-3">
              <input type="radio" name="paymentMethod" value="Cash" />
              Cash on Delivery
            </label>
          </div>

          {/* ========================================== */}
          {/* Coupon */}

          <CouponInput />

          {/* ========================================== */}
          {/* Errors */}

          {orderError && (
            <p className="text-red-600" role="alert">
              {orderError}
            </p>
          )}

          {summaryError && (
            <p className="text-red-600" role="alert">
              {summaryError}
            </p>
          )}

          {/* ========================================== */}
          {/* Submit */}

          <Button
            name="place order"
            btnWidth="190px"
            type="submit"
            testId="place-order"
          />
        </div>
      </div>
    </form>
  );
}
