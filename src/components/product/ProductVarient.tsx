import { useContext, useState } from "react";
import type { Product } from "../../types/GlopalTypes";
import Button from "../atoms/Button";
import { wishContext } from "../wish/WishlistContext";
import { CartContext } from "../cart/CartContext";
import { useNavigate } from "react-router-dom";
import { ToastContext } from "../atoms/ToastContext";

type ProductVarientProps = {
  product: Product;
  mode: "quik" | "detail";
};

export default function ProductVarient({ product, mode }: ProductVarientProps) {
  const defaultSize = product.sizes?.length === 1 ? product.sizes[0] : "";
  const defaultColor = product.colors?.length === 1 ? product.colors[0] : "";
  const [selectedSize, setSelectedSize] = useState(defaultSize);
  const [selectedColor, setSelectedColor] = useState(defaultColor);
  const [quantity, setQuantity] = useState(1);
  const { isInWish, removeFromWish, addToWish } = useContext(wishContext);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();
  const { showToast } = useContext(ToastContext);

  //   ===========================================================

  function handleWishOnClick() {
    if (!product) return;
    if (isInWish(product.id)) {
      removeFromWish(product.id);
    } else {
      addToWish(product.id);
    }
  }

  function handleAddToCart() {
    if (product.colors && product.colors.length > 1 && !selectedColor) {
      showToast("Please select a color");
      return false;
    }

    if (product.sizes && product.sizes.length > 1 && !selectedSize) {
      showToast("Please select a size");
      return false;
    }

    const added = addToCart({
      productId: product.id,
      productQuantity: quantity,
      productColor: selectedColor || undefined,
      productSize: selectedSize || undefined,
    });

    if (!added) {
      showToast("Please enter a valid quantity");
      return false;
    }
    showToast("Successfully added to cart");
    return true;
  }

  function handleBuy() {
    if (handleAddToCart()) navigate("/cart");
  }

  return (
    <div>
      <div className="color flex gap-2">
        <span className="text-xl">Colors : </span>
        {product.colors ? (
          product.colors?.map((color) => (
            <button
              key={color}
              onClick={() => setSelectedColor(color)}
              className={`h-5 w-5 rounded-full border ${
                selectedColor === color ? "ring-primary ring-2" : ""
              }`}
              style={{ backgroundColor: color }}
            />
          ))
        ) : (
          <span className="text-textmuted text-lg"> no varient color </span>
        )}
      </div>
      <div className="size flex gap-x-4">
        <span className="text-xl">Sizes:</span>

        {product.sizes ? (
          product.sizes?.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`hover:bg-textmuted h-8 w-8 rounded border ${
                selectedSize === size
                  ? "bg-primary text-white"
                  : "bg-white text-black"
              }`}
            >
              {size}
            </button>
          ))
        ) : (
          <span className="text-textmuted text-lg"> no varient size </span>
        )}
      </div>
      <div className="buy-section mt-4 flex flex-wrap items-center gap-4 px-2">
        <input
          type="number"
          value={quantity}
          min={1}
          onChange={(e) => setQuantity(Number(e.target.value))}
          onBlur={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
          className="border-textmuted quantity h-11 w-30 border px-2 text-center text-lg font-medium"
        />
        {product.inStock ? (
          <Button
            name="Add to Cart"
            btnWidth="165px"
            onClickFunc={handleAddToCart}
            type="button"
          />
        ) : (
          <p> not available</p>
        )}

        <button
          className="add_to_wish rounded border p-2.5 hover:scale-105"
          onClick={handleWishOnClick}
        >
          <svg
            width="18"
            height="16"
            viewBox="0 0 18 16"
            fill={isInWish(product.id) ? "hsl(350, 100%, 60%)" : "none"}
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4.75 0.75C2.5412 0.75 0.75 2.48964 0.75 4.63594C0.75 6.36852 1.45 10.4805 8.3404 14.6373C8.46383 14.711 8.60552 14.75 8.75 14.75C8.89448 14.75 9.03617 14.711 9.1596 14.6373C16.05 10.4805 16.75 6.36852 16.75 4.63594C16.75 2.48964 14.9588 0.75 12.75 0.75C10.5412 0.75 8.75 3.10511 8.75 3.10511C8.75 3.10511 6.9588 0.75 4.75 0.75Z"
              stroke="black"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
        {mode === "detail" && product.inStock && (
          <Button
            name="Buy now"
            btnWidth="100%"
            onClickFunc={handleBuy}
            type="button"
          />
        )}
      </div>
    </div>
  );
}
