export type Coupon = {
  code: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
} | null;

export const mockCoupons: Coupon[] = [
  {
    code: "SAVE10",
    discountType: "percentage",
    discountValue: 10,
  },
  {
    code: "SAVE20",
    discountType: "percentage",
    discountValue: 20,
  },
  {
    code: "SAVE350egp",
    discountType: "fixed",
    discountValue: 350,
  },
  {
    code: "SAVE800",
    discountType: "fixed",
    discountValue: 800,
  },
];
