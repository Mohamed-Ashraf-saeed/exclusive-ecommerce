import { useState, type ReactNode } from "react";

type FilterSectionProps = {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
};

export default function FilterSection({
  title,
  children,
  defaultOpen = false,
}: FilterSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <section className="border-b border-gray-200 py-4">
      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between font-medium"
      >
        {title}

        <span
          className={`transition-transform duration-300 ${
            isOpen ? "" : "rotate-90"
          }`}
        >
          ▼
        </span>
      </button>

      {isOpen && <div className="mt-4">{children}</div>}
    </section>
  );
}
