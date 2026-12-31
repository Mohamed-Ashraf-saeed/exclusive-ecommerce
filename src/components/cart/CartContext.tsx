import { createContext } from "react";
import type { Coupon } from "../../mockData/mockCoupons";
import type { Product } from "../../types/GlopalTypes";

export type CartItemView = CartProduct & {
  product: Product | null;
};

export type CartProduct = {
  id: string;
  productId: string;
  productQuantity: number;
  productColor?: string;
  productSize?: string;
};

export type CartSummary = {
  subTotal: number;
  discount: number;
  shipping: number;
  total: number;
};

export type CouponState = {
  state: "success" | "warning" | "invalid";
  text: string;
};

type CartContextType = {
  cartContent: CartProduct[];
  cartItems: CartItemView[];

  appliedCoupon: Coupon | null;
  couponState: CouponState | null;
  setCouponState: React.Dispatch<React.SetStateAction<CouponState | null>>;

  summary: CartSummary | null;
  isCalculating: boolean;
  summaryError: string | null;

  storageError: string | null;
  isLoading: boolean;

  addToCart: (item: Omit<CartProduct, "id">) => boolean;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;

  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;

  calculateCartSummary: () => void;
};

export const CartContext = createContext<CartContextType>(
  {} as CartContextType,
);
