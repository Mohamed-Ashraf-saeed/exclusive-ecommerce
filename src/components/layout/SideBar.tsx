import { Link } from "react-router-dom";
import { getCategories } from "../../services/categoryService";

const mainCategories = getCategories().filter(
  (category) => category.parentId === null,
);

export default function SideBar() {
  return (
    <aside className="hidden h-fit  shrink-0 self-start md:sticky md:top-5 md:block">
      <h2 className="mb-4 text-lg font-semibold">Categories</h2>

      <nav aria-label="Product categories">
        <ul className="space-y-3">
          {mainCategories.map((category) => (
            <li key={category.id}>
              <Link
                to={`/products?category=${category.id}`}
                className="text-textmuted hover:text-primary text-sm"
              >
                {category.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}