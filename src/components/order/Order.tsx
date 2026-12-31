import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Button from "../atoms/Button";
import Breadcrumbs from "../atoms/BreadCramp";

import { getOrders } from "../../services/orderService";
import type { Order as OrderType } from "../../types/GlopalTypes";

export default function Order() {
  const [orders, setOrders] = useState<OrderType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchOrders() {
      try {
        setIsLoading(true);
        setError(null);

        const result = await getOrders();

        if (!cancelled) {
          setOrders(result);
        }
      } catch (error) {
        console.error("Error fetching orders:", error);

        if (!cancelled) {
          setError("Unable to load your orders. Please try again.");
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    fetchOrders();

    return () => {
      cancelled = true;
    };
  }, []);

  // Format price
  function formatPrice(price: number) {
    return new Intl.NumberFormat("en-EG", {
      style: "currency",
      currency: "EGP",
    }).format(price);
  }

  // Format date
  function formatDate(date: string) {
    return new Date(date).toLocaleDateString("en-EG", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  // Status styles
  function getStatusStyle(status: OrderType["status"]) {
    const styles: Record<OrderType["status"], string> = {
      pending: "bg-yellow-100 text-yellow-700",
      processing: "bg-blue-100 text-blue-700",
      shipped: "bg-purple-100 text-purple-700",
      delivered: "bg-green-100 text-green-700",
      cancelled: "bg-red-100 text-red-700",
    };

    return styles[status];
  }

  // Sort newest orders first
  const sortedOrders = [...orders].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );

  return (
    <div className="order-page main-page px-4 md:px-10 lg:px-34">
      <Breadcrumbs
        items={[{ label: "Home", link: "/" }, { label: "My Orders" }]}
      />

      <div className="py-12">
        <h1 className="mb-10 text-3xl font-semibold">My Orders</h1>

        {/* Loading */}
        {isLoading && (
          <p className="py-10 text-center">Loading your orders...</p>
        )}

        {/* Error */}
        {!isLoading && error && (
          <div className="flex flex-col items-center gap-5 py-10">
            <p className="text-primary">{error}</p>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="bg-primary rounded px-6 py-3 text-white"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty Orders */}
        {!isLoading && !error && orders.length === 0 && (
          <div className="flex flex-col items-center gap-6 py-16">
            <h2 className="text-xl font-semibold">
              You haven't placed any orders yet.
            </h2>

            <p className="text-gray-500">
              Your orders will appear here after you make a purchase.
            </p>

            <Button
              name="Start Shopping"
              to="/"
              btnWidth="200px"
              type="button"
            />
          </div>
        )}

        {/* Orders List */}
        {!isLoading && !error && sortedOrders.length > 0 && (
          <div className="flex flex-col gap-6">
            {sortedOrders.map((order) => {
              const totalItems = order.items.reduce(
                (total, item) => total + item.quantity,
                0,
              );

              return (
                <div
                  key={order.id}
                  className="rounded-lg border border-gray-200 p-5 shadow-sm md:p-7"
                >
                  {/* Order Header */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-5">
                    <div>
                      <p className="mb-2 text-sm text-gray-500">Order Number</p>

                      <h2 className="font-semibold">#{order.id}</h2>
                    </div>

                    <span
                      className={`rounded-full px-4 py-2 text-sm font-semibold capitalize ${getStatusStyle(order.status)}`}
                    >
                      {order.status}
                    </span>
                  </div>

                  {/* Order Information */}
                  <div className="grid grid-cols-2 gap-5 py-6 md:grid-cols-4">
                    <div>
                      <p className="mb-2 text-sm text-gray-500">Order Date</p>

                      <p className="font-medium">
                        {formatDate(order.createdAt)}
                      </p>
                    </div>

                    <div>
                      <p className="mb-2 text-sm text-gray-500">Products</p>

                      <p className="font-medium">{totalItems} Items</p>
                    </div>

                    <div>
                      <p className="mb-2 text-sm text-gray-500">
                        Payment Method
                      </p>

                      <p className="font-medium">{order.paymentMethod}</p>
                    </div>

                    <div>
                      <p className="mb-2 text-sm text-gray-500">Total</p>

                      <p className="text-primary font-semibold">
                        {formatPrice(order.total)}
                      </p>
                    </div>
                  </div>

                  {/* View Details */}
                  <div className="flex justify-end border-t pt-5">
                    <Link
                      to={`/order/${order.id}`}
                      className="text-primary font-semibold transition hover:underline"
                    >
                      View Details →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
