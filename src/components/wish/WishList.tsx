import { useContext } from "react";
import iconDelete from "@assets/icon-delete.png";
import { wishContext } from "./WishlistContext";
import AddToCartBtn from "../atoms/AddToCart";
import ProductCard from "../product/ProductCard";
import { useProductsByIds } from "../../hooks/useProductsByIds";
import { useProductList } from "../../hooks/useProductList";
import { getBestSellingProducts } from "../../services/productService";
import { Link } from "react-router-dom";

export default function WishList() {
  const { wishContent, removeFromWish } = useContext(wishContext);
  const { products: wishProducts, isLoading } = useProductsByIds(wishContent);
  const { products: suggested } = useProductList(getBestSellingProducts);

  return (
    <div className="wish-page main-page py-20">
      <div className="wish-sec-header mb-15 flex flex-wrap items-center justify-between gap-y-5">
        <h3 className="wish-sec-title text-lg">
          Wishlist ({wishContent.length})
        </h3>
        <button className="move-to-bag-btn h-14 w-56 rounded-sm border shadow hover:scale-105">
          Move All To Bag
        </button>
      </div>
      {!isLoading && wishProducts.length === 0 ? (
        <div className="flex h-75 items-center justify-center">
          <h1 className="text-4xl"> Your wishlist is empty </h1>
        </div>
      ) : (
        <div className="wish-list-content flex flex-wrap justify-center gap-x-7.5 gap-y-5">
          {wishContent.map((wishItem) => {
            const currentProduct = wishProducts.find((p) => p.id === wishItem);
            if (!currentProduct) return null;
            return (
              <div
                key={currentProduct.id}
                className="wish-item-card group h-81 w-68 shadow"
                data-testid="wishlist-item"
              >
                <div className="upper-card-sec bg-muted relative flex items-center justify-center p-5">
                  <img
                    className="product-img size-40"
                    src={currentProduct.images[0]}
                    alt={currentProduct.name}
                  />

                  {currentProduct.oldPrice && (
                    <span className="bg-primary absolute top-2.5 left-2.5 px-2 py-1 text-[12px] text-white">
                      -
                      {Math.round(
                        ((currentProduct.oldPrice - currentProduct.price) /
                          currentProduct.oldPrice) *
                          100,
                      )}
                      %{" "}
                    </span>
                  )}

                  <AddToCartBtn product={currentProduct} />
                  <button
                    className="icon-delete absolute top-2 right-2 rounded-full bg-white p-2 hover:scale-110"
                    onClick={() => removeFromWish(currentProduct.id)}
                  >
                    <img src={iconDelete} alt="iconDelete" />
                  </button>
                </div>

                <div className="lower-card-sec px-2 py-4">
                  <h6 className="font-medium"> {currentProduct.name} </h6>
                  <p className="text-primary">
                    {currentProduct.price}
                    {currentProduct.oldPrice && (
                      <span className="text-textmuted ml-5 line-through">
                        {currentProduct.oldPrice}
                      </span>
                    )}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="for-you-header flex items-center justify-between">
        <h3 className="other-sec-title mt-22 mb-19 flex items-center gap-x-4 text-lg">
          <span className="pink-bar bg-primary block h-10 w-5 rounded-sm"></span>
          Just For You
        </h3>
        <Link
          to={"/products"}
          className="See-All-btn flex h-14 w-37.5 items-center justify-center rounded-sm border hover:scale-105"
        >
          See All
        </Link>
      </div>
      <div className="just-for-you-section flex flex-wrap justify-around gap-y-10">
        {suggested.map((spicialProduct) => (
          <ProductCard key={spicialProduct.id} product={spicialProduct} />
        ))}
      </div>
    </div>
  );
}
