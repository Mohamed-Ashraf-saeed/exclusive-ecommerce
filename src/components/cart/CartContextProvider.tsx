import { useState, type ReactNode, useEffect, useRef, useMemo } from "react";

import {
  CartContext,
  type CartProduct,
  type CartSummary,
  type CouponState,
} from "./CartContext";

import type { Coupon } from "../../mockData/mockCoupons";

import {
  loadCart,
  saveCart,
  subscribeToCartStorage,
  calculateCartSummary as calculateSummary,
} from "../../services/cartService";

import { getCouponByCode } from "../../services/couponService";
import { useProductsByIds } from "../../hooks/useProductsByIds";

type CartContextProviderProps = {
  children: ReactNode;
};

type SummaryResult = {
  cart: CartProduct[];
  coupon: Coupon | null;
  refreshKey: number;
  summary: CartSummary | null;
  error: string | null;
};

export default function CartContextProvider({
  children,
}: CartContextProviderProps) {
  // Storage error

  const [isLoading, setIsLoading] = useState(true);
  const [storageError, setStorageError] = useState<string | null>(null);
  // -----------------------------------

  // Initial cart loading
  const [cartContent, setCartContent] = useState<CartProduct[]>([]);
  const cartContentRef = useRef(cartContent);

  // fetch cart from backend
  useEffect(() => {
    let cancelled = false;

    async function fetchCart() {
      try {
        const items = loadCart();

        if (!cancelled) {
          cartContentRef.current = items;
          setCartContent(items);
        }
      } catch (error) {
        console.error("Cart loading error:", error);

        if (!cancelled) {
          setStorageError(
            "Unable to load your cart. Your cart is currently empty.",
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    fetchCart();

    return () => {
      cancelled = true;
    };
  }, []);

  // same as cartcontent  + more data for UI
  // 1. ناخد الـ ids من السلة
  const productIds = useMemo(
    () => cartContent.map((item) => item.productId),
    [cartContent],
  );

  // 2. نجيب المنتجات
  const { products } = useProductsByIds(productIds);

  // 3. نركّب كل منتج على العنصر بتاعه
  const cartItems = useMemo(
    () =>
      cartContent.map((item) => ({
        ...item,
        product: products.find((p) => p.id === item.productId) ?? null,
      })),
    [cartContent, products],
  );
  // Coupon state

  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [couponState, setCouponState] = useState<CouponState | null>(null);

  // Summary state

  const [summaryResult, setSummaryResult] = useState<SummaryResult | null>(
    null,
  );
  const [refreshKey, setRefreshKey] = useState(0);

  // Calculate summary

  useEffect(() => {
    let cancelled = false;

    async function calculate() {
      try {
        const result = await calculateSummary(cartContent, appliedCoupon);

        if (cancelled) return;

        setSummaryResult({
          cart: cartContent,
          coupon: appliedCoupon,
          refreshKey,
          summary: result,
          error: null,
        });
      } catch (error) {
        if (cancelled) return;

        console.error("Cart summary error:", error);

        setSummaryResult({
          cart: cartContent,
          coupon: appliedCoupon,
          refreshKey,
          summary: null,
          error:
            error instanceof Error
              ? error.message
              : "Unable to calculate your cart summary.",
        });
      }
    }

    calculate();

    return () => {
      cancelled = true;
    };
  }, [cartContent, appliedCoupon, refreshKey]);

  // Manually retry summary calculation
  function calculateCartSummary() {
    setRefreshKey((key) => key + 1);
  }

  const isCalculating =
    summaryResult === null ||
    summaryResult.cart !== cartContent ||
    summaryResult.coupon !== appliedCoupon ||
    summaryResult.refreshKey !== refreshKey;

  const summary = isCalculating ? null : (summaryResult?.summary ?? null); // يمنع المجموع  القديم انه يتعرض اثناء الحساب
  const summaryError = isCalculating ? null : (summaryResult?.error ?? null); // يمنع رسالة الخطا  القديمة انه يتعرض اثناء الحساب

  // Update cart
  function updateCart(updater: (prev: CartProduct[]) => CartProduct[]) {
    const updatedCart = updater(cartContentRef.current);

    cartContentRef.current = updatedCart;
    setCartContent(updatedCart);

    try {
      saveCart(updatedCart);
      setStorageError(null);
    } catch (error) {
      console.error("Cart storage error:", error);

      setStorageError(
        "Your cart changes could not be saved. They may be lost if you close the page.",
      );
    }
  }

  // Cross-tab synchronization

  useEffect(() => {
    return subscribeToCartStorage((items) => {
      // Update ref and state without saving again
      cartContentRef.current = items;

      setCartContent(items);

      // Coupon belongs to the previous cart state
      setAppliedCoupon(null);
      setCouponState(null);
    });
  }, []);

  // Cart operations

  function createSpecificId(productId: string, size?: string, color?: string) {
    return `${productId}--${size ?? "normal"}--${color ?? "normal"}`;
  }

  function addToCart(addedItem: Omit<CartProduct, "id">): boolean {
    if (
      !Number.isSafeInteger(addedItem.productQuantity) ||
      addedItem.productQuantity < 1
    ) {
      return false;
    }

    const newItemId = createSpecificId(
      addedItem.productId,
      addedItem.productSize,
      addedItem.productColor,
    );

    updateCart((prev) => {
      const existingItem = prev.find((item) => item.id === newItemId);

      if (existingItem) {
        return prev.map((item) =>
          item.id === newItemId
            ? {
                ...item,
                productQuantity:
                  item.productQuantity + addedItem.productQuantity,
              }
            : item,
        );
      }

      return [...prev, { ...addedItem, id: newItemId }];
    });
    return true;
  }

  function removeFromCart(removedItemId: string) {
    updateCart((prev) => prev.filter((item) => item.id !== removedItemId));
  }

  function updateQuantity(itemId: string, newQuantity: number) {
    if (!Number.isSafeInteger(newQuantity) || newQuantity < 1) {
      return;
    }

    updateCart((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, productQuantity: newQuantity } : item,
      ),
    );
  }

  function clearCart() {
    updateCart(() => []);

    setAppliedCoupon(null);
    setCouponState(null);
  }

  // Coupon operations
  function applyCoupon(couponCode: string): boolean {
    const coupon = getCouponByCode(couponCode);

    if (!coupon) {
      setCouponState({
        state: "invalid",
        text: "Invalid coupon code.",
      });

      return false;
    }

    setAppliedCoupon(coupon);

    setCouponState({
      state: "success",
      text: "Coupon applied successfully.",
    });

    return true;
  }

  function removeCoupon() {
    setAppliedCoupon(null);
    setCouponState(null);
  }

  // Context Provider
  return (
    <CartContext.Provider
      value={{
        cartContent,
        cartItems,

        appliedCoupon,
        couponState,
        setCouponState,

        summary,
        isCalculating,
        summaryError,

        storageError,
        isLoading,

        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,

        applyCoupon,
        removeCoupon,

        calculateCartSummary,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
