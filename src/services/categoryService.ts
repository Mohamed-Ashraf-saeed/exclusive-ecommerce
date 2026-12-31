import { mockCategories } from "../mockData/MockData";
import type { Category } from "../types/GlopalTypes";

// Create a Map for fast lookup
const categoriesMap = new Map(
  mockCategories.map((category) => [category.id, category]),
);

// 1. Get all categories
export  function getCategories(): Category[] {
  return [...mockCategories];
}

// 2. Get category by ID
export async function getCategoryById(id: string): Promise<Category | null> {
  return categoriesMap.get(id) ?? null;
}

// 3. Get main categories
export async function getMainCategories(): Promise<Category[]> {
  return mockCategories.filter((category) => category.parentId === null);
}

// 4. Get direct subcategories
export async function getSubcategories(parentId: string): Promise<Category[]> {
  return mockCategories.filter((category) => category.parentId === parentId);
}

// Category Helpers
export function getDescendantCategoryIds(
  categoryId: string,
  categories: Category[],
): string[] {
  const descendants = new Set<string>([categoryId]);
  let currentParentIds = new Set([categoryId]);

  while (currentParentIds.size > 0) {
    const children = categories.filter(
      (category) =>
        category.parentId !== null &&
        currentParentIds.has(category.parentId) &&
        !descendants.has(category.id),
    );

    children.forEach((category) => {
      descendants.add(category.id);
    });

    currentParentIds = new Set(children.map((category) => category.id));
  }

  descendants.delete(categoryId);

  return [...descendants];
}
