import { mockCoupons } from "../mockData/mockCoupons";
import type { Coupon } from "../mockData/mockCoupons";

export function getCouponByCode(couponCode: string): Coupon | null {
  const normalizedCode = couponCode.trim().toUpperCase();

  return mockCoupons.find((coupon) => coupon.code === normalizedCode) ?? null;
}
