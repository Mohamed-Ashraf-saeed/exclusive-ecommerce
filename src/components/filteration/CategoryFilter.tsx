import { useState } from "react";
import type { Category, CategoryFacetOption } from "../../types/GlopalTypes";

type CategoryFilterProps = {
  categories: Category[];
  facets: CategoryFacetOption[];
  selectedMainCategory: string | null;
  selectedSubcategories: string[];
  onMainCategoryChange: (categoryId: string | null) => void;
  onSubcategoryToggle: (categoryId: string) => void;
};

export default function CategoryFilter({
  categories,
  facets,
  selectedMainCategory,
  selectedSubcategories,
  onMainCategoryChange,
  onSubcategoryToggle,
}: CategoryFilterProps) {
  const [expandedCategoryId, setExpandedCategoryId] = useState<string | null>(
    selectedMainCategory,
  );

  // Sync expanded category with external selection changes

  const getCount = (categoryId: string) =>
    facets.find((facet) => facet.value === categoryId)?.count ?? 0;

  const mainCategories = categories.filter(
    (category) => category.parentId === null,
  );

  // Handle Main Category Selection
  const handleMainCategoryChange = (categoryId: string) => {
    if (selectedMainCategory === categoryId) {
      onMainCategoryChange(null);
      setExpandedCategoryId(null);
      return;
    }

    onMainCategoryChange(categoryId);
    setExpandedCategoryId(categoryId);
  };

  // Handle Subcategory Rendering
  function renderSubcategories(parentId: string, depth = 0) {
    const children = categories.filter(
      (category) => category.parentId === parentId,
    );

    return children.map((category) => {
      const isSelected = selectedSubcategories.includes(category.id);
      const count = getCount(category.id);

      return (
        <div key={category.id} className="mt-3">
          <label
            className="flex cursor-pointer items-center justify-between gap-3 text-sm"
            style={{ paddingLeft: `${depth * 16}px` }}
          >
            <span className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={isSelected}
                disabled={count === 0 && !isSelected}
                onChange={() => onSubcategoryToggle(category.id)}
                className="accent-primary"
              />

              {category.name}
            </span>

            <span className="text-textmuted">({count})</span>
          </label>

          {renderSubcategories(category.id, depth + 1)}
        </div>
      );
    });
  }

  return (
    <div>
      {/* All Products */}
      <button
        type="button"
        onClick={() => {
          onMainCategoryChange(null);
          setExpandedCategoryId(null);
        }}
        className={`mb-4 flex w-full items-center justify-between text-sm ${
          selectedMainCategory === null
            ? "text-primary font-semibold"
            : "text-textmuted"
        }`}
      >
        All Products
      </button>

      {/* Main Categories */}
      {mainCategories.map((category) => {
        const isSelected = selectedMainCategory === category.id;
        const isExpanded = expandedCategoryId === category.id;
        const count = getCount(category.id);

        return (
          <div key={category.id} className="mb-4">
            <div className="flex items-center justify-between gap-3">
              {/* Main Category Checkbox and Name */}
              <label
                className={`flex cursor-pointer items-center gap-2 text-sm ${
                  isSelected ? "text-primary font-semibold" : "text-textmuted"
                }`}
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  disabled={count === 0 && !isSelected}
                  onChange={() => handleMainCategoryChange(category.id)}
                  className="accent-primary"
                />

                {category.name}
              </label>

              <div className="flex items-center gap-2">
                <span className="text-textmuted">({count})</span>

                {/* Expand / Collapse Button */}
                <button
                  type="button"
                  disabled={count === 0 && !isSelected}
                  onClick={() =>
                    setExpandedCategoryId((previous) =>
                      previous === category.id ? null : category.id,
                    )
                  }
                  aria-expanded={isExpanded}
                  aria-label={`${
                    isExpanded ? "Collapse" : "Expand"
                  } ${category.name}`}
                  className="text-textmuted px-1 disabled:opacity-40"
                >
                  {isExpanded ? "▼" : "▶"}
                </button>
              </div>
            </div>

            {/* Subcategories */}
            {isExpanded && (
              <div className="ml-3 border-l border-gray-200 pl-3">
                {renderSubcategories(category.id)}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
