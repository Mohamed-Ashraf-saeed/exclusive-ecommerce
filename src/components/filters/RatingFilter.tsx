import type { RatingFacetOption } from "../../types/GlopalTypes";

type RatingFilterProps = {
  options: RatingFacetOption[];
  selected: number | null;
  onChange: (rating: number | null) => void;
};

export default function RatingFilter({
  options,
  selected,
  onChange,
}: RatingFilterProps) {
  return (
    <div className="flex flex-col gap-3 text-sm">
      <label className="flex cursor-pointer items-center gap-2">
        <input
          type="radio"
          name="rating"
          checked={selected === null}
          onChange={() => onChange(null)}
          className="accent-primary"
        />
        Any rating
      </label>

      {options.map(({ minRating, count }) => (
        <label
          key={minRating}
          className="flex cursor-pointer items-center justify-between"
        >
          <span className="flex items-center gap-2">
            <input
              type="radio"
              name="rating"
              checked={selected === minRating}
              disabled={count === 0 && selected !== minRating}
              onChange={() => onChange(minRating)}
              className="accent-primary"
            />
            {minRating} ★ & up
          </span>
          <span className="text-textmuted">({count})</span>
        </label>
      ))}
    </div>
  );
}
