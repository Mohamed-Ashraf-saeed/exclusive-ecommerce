import deliveryIcon from "@assets/icon-delivery.png";
import returnIcon from "@assets/Icon-return.png";
import { useParams } from "react-router-dom";
import NotFound from "../NotFound";
import Breadcrumbs from "../atoms/BreadCramp";
import ImgArea from "./ImgArea";
import StarRating from "../atoms/StarRating";
import ProductVarient from "./ProductVarient";
import ProductCard from "./ProductCard";
import { getCategories } from "../../services/categoryService";
import { useProduct } from "../../hooks/useProduct";

const categories = getCategories();

export default function ProductDetail() {
  const { id } = useParams();
  const { product, relatedProducts, isLoading, error } = useProduct(id);

  // ======================================================

  if (isLoading)
    return <div className="main-page py-10">Loading product...</div>;
  if (error) return <div className="main-page py-10">{error}</div>;
  if (!product) return <NotFound />;

  const categoryName =
    categories.find((c) => c.id === product.categoryId)?.name ?? "Products";
  // ============================================================ jsx element
  return (
    <div className="product_page main-page">
      <Breadcrumbs
        items={[
          { label: "Home", link: "/" },
          { label: categoryName, link: "/products" },
          { label: product.name },
        ]}
        // ========================================= the product
      />
      <div className="product_area mb-35 flex flex-wrap justify-center gap-x-28 lg:flex-nowrap">
        <ImgArea
          key={product.id}
          images={product.images.slice(0, 4)}
          productName={product.name}
        />

        <div
          className="product_Detail flex flex-col gap-y-4 text-[14px]"
          data-testid="product-details"
        >
          <h3 className="text-xl font-semibold"> {product.name} </h3>
          <StarRating
            rating={product.rating}
            reviewsCount={product.reviewsCount}
            inStock={product.inStock}
          />
          <p className="price font text-xl">
            {product.price} E.P
            {product.oldPrice && (
              <span className="text-textmuted pl-2 line-through">
                {product.oldPrice} E.P
              </span>
            )}
          </p>
          <p className="descreption border-textmuted border-b pb-6 md:w-93">
            {product.description}
          </p>

          <ProductVarient key={product.id} product={product} mode="detail" />

          <div className="mt-6 flex flex-col rounded border text-sm">
            <button className="delivery-btn hover:bg-primary border-textmuted flex items-center gap-x-4 rounded border-b px-4 py-4 pt-6 hover:opacity-90">
              <img src={deliveryIcon} alt="deliveryIcon" />
              <div className="flex flex-col items-start">
                <span className="text-dark text-[16px] font-medium">
                  Free Delivery
                </span>
                <span>Enter your postal code for Delivery Availability</span>
              </div>
            </button>
            <button className="return-btn hover:bg-primary flex items-center gap-x-4 rounded px-4 py-4 pb-6 hover:opacity-90">
              <img src={returnIcon} alt="returnIcon" />
              <div className="flex flex-col items-start">
                <span className="text-dark text-[16px] font-medium">
                  Return Delivery
                </span>
                <span>Free 30 Days Delivery Returns. Details</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* ============================= other product section  */}
      <div className="other_products flex flex-wrap justify-center gap-x-7.5">
        {relatedProducts.map((related) => (
          <ProductCard key={related.id} product={related} />
        ))}
      </div>
    </div>
  );
}
