import { useContext } from "react";
import { mockProducts } from "../mockData/MockData";
import { wishContext } from "../contexts/WishlistContext";
import iconDelete from "@assets/icon-delete.png";
import AddToCartBtn from "../components/atoms/AddToCart";
import ProductCard from "../components/ProductCard";

export default function WishList() {
  const { wishContent, removeFromWish } = useContext(wishContext);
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

      <div className="wish-list-content flex flex-wrap justify-center gap-x-7.5 gap-y-10">
        {wishContent.map((wishItem) => {
          const currentProduct = mockProducts.find((p) => p.id === wishItem);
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
                    -35%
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

      <div className="for-you-header flex items-center justify-between">
        <h3 className="other-sec-title mt-22 mb-19 flex items-center gap-x-4 text-lg">
          <span className="pink-bar bg-primary block h-10 w-5 rounded-sm"></span>
          Just For You
        </h3>
        <button className="See-All-btn h-14 w-37.5 rounded-sm border hover:scale-105">
          See All
        </button>
      </div>

      <div className="just-for-you-section flex flex-wrap justify-around gap-y-10">
        {mockProducts
          .filter((p) => p.tags?.includes("Best Selling"))
          .slice(0, 4)
          .map((spicialProduct) => (
            <ProductCard key={spicialProduct.id} product={spicialProduct} />
          ))}
      </div>
    </div>
  );
}
