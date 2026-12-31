import type { FormEvent } from "react";

type PriceFilterProps = {
  range: { min: number; max: number };
  minPrice: number | null;
  maxPrice: number | null;
  onApply: (min: number | null, max: number | null) => void;
};

export default function PriceFilter({
  range,
  minPrice,
  maxPrice,
  onApply,
}: PriceFilterProps) {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const min = data.get("min") ? Number(data.get("min")) : null;
    const max = data.get("max") ? Number(data.get("max")) : null;

    // Swap if the user entered them reversed
    if (min !== null && max !== null && min > max) onApply(max, min);
    else onApply(min, max);
  }

  const inputClass = "w-full rounded border px-2 py-1 text-sm";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <div className="flex gap-2">
        <input
          name="min"
          type="number"
          aria-label="Minimum price"
          min={range.min}
          max={range.max}
          placeholder={`${range.min}`}
          defaultValue={minPrice ?? ""}
          className={inputClass}
        />
        <input
          name="max"
          type="number"
          aria-label="Maximum price"
          min={range.min}
          max={range.max}
          placeholder={`${range.max}`}
          defaultValue={maxPrice ?? ""}
          className={inputClass}
        />
      </div>
      <button
        type="submit"
        className="bg-primary rounded py-2 text-sm text-white"
      >
        Apply
      </button>
    </form>
  );
}
