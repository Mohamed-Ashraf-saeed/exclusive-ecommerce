import type { Product } from "../../types/GlopalTypes";
import ProductVarient from "./ProductVarient";
import { createPortal } from "react-dom";
type QuickViewProps = {
  product: Product;
  onClose: () => void;
};

export default function QuickView({ product, onClose }: QuickViewProps) {
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-5">
      <div className="relative w-full max-w-4xl rounded-md bg-white p-8">
        <button className="absolute top-4 right-4" onClick={onClose}>
          ✕
        </button>

        <div className="flex flex-col items-center">
          <div className="w-1/4">
            <img
              src={product.images[0]}
              alt={product.name}
              className="size-full object-contain"
            />
          </div>

          <div className="w-3/4">
            <h2 className="text-center text-lg font-semibold sm:text-2xl">
              {product.name}
            </h2>

            <p className="text-primary mt-4 text-xl font-medium">
              ${product.price}
            </p>
            <ProductVarient product={product} mode="quik" />
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
