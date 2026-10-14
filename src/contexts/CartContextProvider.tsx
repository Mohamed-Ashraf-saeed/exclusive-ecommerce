import { useState, type ReactNode, useEffect } from "react";
import { CartContext } from "./CartContext";
import type { Coupon } from "../mockData/mockCoupons";
import { mockCoupons } from "../mockData/mockCoupons";
import { mockProducts } from "../mockData/MockData";

type CartProduct = {
  id: string;
  productId: string;
  productQuantity: number;
  productColor?: string;
  productSize?: string;
};

type CartContextProviderProps = {
  children: ReactNode;
};

type CouponState = {
  state: "success" | "warning" | "invalid";
  text: string;
};

const CART_STORAGE_KEY = "exclusive-cart";

export default function CartContextProvider({
  children,
}: CartContextProviderProps) {
  const [cartContent, setCartContent] = useState<CartProduct[]>(() => {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    return savedCart
      ? JSON.parse(savedCart)
      : [
          {
            id: "c1",
            productId: "p1", // Classic White Shirt
            productQuantity: 2,
            productColor: "white",
            productSize: "M",
          },
          {
            id: "c2",
            productId: "p2", // Running Sneakers
            productQuantity: 1,
            productColor: "black",
            productSize: "42",
          },
          {
            id: "c3",
            productId: "p3", // Smart Watch Pro
            productQuantity: 1,
          },
          {
            id: "c4",
            productId: "p8", // Summer Dress
            productQuantity: 3,
            productColor: "pink",
            productSize: "L",
          },
          {
            id: "c5",
            productId: "p11", // Graphic T-Shirt
            productQuantity: 2,
            productColor: "black",
            productSize: "XL",
          },
          {
            id: "c6",
            productId: "p7", // Wireless Headphones
            productQuantity: 1,
            productColor: "white",
          },
        ];
  });
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [couponState, setCouponState] = useState<CouponState | null>(null);

  //   =============================================================

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartContent));
  }, [cartContent]);

  function createSpecificId(id: string, size: string, color: string) {
    return id + "--" + size + "--" + color;
  }

  function addToCart(addedItem: Omit<CartProduct, "id">) {
    const newItemId = createSpecificId(
      addedItem.productId,
      addedItem.productSize ?? "normal",
      addedItem.productColor ?? "normal",
    );

    setCartContent((prev) => {
      const existingItem = prev.find((cartItem) => cartItem.id === newItemId);
      if (existingItem) {
        return prev.map((item) =>
          item.id === existingItem.id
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
  }
  function removeFromCart(removedItemId: string) {
    setCartContent((prev) => prev.filter((item) => item.id !== removedItemId));
  }
  function updateQuantity(itemId: string, newQuantity: number) {
    setCartContent((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, productQuantity: newQuantity } : item,
      ),
    );
  }
  function clearCart() {
    setCartContent([]);
    setAppliedCoupon(null);
  }
  // ========================================================
  function calculateCartSummary() {
    const subTotal = cartContent.reduce((sum, cartItem) => {
      const product = mockProducts.find((p) => p.id === cartItem.productId);
      return product ? sum + product.price * cartItem.productQuantity : sum;
    }, 0);

    const discount = appliedCoupon
      ? appliedCoupon.discountType === "fixed"
        ? Math.min(appliedCoupon.discountValue, subTotal)
        : subTotal * (appliedCoupon.discountValue / 100)
      : 0;

    const shipping = 0;
    const total = subTotal + shipping - discount;
    return { subTotal, discount, shipping, total };
  }

  function applyCoupon(couponCode: string) {
    const coupon = mockCoupons.find(
      (c) => c?.code === couponCode.trim().toUpperCase(),
    );
    if (!coupon) {
      return false;
    }
    setAppliedCoupon(coupon);
    return true;

  }
  function removeCoupon() {
    setAppliedCoupon(null);
  }

  // ================================================================
  return (
    <CartContext.Provider
      value={{
        cartContent,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        calculateCartSummary,
        couponState,
        setCouponState,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
