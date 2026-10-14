import halfStarIcon from "@assets/star-half-filled.png";
import filledStar from "@assets/filled-star.png";
import emptyStar from "@assets/empty-star.png";

type StarRatingProps = {
  rating: number;
  reviewsCount?: number;
  inStock?: boolean;
};

export default function StarRating({
  rating,
  reviewsCount,
  inStock,
}: StarRatingProps) {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  return (
    <div className="flex h-5 items-center">
      {Array.from({ length: fullStars }).map((_, i) => (
        <img
          key={`full-${i}`}
          src={filledStar}
          alt="filled star"
          className="h-5 w-5"
        />
      ))}

      {halfStar && (
        <img src={halfStarIcon} alt="half star" className="h-5 w-5" />
      )}

      {Array.from({ length: emptyStars }).map((_, i) => (
        <img
          key={`empty-${i}`}
          src={emptyStar}
          alt="empty star"
          className="h-5 w-5"
        />
      ))}
      {reviewsCount !== undefined && (
        <span className="text-textmuted ml-2 text-sm">({reviewsCount})</span>
      )}

      {inStock ? (
        <span className="availability ml-4 text-[#00FF66]">in stock</span>
      ) : (
        <span className="availability text-textmuted ml-4">out of stock</span>
      )}
    </div>
  );
}
