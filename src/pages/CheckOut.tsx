import iconPayment from "@assets/icon-payment.png";
import { useContext } from "react";
import Button from "../components/atoms/Button";
import Breadcrumbs from "../components/BreadCramp";
import CouponInput from "../components/cart-comp/CouponInput";
import { mockProducts } from "../mockData/MockData";
import { CartContext } from "./../contexts/CartContext";
import { useNavigate } from "react-router-dom";

export type Order = {
  id: string;
  createdAt: string;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  items: OrderItem[];
  total: number;
  paymentMethod: "Bank" | "Cash";
};

type OrderItem = {
  productId: string;
  quantity: number;
  price: number;
};

export default function CheckOut() {
  const { cartContent, calculateCartSummary, clearCart } =
    useContext(CartContext);
  const navigate = useNavigate();
  // ==========================================================================
  const { subTotal, discount, shipping, total } = calculateCartSummary();

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const paymentMethod = formData.get("paymentMethod");

    if (paymentMethod !== "Bank" && paymentMethod !== "Cash") {
      return;
    }

    const orderItems: OrderItem[] = cartContent
      .map((cartItem) => {
        const product = mockProducts.find(
          (product) => product.id === cartItem.productId,
        );

        if (!product) return null;

        return {
          productId: product.id,
          quantity: cartItem.productQuantity,
          price: product.price,
        };
      })
      .filter((item): item is OrderItem => item !== null);

    const order: Order = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      status: "pending",
      items: orderItems,
      total: total,
      paymentMethod: paymentMethod,
    };
    localStorage.setItem("lastOrder", JSON.stringify(order));
    clearCart();
    navigate("/order-complete");
    console.log(order);
  }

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
        <div className="user-data-section flex flex-col gap-y-2">
          <label className="text-textmuted" htmlFor="First-Name">
            First-Name <span className="text-red-600">*</span>
          </label>
          <input
            id="First-Name"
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
            type="text"
            className="bg-muted mb-8 px-2 py-2"
          />
          {/* ================================== */}
          <label className="text-textmuted" htmlFor="Street_Address">
            Street_Address <span className="text-red-600">*</span>
          </label>
          <input
            id="Street_Address"
            type="text"
            className="bg-muted mb-8 px-2 py-2"
            required
          />
          {/* ================================== */}
          <label className="text-textmuted" htmlFor="floor">
            Apartment, floor, etc. (optional)
          </label>
          <input id="floor" type="text" className="bg-muted mb-8 px-2 py-2" />
          {/* ================================== */}
          <label className="text-textmuted" htmlFor="Town">
            Town/City<span className="text-red-600">*</span>
          </label>
          <input
            id="Town"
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

        <div className="order-data flex flex-col gap-y-5 md:px-30">
          <div className="order-item flex flex-col gap-y-4 lg:w-130">
            {cartContent.map((cartItem) => {
              const Product = mockProducts.find(
                (p) => p.id === cartItem.productId,
              );
              if (Product)
                return (
                  <div
                    className="cart-item flex items-center justify-between"
                    key={cartItem.id}
                  >
                    <p className="flex items-center gap-x-2">
                      <img
                        src={Product?.images[0]}
                        alt={Product?.name}
                        className="bg-muted h-10 w-10"
                      />
                      {Product?.name} x {cartItem.productQuantity}
                    </p>
                    <p> {Product.price * cartItem?.productQuantity} egp</p>
                  </div>
                );
            })}
          </div>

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
              <span>{shipping}</span>
            </p>
            <p className="mb-6 flex justify-between border-b border-gray-400 py-2">
              <span>total</span>
              <span>{total} EGP</span>
            </p>
          </div>

          <div className="payment-method flex flex-col gap-y-4">
            <label className="flex items-center gap-x-3">
              <input type="radio" name="paymentMethod" value="Bank" required />
              Bank
              <span className="ml-auto">
                <img src={iconPayment} alt="bank payment " />
              </span>
            </label>

            <label className="flex items-center gap-x-3">
              <input type="radio" name="paymentMethod" value="Cash" />
              Cash on Delivery
            </label>
          </div>
          <CouponInput />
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
