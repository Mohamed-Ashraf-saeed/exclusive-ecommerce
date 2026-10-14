import deliveryIcon from "@assets/icon-delivery.png";
import returnIcon from "@assets/Icon-return.png";
import { mockProducts } from "../mockData/MockData";
import { useParams } from "react-router-dom";
import StarRating from "../components/atoms/StarRating";
import ImgArea from "../components/product-detail-comp/ImgArea";
import ProductCard from "../components/ProductCard";
import NotFound from "./NotFound";
import Breadcrumbs from "../components/BreadCramp";
import ProductVarient from "../components/product-detail-comp/ProductVarient";

export default function ProductDetail() {
  const { id } = useParams();
  const product = mockProducts.find((product) => product.id === id);
  // ======================================================

  if (!product) return <NotFound />;
  const relatedProducts = mockProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);
  // ============================================================ jsx element
  return (
    <div className="product_page main-page">
      <Breadcrumbs
        items={[
          { label: "Account", link: "/Account" },
          { label: `${product.category}`, link: "/" },
          { label: `${product.name}` },
        ]}
        // ========================================= the product
      />
      <div className="product_area mb-35 flex flex-wrap justify-center gap-x-28 lg:flex-nowrap">
        <ImgArea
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

          <ProductVarient product={product} mode="detail" />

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
