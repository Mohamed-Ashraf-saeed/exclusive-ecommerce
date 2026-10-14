import { mockProducts } from "../../mockData/MockData";
import { useContext } from "react";
import { CartContext } from "../../contexts/CartContext";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

export default function DT_CartItem() {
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
    <div className="cart-box mb-20 hidden flex-col gap-y-10 md:flex">
      {/* ====================================================== cart header  */}
      <div className="cart-box-header flex justify-between px-2">
        <span className="w-100">Product</span>
        <span>Price</span>
        <span>Quantity</span>
        <span>Subtotal</span>
      </div>
      {/* ========================================= cartbody */}
      {cartContent.length === 0 ? (
        // ======================== empty cart
        <div className="text-textmuted flex h-100 items-center justify-center text-4xl">
          There is no product in the cart
        </div>
      ) : (
        // ============================ not empty cart
        <div className="cart-box-body flex flex-col gap-y-10">
          {cartContent.map((cartItem) => {
            const product = mockProducts.find(
              (product) => product.id === cartItem.productId,
            );
            if (!product) return null;
            return (
              <div
                className="product-row group relative flex items-center justify-between"
                key={cartItem.id}
                data-testid="cart-item"
              >
                <button
                  data-testid="remove-from-cart"
                  onClick={() => removeFromCart(cartItem.id)}
                  className="remove-btn bg-primary absolute -top-1.5 -left-3 hidden h-4 w-4 items-center justify-center rounded-full border text-[10px] text-white group-hover:flex"
                >
                  x
                </button>
                <Link
                  to={`/product/${product.id}`}
                  className="product flex w-100 items-center gap-x-2"
                >
                  <img
                    className="size-9"
                    src={product.images[0]}
                    alt={product.name}
                  />
                  {product.name}
                  <div className="selected-varient flex items-center">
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
                </Link>
                <span className="body-product-price">{product.price} EGP</span>
                <input
                  className="product-quantity border-textmuted flex h-11 w-25 appearance-none rounded-sm border px-4 text-center"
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
                <span>{product.price * cartItem.productQuantity} EGP</span>
              </div>
            );
          })}
        </div>
      )}
      {/* =================================================cart footer */}
      <div className="cart-box-footer flex justify-between">
        <button
          className="return-btn border-dark border px-12 py-4"
          onClick={() => navigate("/")}
        >
          Return To Shop
        </button>
        <button
          onClick={() => handleClearCart()}
          className="clear-btn border-dark border px-12 py-4"
        >
          clear Cart
        </button>
      </div>
    </div>
  );
}
