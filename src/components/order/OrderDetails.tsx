import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import Breadcrumbs from "../atoms/BreadCramp";
import Button from "../atoms/Button";

import { getOrderById } from "../../services/orderService";
import type { Order } from "../../types/GlopalTypes";

export default function OrderDetails() {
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
          throw new Error("Invalid order ID");
        }

        const result = await getOrderById(orderId);

        if (!cancelled) {
          setOrder(result);
        }
      } catch (error) {
        console.error("Error fetching order:", error);

        if (!cancelled) {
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

  function formatPrice(price: number) {
    return new Intl.NumberFormat("en-EG", {
      style: "currency",
      currency: "EGP",
    }).format(price);
  }

  function formatDate(date: string) {
    return new Date(date).toLocaleDateString("en-EG", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  function getStatusStyle(status: Order["status"]) {
    const styles: Record<Order["status"], string> = {
      pending: "bg-yellow-100 text-yellow-700",
      processing: "bg-blue-100 text-blue-700",
      shipped: "bg-purple-100 text-purple-700",
      delivered: "bg-green-100 text-green-700",
      cancelled: "bg-red-100 text-red-700",
    };

    return styles[status];
  }

  if (isLoading) {
    return <p className="py-20 text-center">Loading order details...</p>;
  }

  if (error) {
    return (
      <div className="flex flex-col items-center gap-6 py-20">
        <p className="text-primary">{error}</p>
        <Button
          type="button"
          name="Back to My Orders"
          to="/order"
          btnWidth="200px"
        />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="flex flex-col items-center gap-6 py-20">
        <h2 className="text-xl font-semibold">Order not found.</h2>
        <Button
          type="button"
          name="Back to My Orders"
          to="/order"
          btnWidth="200px"
        />
      </div>
    );
  }

  return (
    <div className="order-details-page main-page px-4 md:px-10 lg:px-34">
      <Breadcrumbs
        items={[
          { label: "Home", link: "/" },
          { label: "My Orders", link: "/order" },
          { label: "Order Details" },
        ]}
      />

      <div className="py-12">
        {/* Header */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-5">
          <div>
            <h1 className="mb-3 text-3xl font-semibold">Order Details</h1>

            <p className="text-gray-500">Order Number: #{order.id}</p>
          </div>

          <span
            className={`rounded-full px-5 py-2 font-semibold capitalize ${getStatusStyle(order.status)}`}
          >
            {order.status}
          </span>
        </div>

        {/* Order Information */}
        <section className="mb-8 rounded-lg border border-gray-200 p-6">
          <h2 className="mb-6 text-xl font-semibold">Order Information</h2>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <p className="mb-2 text-sm text-gray-500">Order Date</p>
              <p className="font-medium">{formatDate(order.createdAt)}</p>
            </div>

            <div>
              <p className="mb-2 text-sm text-gray-500">Payment Method</p>
              <p className="font-medium">{order.paymentMethod}</p>
            </div>

            <div>
              <p className="mb-2 text-sm text-gray-500">Order Status</p>
              <p className="font-medium capitalize">{order.status}</p>
            </div>
          </div>
        </section>

        {/* Products */}
        <section className="mb-8 rounded-lg border border-gray-200 p-6">
          <h2 className="mb-6 text-xl font-semibold">Ordered Products</h2>

          <div className="flex flex-col gap-6">
            {order.items.map((item, index) => (
              <div
                key={`${item.productId}-${index}`}
                className="flex flex-wrap items-center gap-5 border-b border-gray-100 pb-6 last:border-0 last:pb-0"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-24 w-24 rounded-lg object-cover"
                />

                <div className="flex-1">
                  <h3 className="mb-2 font-semibold">{item.name}</h3>

                  <p className="text-sm text-gray-500">
                    Price: {formatPrice(item.price)}
                  </p>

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

                <p className="font-semibold">
                  {formatPrice(item.price * item.quantity)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Shipping Information */}
        <section className="mb-8 rounded-lg border border-gray-200 p-6">
          <h2 className="mb-6 text-xl font-semibold">Shipping Information</h2>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-sm text-gray-500">Customer Name</p>
              <p className="font-medium">
                {order.fname} {order.cname}
              </p>
            </div>

            <div>
              <p className="mb-2 text-sm text-gray-500">Email</p>
              <p className="font-medium">{order.email}</p>
            </div>

            <div>
              <p className="mb-2 text-sm text-gray-500">Phone</p>
              <p className="font-medium">{order.phone}</p>
            </div>

            <div>
              <p className="mb-2 text-sm text-gray-500">Address</p>
              <p className="font-medium">
                {order.street}
                {order.appartment && `, ${order.appartment}`}
                {`, ${order.town}`}
              </p>
            </div>
          </div>
        </section>

        {/* Order Summary */}
        <section className="mb-8 rounded-lg border border-gray-200 p-6">
          <h2 className="mb-6 text-xl font-semibold">Order Summary</h2>

          <div className="flex justify-between border-t pt-5">
            <span className="text-lg font-semibold">Total</span>

            <span className="text-primary text-xl font-bold">
              {formatPrice(order.total)}
            </span>
          </div>
        </section>

        {/* Back Button */}
        <div className="flex justify-end">
          <Link
            to="/order"
            className="text-primary font-semibold hover:underline"
          >
            ← Back to My Orders
          </Link>
        </div>
      </div>
    </div>
  );
}
