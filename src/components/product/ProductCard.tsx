import quickViewIcon from "@assets/Quick View.png";
import type { Product } from "../../types/GlopalTypes";
import StarRating from "../atoms/StarRating";
import { useContext, useState } from "react";
import { wishContext } from "../wish/WishlistContext";
import AddToCartBtn from "../atoms/AddToCart";
import QuickView from "../product/QuickView";
import { Link } from "react-router-dom";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const { removeFromWish, addToWish, isInWish } = useContext(wishContext);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  function handleWishOnClick() {
    if (isInWish(product.id)) {
      removeFromWish(product.id);
    } else {
      addToWish(product.id);
    }
  }

  return (
    <div
      className="card h-87 w-67.5 shrink-0 p-2 transition-transform duration-300 hover:shadow-xl md:hover:scale-105"
      data-testid="product-card"
    >
      {/* ============================================== upper sec (quick icon / add wish icon / product image ) */}
      <div className="upper-Section bg-muted group relative flex h-62.5 items-center justify-center">
        <Link to={`/product/${product.id}`} data-testid="product-link">
          <img
            className="product-img h-45 w-47.5 object-contain"
            src={product.images[0]}
            alt={product.name}
          />
        </Link>
        {product.oldPrice && (
          <span className="discount_icon bg-primary absolute top-4 left-6 rounded-lg p-1 text-xs text-white">
            {Math.round(
              ((product.oldPrice - product.price) / product.oldPrice) * 100,
            )}
            %
          </span>
        )}
        <button
          className="whishListIcon absolute top-4 right-6 rounded-full bg-white p-1 text-xs"
          onClick={handleWishOnClick}
          data-testid="add-to-wishlist"
          type="button"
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
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button
          className="quickViewIcon absolute top-12 right-6 rounded-full bg-white p-1 text-xs"
          onClick={() => setIsQuickViewOpen(true)}
          type="button"
        >
          <img src={quickViewIcon} alt="quickViewIcon" />
        </button>
        <AddToCartBtn product={product} data-testid="add-to-cart" />
      </div>

      {/* ================================= card lower part ( name / price /rating / availability  ) */}
      <Link className="lower-sec flex flex-col" to={`/product/${product.id}`}>
        <p> {product.name}</p>
        <p className="product_price text-primary flex">
          {product.price} E.P
          <span className="text-textmuted pl-2 line-through">
            {product.oldPrice && (
              <span className="text-textmuted pl-2 line-through">
                {product.oldPrice} EGP
              </span>
            )}{" "}
          </span>
        </p>
        <StarRating
          rating={product.rating}
          reviewsCount={product.reviewsCount}
          inStock={product.inStock}
        />
      </Link>
      {/* =====================================quick view  model sec */}
      {isQuickViewOpen && (
        <QuickView
          product={product}
          onClose={() => setIsQuickViewOpen(false)}
        />
      )}
    </div>
  );
}
