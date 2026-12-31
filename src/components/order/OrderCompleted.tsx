import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Button from "..//atoms/Button";
import Breadcrumbs from "../atoms/BreadCramp";

import { getOrderById } from "../../services/orderService";
import type { Order } from "../../types/GlopalTypes";

export default function OrderCompleted() {
  const { orderId } = useParams<{ orderId: string }>();

  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchOrder() {
      try {
        setIsLoading(true);
        setError(null);

        if (!orderId) {
          throw new Error("Order ID is missing.");
        }

        const result = await getOrderById(orderId);

        if (!cancelled) {
          setOrder(result);
        }
      } catch (error) {
        if (!cancelled) {
          console.error("Error fetching order:", error);
          setError("Unable to load order details.");
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    fetchOrder();

    return () => {
      cancelled = true;
    };
  }, [orderId]);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-EG", {
      style: "currency",
      currency: "EGP",
    }).format(price);

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-EG", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  // Loading state
  if (isLoading) {
    return <div className="p-10 text-center">Loading order details...</div>;
  }

  // Error state
  if (error) {
    return (
      <div className="flex flex-col items-center gap-6 p-10">
        <p className="text-primary">{error}</p>
        <Button
          type={"button"}
          name="Back to home page"
          to="/"
          btnWidth="254px"
        />
      </div>
    );
  }

  // Order not found
  if (!order) {
    return (
      <div className="flex flex-col items-center gap-6 p-10">
        <h2 className="text-xl font-semibold">Order not found</h2>
        <p>We couldn't find this order.</p>
        <Button
          type={"button"}
          name="Back to home page"
          to="/"
          btnWidth="254px"
        />
      </div>
    );
  }

  return (
    <div className="order-completed-page px-4 md:px-10 lg:px-34">
      <Breadcrumbs
        items={[{ label: "Home", link: "/" }, { label: "Order Completed" }]}
      />

      <div
        className="flex flex-col items-center gap-y-8 pt-16 pb-20"
        data-testid="order-success"
      >
        <h1 className="text-primary text-center text-[30px] font-medium">
          <span className="bg-primary mr-3 rounded-full p-1">✔️</span>
          Your order has been placed successfully!
        </h1>

        <div className="flex flex-col items-center gap-y-3 text-center">
          <p>
            Order Number:
            <span className="p-2 font-semibold text-green-500">{order.id}</span>
          </p>

          <p>
            Order Date:
            <span className="p-2 font-semibold text-green-500">
              {formatDate(order.createdAt)}
            </span>
          </p>

          <p>
            Payment Method:
            <span className="p-2 font-semibold">{order.paymentMethod}</span>
          </p>

          <p>
            Order Status:
            <span className="p-2 font-semibold">{order.status}</span>
          </p>
        </div>

        {/* Ordered Products */}
        <div className="w-full max-w-3xl">
          <h2 className="mb-6 text-xl font-semibold">Order Summary</h2>

          <div className="flex flex-col gap-5">
            {order.items.map((item, index) => (
              <div
                key={`${item.productId}-${item.color ?? ""}-${item.size ?? ""}-${index}`}
                className="flex items-center gap-5 border-b pb-5"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-20 w-20 rounded-md object-cover"
                />

                <div className="flex flex-1 flex-col gap-2">
                  <h3 className="font-medium">{item.name}</h3>

                  <p className="text-sm text-gray-500">
                    Quantity: {item.quantity}
                  </p>

                  {item.color && (
                    <p className="text-sm text-gray-500">Color: {item.color}</p>
                  )}

                  {item.size && (
                    <p className="text-sm text-gray-500">Size: {item.size}</p>
                  )}
                </div>

                <div className="text-right">
                  <p>{formatPrice(item.price)}</p>

                  <p className="mt-2 font-semibold">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-between border-t pt-5 text-xl font-semibold">
            <span>Total:</span>
            <span>{formatPrice(order.total)}</span>
          </div>
        </div>

        <Button
          name="Back to home page"
          to="/"
          btnWidth="254px"
          type="button"
        />
      </div>
    </div>
  );
}
