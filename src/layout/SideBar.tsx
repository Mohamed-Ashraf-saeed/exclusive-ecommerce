import { useState } from "react";
import { categories } from "../mockData/DataFilter";

export default function SideBar() {
  const [openCategory, setOpenCategory] = useState<string | null>(null);
  return (
    <aside className="border-textmuted bg-muted ml-10 flex w-full flex-col gap-y-4 border-r px-5 py-4 text-[16px] font-bold md:w-auto md:bg-transparent xl:ml-30">
      {categories.map((category) => (
        // ==================================================================================   category div
        <div key={category.name}>
          {/* =============================================== category btn  */}
          <button
            onClick={() =>
              setOpenCategory(
                openCategory === category.name ? null : category.name,
              )
            }
            className="font-medium"
          >
            <span
              className={`mr-2 inline-block transition-transform duration-300 ${
                openCategory === category.name ? "rotate-90" : ""
              }`}
            >
              &gt;
            </span>
            {category.name}
          </button>
          <div
            className={`overflow-hidden transition-all duration-300 ease-in-out ${openCategory === category.name ? "max-h-40 opacity-100" : "max-h-0 opacity-0"} `}
          >
            {category.subCategories.map((subcategory) => {
              return (
                <div key={subcategory} className="pl-8 font-extralight">
                  - {subcategory}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </aside>
  );
}
