import type { CartItemView } from "./CartContext";
import { useContext } from "react";
import { CartContext } from "./CartContext";
import { Link } from "react-router-dom";

type CartItemProps = {
  item: CartItemView;
};

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useContext(CartContext);

  const product = item.product;

  // Product no longer exists
  if (!product) {
    return (
      <div className="flex items-center justify-between gap-4 border p-4">
        <p className="text-textmuted">This product is no longer available.</p>

        <button
          type="button"
          onClick={() => removeFromCart(item.id)}
          className="text-primary underline"
        >
          Remove
        </button>
      </div>
    );
  }

  const itemTotal = product.price * item.productQuantity;

  

  return (
    <div className="cart-item flex flex-col gap-4 border-b px-3 py-5 md:flex-row md:items-center md:justify-between md:gap-6">
      {/* Product information */}
      <div className="flex min-w-0 items-center gap-4 md:w-[40%]">
        <Link to={`/product/${product.id}`} className="shrink-0">
          <img
            src={product.images[0]}
            alt={product.name}
            className="size-20 rounded object-contain md:size-24"
          />
        </Link>

        <div className="flex min-w-0 flex-col gap-2">
          <Link
            to={`/product/${product.id}`}
            className="hover:text-primary truncate font-medium"
          >
            {product.name}
          </Link>

          <div className="text-textmuted flex flex-wrap items-center gap-2 text-sm">
            {item.productColor && (
              <span className="flex items-center gap-1">
                <span
                  className="size-4 rounded-full border"
                  style={{ backgroundColor: item.productColor }}
                />
                {item.productColor}
              </span>
            )}

            {item.productSize && <span>Size: {item.productSize}</span>}
          </div>
        </div>
      </div>

      {/* Price, Quantity and Total */}
      <div className="flex items-center justify-between gap-3 md:flex-1 md:justify-around">
        <div className="flex flex-col gap-1 md:items-center">
          <span className="text-textmuted text-xs md:hidden">Price</span>
          <span>{product.price} EGP</span>
        </div>

        {/* Quantity */}
        <div className="flex flex-col gap-1 md:items-center">
          <span className="text-textmuted text-xs md:hidden">Quantity</span>

          <div className="flex h-9 items-center border">
            <button
              type="button"
              aria-label="Decrease quantity"
              disabled={item.productQuantity <= 1}
              onClick={() => updateQuantity(item.id, item.productQuantity - 1)}
              className="h-full w-9 border-r disabled:opacity-40"
            >
              -
            </button>

            <input
              type="number"
              min={1}
              value={item.productQuantity}
              aria-label="Product quantity"
              onChange={(e) => {
                const value = e.target.value;

                if (value === "") return;

                updateQuantity(item.id, Number(value));
              }}
              className="h-full w-12 text-center outline-none"
            />

            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => updateQuantity(item.id, item.productQuantity + 1)}
              className="h-full w-9 border-l"
            >
              +
            </button>
          </div>
        </div>

        {/* Total */}
        <div className="flex flex-col gap-1 md:items-center">
          <span className="text-textmuted text-xs md:hidden">Subtotal</span>

          <span className="font-medium">{itemTotal} EGP</span>
        </div>

        {/* Remove */}
        <button
          type="button"
          aria-label={`Remove ${product.name} from cart`}
          onClick={() => removeFromCart(item.id)}
          className="text-primary text-xl"
        >
          ×
        </button>
      </div>
    </div>
  );
}
