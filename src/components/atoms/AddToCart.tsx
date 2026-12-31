import iconCartW from "@assets/Cart-w.png";

import { useContext, useState } from "react";
import { CartContext } from "../cart/CartContext";
import type { Product } from "../../types/GlopalTypes";
import { ToastContext } from "../atoms/ToastContext";
import QuickView from "../product/QuickView";

type AddToCartProps = {
  product: Product;
};

export default function AddToCartBtn({ product }: AddToCartProps) {
  const { addToCart } = useContext(CartContext);
  const { showToast } = useContext(ToastContext);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  //   ===========================================================
  const hasMultipleVariants =
    (product.colors?.length ?? 0) > 1 || (product.sizes?.length ?? 0) > 1;
  return (
    <>
      <button
        disabled={product.inStock === false}
        className="add-to-cart-btn bg-dark absolute bottom-0 hidden w-full justify-center gap-x-3 py-1.5 text-center text-white group-hover:flex"
        onClick={() => {
          if (hasMultipleVariants) {
            setIsQuickViewOpen(true);
            return;
          }

          addToCart({
            productId: product.id,
            productQuantity: 1,
            productColor: product.colors?.[0],
            productSize: product.sizes?.[0],
          });
          showToast("added successfully to cart");
        }}
      >
        {product.inStock === false ? (
          <p> not available </p>
        ) : (
          <>
            <img src={iconCartW} alt="iconCart" /> Add To Cart{" "}
          </>
        )}
      </button>
      {isQuickViewOpen && (
        <QuickView
          product={product}
          onClose={() => setIsQuickViewOpen(false)}
        />
      )}
    </>
  );
}
