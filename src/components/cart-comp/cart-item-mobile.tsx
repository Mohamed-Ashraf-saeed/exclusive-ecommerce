import { mockProducts } from "../../mockData/MockData";
import { useContext } from "react";
import { CartContext } from "../../contexts/CartContext";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

export default function Mobile_CartItem() {
  const { cartContent, updateQuantity, removeFromCart, clearCart } =
    useContext(CartContext);
  const navigate = useNavigate();

  function handleClearCart() {
    if (
      confirm(
        "Are You Sure You Want To Clear All The Cart The Saved Product Will`t Be Avaliable Any More",
      )
    ) {
      clearCart();
    }
  }

  return (
    <div className="mobile-cart md:hidden">
      {cartContent.length === 0 ? (
        // ===========================   empty Cart
        <div className="text-textmuted flex h-40 items-center justify-center text-xl">
          There is no product in the cart
        </div>
      ) : (
        // ==================================================================  cart
        <div className="cart-cards-container mb-10 flex flex-wrap justify-center gap-x-10 gap-y-20">
          {cartContent.map((cartItem) => {
            const product = mockProducts.find(
              (product) => product.id === cartItem.productId,
            );

            if (!product) return null;

            return (
              // ====================================  cart product card
              <div
                className="cart-product-card relative flex w-55 flex-col items-center gap-y-2 border px-4 py-5 shadow-2xl"
                key={cartItem.id}
              >
                {/* ========================== remove item btn  */}
                <button
                  className="remove-btn bg-primary absolute top-0 right-0 h-8 w-8 items-center justify-center rounded-full border text-white"
                  onClick={() => removeFromCart(cartItem.id)}
                >
                  x
                </button>
                {/* ================= product img  */}
                <Link to={`/product/${product.id}`}>
                  <img
                    className="product-img"
                    src={product.images[0]}
                    alt={product.name}
                  />
                </Link>
                {/* ================= product name  */}
                <span className="product-name">{product.name}</span>
                {/* ================= selected varient  */}
                <div className="selected-varient flex h-10 items-center justify-center">
                  {cartItem.productColor ? (
                    <div className="flex items-center gap-2">
                      <span
                        className="size-5 rounded-full border-2"
                        style={{ backgroundColor: cartItem.productColor }}
                      ></span>
                      {cartItem.productColor}
                    </div>
                  ) : null}
                  {cartItem.productSize ? (
                    <span className="text-primary ml-2 flex items-center border p-2 font-bold">
                      {cartItem.productSize}
                    </span>
                  ) : null}
                </div>
                {/* ================= price  */}
                <span className="product-price">{product.price} EGP</span>
                {/* =============== quantity  */}
                <span className="product-quantity-box border-textmuted flex h-8 w-40 items-center justify-center border">
                  <button
                    className="hover:bg-primary border-textmuted flex h-full w-10 items-center justify-center border-r px-2"
                    onClick={() =>
                      updateQuantity(
                        cartItem.id,
                        Math.max(1, cartItem.productQuantity - 1),
                      )
                    }
                  >
                    -
                  </button>
                  <input
                    className="product-quantity border-textmuted gap-x- flex h-11 w-25 rounded-sm border border-none px-4 text-center outline-none"
                    type="number"
                    min={1}
                    value={cartItem.productQuantity}
                    onChange={(e) =>
                      updateQuantity(cartItem.id, Number(e.target.value))
                    }
                    onBlur={(e) =>
                      updateQuantity(
                        cartItem.id,
                        Math.max(1, Number(e.target.value)),
                      )
                    }
                  />
                  <button
                    className="hover:bg-primary border-textmuted flex h-full w-10 items-center justify-center border-l px-2"

                    onClick={() =>
                      updateQuantity(cartItem.id, cartItem.productQuantity + 1)
                    }
                  >
                    +
                  </button>
                </span>
                {/* ================= total price */}
                <span>{product.price * cartItem.productQuantity} EGP</span>
              </div>
            );
          })}
        </div>
      )}
      {/* ================================================= mobile cart footer  */}
      <div className="cart-box-footer mb-10 flex justify-between">
        <button
          className="border-dark border px-12 py-4"
          onClick={() => navigate("/")}
        >
          Return To Shop
        </button>
        <button
          className="border-dark border px-12 py-4"
          onClick={handleClearCart}
        >
          clear Cart
        </button>
      </div>
    </div>
  );
}
