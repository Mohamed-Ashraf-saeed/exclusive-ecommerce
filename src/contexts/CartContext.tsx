import { createContext } from "react";
import type { Coupon } from "../mockData/mockCoupons";

type CartProduct = {
  id: string;
  productId: string;
  productQuantity: number;
  productColor?: string;
  productSize?: string;
};

type CalculateCartSummaryReturn = {
  subTotal: number;
  discount: number;
  shipping: number;
  total: number;
};

type CouponState = {
  state: "success" | "warning" | "invalid";
  text: string;
} | null;

type CartContext = {
  cartContent: CartProduct[];
  addToCart: (item: Omit<CartProduct, "id">) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, newQuantity: number) => void;
  clearCart: () => void;
  // ============================================================================
  appliedCoupon: Coupon;
  applyCoupon: (couponCode: string) => boolean;
  removeCoupon: () => void;
  calculateCartSummary: () => CalculateCartSummaryReturn;
  couponState: CouponState | null;
  setCouponState: (state: CouponState | null) => void;
};

export const CartContext = createContext<CartContext>({
  cartContent: [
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
  ],
  appliedCoupon: null,
  removeCoupon: () => {},
  applyCoupon: () => false,
  addToCart: () => {},
  removeFromCart: () => {},
  updateQuantity: () => {},
  clearCart: () => {},
  calculateCartSummary: () => ({
    subTotal: 0,
    discount: 0,
    shipping: 0,
    total: 0,
  }),
  couponState: null,
  setCouponState: () => null,
});
