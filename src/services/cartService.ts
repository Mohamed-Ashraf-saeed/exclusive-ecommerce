import type { CartProduct, CartSummary } from "../components/cart/CartContext";

import type { Product } from "../types/GlopalTypes";
import type { Coupon } from "../mockData/mockCoupons";

import { getProductsByIds } from "./productService";

const CART_STORAGE_KEY = "exclusive-cart";
const CART_VERSION = 1;

type StoredCart = {
  version: number;
  items: CartProduct[];
};

// Validation
function isValidCartItem(item: unknown): item is CartProduct {
  if (!item || typeof item !== "object" || Array.isArray(item)) {
    return false;
  }

  const cartItem = item as Record<string, unknown>;

  return (
    typeof cartItem.id === "string" &&
    cartItem.id.length > 0 &&
    typeof cartItem.productId === "string" &&
    cartItem.productId.length > 0 &&
    typeof cartItem.productQuantity === "number" &&
    Number.isSafeInteger(cartItem.productQuantity) &&
    cartItem.productQuantity > 0 &&
    (cartItem.productColor === undefined ||
      typeof cartItem.productColor === "string") &&
    (cartItem.productSize === undefined ||
      typeof cartItem.productSize === "string")
  );
}

function isValidStoredCart(data: unknown): data is StoredCart {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return false;
  }

  const storedCart = data as Record<string, unknown>;

  return (
    storedCart.version === CART_VERSION &&
    Array.isArray(storedCart.items) &&
    storedCart.items.every(isValidCartItem)
  );
}

// Read cart
export function loadCart(): CartProduct[] {
  try {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);

    if (!savedCart) return [];

    let parsedCart: unknown;

    try {
      parsedCart = JSON.parse(savedCart);
    } catch {
      localStorage.removeItem(CART_STORAGE_KEY);
      return [];
    }

    if (!isValidStoredCart(parsedCart)) {
      localStorage.removeItem(CART_STORAGE_KEY);
      return [];
    }

    return parsedCart.items;
  } catch (error) {
    throw new Error("Failed to load cart from storage.", {
      cause: error,
    });
  }
}

// Save cart
export function saveCart(items: CartProduct[]): void {
  const storedCart: StoredCart = {
    version: CART_VERSION,
    items,
  };

  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(storedCart));
  } catch (error) {
    throw new Error("Failed to save cart to storage.", {
      cause: error,
    });
  }
}

// Cross-tab synchronization
export function subscribeToCartStorage(
  callback: (items: CartProduct[]) => void,
): () => void {
  function handleStorage(event: StorageEvent) {
    if (event.storageArea !== localStorage) return;

    if (event.key !== CART_STORAGE_KEY && event.key !== null) {
      return;
    }

    // Another tab removed the cart or cleared storage.
    if (event.newValue === null) {
      callback([]);
      return;
    }

    try {
      const parsedCart: unknown = JSON.parse(event.newValue);

      if (!isValidStoredCart(parsedCart)) return;

      callback(parsedCart.items);
    } catch {
      // Ignore invalid external data.
    }
  }

  window.addEventListener("storage", handleStorage);

  return () => {
    window.removeEventListener("storage", handleStorage);
  };
}

// Calculate cart summary
export async function calculateCartSummary(
  cartItems: CartProduct[],
  appliedCoupon: Coupon | null,
): Promise<CartSummary> {
  if (cartItems.length === 0) {
    return {
      subTotal: 0,
      discount: 0,
      shipping: 0,
      total: 0,
    };
  }

  const productIds = [...new Set(cartItems.map((item) => item.productId))];

  const products = await getProductsByIds(productIds);

  const productsMap = new Map<string, Product>(
    products.map((product) => [product.id, product]),
  );

  // Check missing products.
  const missingProducts = productIds.filter((id) => !productsMap.has(id));

  if (missingProducts.length > 0) {
    throw new Error(
      `Some products are no longer available: ${missingProducts.join(", ")}`,
    );
  }

  // Validate product prices.
  for (const product of products) {
    if (!Number.isFinite(product.price) || product.price < 0) {
      throw new Error(`Invalid price for product: ${product.name}`);
    }
  }

  // Calculate subtotal.
  const subTotal = cartItems.reduce((sum, item) => {
    const product = productsMap.get(item.productId)!;

    return sum + product.price * item.productQuantity;
  }, 0);

  // Calculate discount.
  let discount = 0;

  if (appliedCoupon) {
    const { discountType, discountValue } = appliedCoupon;

    if (
      !Number.isFinite(discountValue) ||
      discountValue < 0 ||
      (discountType === "percentage" && discountValue > 100) ||
      (discountType !== "percentage" && discountType !== "fixed")
    ) {
      throw new Error("Invalid coupon configuration.");
    }

    discount =
      discountType === "fixed"
        ? Math.min(discountValue, subTotal)
        : subTotal * (discountValue / 100);
  }

  const shipping = 0;
  const total = subTotal + shipping - discount;

  return {
    subTotal,
    discount,
    shipping,
    total,
  };
}
