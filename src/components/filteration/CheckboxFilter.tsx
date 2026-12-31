import type { FacetOption } from "../../types/GlopalTypes";

type CheckboxFilterProps = {
  options: FacetOption[];
  selected: string[];
  onToggle: (value: string) => void;
};

export default function CheckboxFilter({
  options,
  selected,
  onToggle,
}: CheckboxFilterProps) {
  return (
    <div className="flex max-h-60 flex-col gap-3 overflow-y-auto">

      {options.map(({ value, count }) => {
        const isSelected = selected.includes(value);

        return (
          <label
            key={value}
            className="flex cursor-pointer items-center justify-between text-sm"
          >


            <span className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={isSelected}
                disabled={count === 0 && !isSelected}
                onChange={() => onToggle(value)}
                className="accent-primary"
              />
              {value}
            </span>


            
            <span className="text-textmuted">({count})</span>


          </label>
        );
      })}


    </div>
  );
}