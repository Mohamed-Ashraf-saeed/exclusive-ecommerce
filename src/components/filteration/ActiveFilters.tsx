import type { Category, ProductFilters } from "../../types/GlopalTypes";

type Chip = { key: keyof ProductFilters; value?: string; label: string };

type ActiveFiltersProp = {
  categories: Category[];
  selectedFilter: ProductFilters;
  onRemove: (key: keyof ProductFilters, value?: string) => void;
  onClear: () => void;
};

export default function ActiveFilters({
  selectedFilter,
  onRemove,
  onClear,
}: ActiveFiltersProp) {
  // ----------------------------------------- build chips
  const chips: Chip[] = [];

  selectedFilter.brands.forEach((b) =>
    chips.push({ key: "brands", value: b, label: b }),
  );

  selectedFilter.colors.forEach((c) =>
    chips.push({ key: "colors", value: c, label: c }),
  );

  selectedFilter.sizes.forEach((s) =>
    chips.push({ key: "sizes", value: s, label: s }),
  );

  selectedFilter.subcategoryIds.forEach((sub) =>
    chips.push({ key: "subcategoryIds", value: sub, label: sub }),
  );

  if (selectedFilter.inStockOnly) {
    chips.push({ key: "inStockOnly", label: "available" });
  }
  if (selectedFilter.mainCategoryId) {
    chips.push({ key: "mainCategoryId", label: selectedFilter.mainCategoryId });
  }

  if (selectedFilter.minPrice !== null) {
    chips.push({
      key: "minPrice",
      label: `minimum Price  ${selectedFilter.minPrice}`,
      value: `${selectedFilter.minPrice}`,
    });
  }

  if (selectedFilter.maxPrice !== null) {
    chips.push({
      key: "maxPrice",
      label: `max price ${selectedFilter.maxPrice}`,
      value: `${selectedFilter.maxPrice}`,
    });
  }
  if (selectedFilter.minRating !== null) {
    chips.push({
      key: "minRating",
      label: `${selectedFilter.minRating} ★ & up`,
    });
  }
  // -------------------------------------------------------------
  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      {chips.map((chip) => {
        return (
          <button
            key={`${chip.key}-${chip.value ?? ""}`}
            type="button"
            aria-label={`Remove filter ${chip.label}`}
            onClick={() => onRemove(chip.key, chip.value)}
            className="bg-surface hover:bg-muted rounded-full px-3 py-1 text-sm"
          >
            {chip.label} ✕
          </button>
        );
      })}

      {chips.length !== 0 && (
        <button
          type="button"
          onClick={onClear}
          className="text-primary text-sm underline"
        >
          Clear All
        </button>
      )}
    </div>
  );
}
