import { useContext } from "react";
import { CartContext } from "../components/cart/CartContext";

export default function CartTester() {
  const { cartContent, addToCart, removeFromCart, updateQuantity, clearCart } =
    useContext(CartContext);

  return (
    <div className="flex h-100 flex-wrap items-center justify-center">
      <h2 className="w-full text-center text-2xl">🛒 Cart Tester</h2>

      <button
        className="bg-primary m-5 cursor-pointer border-2 p-4"
        onClick={() =>
          addToCart({
            productId: "p1",
            productQuantity: 1,
            productColor: "red",
            productSize: "M",
          })
        }
      >
        Add Red Shirt (M)
      </button>

      <button
        className="bg-primary m-5 cursor-pointer border-2 p-4"
        onClick={() =>
          addToCart({
            productId: "p2",
            productQuantity: 2,
            productColor: "blue",
            productSize: "L",
          })
        }
      >
        Add Blue Shirt (L)
      </button>

      <button
        className="bg-primary cursor-pointer: m-5 border-2 p-4"
        onClick={clearCart}
      >
        Clear Cart
      </button>

     <ul className="w-full flex flex-col items-center space-y-4 mt-6">
  {cartContent.map((item) => (
    <li
      key={item.id}
      className="flex w-3/4 items-center justify-between rounded-lg border border-gray-300 bg-white p-4 shadow-md"
    >
      <div className="text-lg font-semibold text-gray-700">
        {item.productId}{" "}
        <span className="text-sm text-gray-500">
          ({item.productColor}/{item.productSize})
        </span>
        <span className="ml-2 text-sm text-gray-600">
          Qty: {item.productQuantity}
        </span>
      </div>

      <div className="flex space-x-2">
        <button
          onClick={() => removeFromCart(item.id)}
          className="rounded bg-red-500 px-3 py-1 text-white hover:bg-red-600"
        >
          Remove
        </button>
        <button
          onClick={() => updateQuantity(item.id, item.productQuantity + 1)}
          className="rounded bg-green-500 px-3 py-1 text-white hover:bg-green-600"
        >
          +1
        </button>
        <button
          onClick={() =>
            updateQuantity(item.id, Math.max(1, item.productQuantity - 1))
          }
          className="rounded bg-yellow-500 px-3 py-1 text-white hover:bg-yellow-600"
        >
          -1
        </button>
      </div>
    </li>
  ))}
</ul>

    </div>
  );
}
