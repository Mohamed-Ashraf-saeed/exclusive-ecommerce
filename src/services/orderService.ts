import type { CartProduct } from "../components/cart/CartContext";
import type { Order, OrderItem, Product } from "../types/GlopalTypes";
import { getProductsByIds } from "./productService";

const ORDERS_STORAGE_KEY = "exclusive-orders";
const ORDERS_VERSION = 1;

export async function prepareOrderItems(
  cartItems: CartProduct[],
): Promise<OrderItem[]> {
  const productIds = [...new Set(cartItems.map((item) => item.productId))];

  const products = await getProductsByIds(productIds);

  const productsMap = new Map<string, Product>(
    products.map((product) => [product.id, product]),
  );

  return cartItems.map((cartItem) => {
    const product = productsMap.get(cartItem.productId);

    if (!product) {
      throw new Error(`Product ${cartItem.productId} not found`);
    }

    return {
      productId: product.id,
      name: product.name,
      image: product.images[0],
      quantity: cartItem.productQuantity,
      price: product.price,
      color: cartItem.productColor,
      size: cartItem.productSize,
    };
  });
}

type StoredOrders = {
  version: number;
  orders: Order[];
};

// Validate individual order
function isValidOrder(order: unknown): order is Order {
  if (!order || typeof order !== "object") return false;

  const item = order as Record<string, unknown>;

  return (
    typeof item.id === "string" &&
    typeof item.fname === "string" &&
    typeof item.street === "string" &&
    typeof item.town === "string" &&
    typeof item.phone === "string" &&
    typeof item.email === "string" &&
    typeof item.createdAt === "string" &&
    typeof item.total === "number" &&
    Number.isFinite(item.total) &&
    Array.isArray(item.items) &&
    ["pending", "processing", "shipped", "delivered", "cancelled"].includes(
      item.status as string,
    ) &&
    ["Bank", "Cash"].includes(item.paymentMethod as string)
  );
}

// Read and validate stored orders
function loadOrders(): Order[] {
  const storedData = localStorage.getItem(ORDERS_STORAGE_KEY);

  if (!storedData) return [];

  let parsedData: unknown;

  try {
    parsedData = JSON.parse(storedData);
  } catch {
    throw new Error("Stored orders data is corrupted.");
  }

  if (!parsedData || typeof parsedData !== "object") {
    throw new Error("Invalid stored orders data.");
  }

  const data = parsedData as Record<string, unknown>;

  if (data.version !== ORDERS_VERSION) {
    throw new Error("Stored orders version is not supported.");
  }

  if (!Array.isArray(data.orders) || !data.orders.every(isValidOrder)) {
    throw new Error("Invalid orders data.");
  }

  return data.orders;
}

// Save a new order
export async function saveOrder(order: Order): Promise<void> {
  if (!isValidOrder(order)) {
    throw new Error("Invalid order data.");
  }

  const orders = loadOrders();

  const orderExists = orders.some(
    (existingOrder) => existingOrder.id === order.id,
  );

  if (orderExists) {
    throw new Error(`Order ${order.id} already exists.`);
  }

  const updatedOrders = [...orders, order];

  const storedData: StoredOrders = {
    version: ORDERS_VERSION,
    orders: updatedOrders,
  };

  localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(storedData));
}

// Get all orders
export async function getOrders(): Promise<Order[]> {
  return loadOrders();
}

// Get a specific order
export async function getOrderById(orderId: string): Promise<Order | null> {
  const orders = loadOrders();

  return orders.find((order) => order.id === orderId) ?? null;
}
