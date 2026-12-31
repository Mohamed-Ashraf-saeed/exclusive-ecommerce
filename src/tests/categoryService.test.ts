import { describe, it, expect } from "vitest";
import {
  getCategories,
  getCategoryById,
  getMainCategories,
  getSubcategories,
  getDescendantCategoryIds,
} from "../services/categoryService";
import type { Category } from "../types/GlopalTypes";

describe("CategoryService", () => {
  // ========================================
  // getCategories
  // ========================================

  describe("getCategories", () => {
    it("should return all categories", async () => {
      const categories = await getCategories();

      expect(categories.length).toBeGreaterThan(0);
    });

    it("should return an array of categories with the required fields", async () => {
      const categories = await getCategories();

      categories.forEach((category) => {
        expect(category).toHaveProperty("id");
        expect(category).toHaveProperty("name");
        expect(category).toHaveProperty("parentId");
      });
    });
  });

  // ========================================
  // getCategoryById
  // ========================================

  describe("getCategoryById", () => {
    it("should return the category when ID exists", async () => {
      const categories = await getCategories();
      const expectedCategory = categories[0];

      const result = await getCategoryById(expectedCategory.id);

      expect(result).toEqual(expectedCategory);
    });

    it("should return null when ID does not exist", async () => {
      const result = await getCategoryById("unknown-category");

      expect(result).toBeNull();
    });
  });

  // ========================================
  // getMainCategories
  // ========================================

  describe("getMainCategories", () => {
    it("should return only main categories", async () => {
      const result = await getMainCategories();

      expect(result.length).toBeGreaterThan(0);

      result.forEach((category) => {
        expect(category.parentId).toBeNull();
      });
    });
  });

  // ========================================
  // getSubcategories
  // ========================================

  describe("getSubcategories", () => {
    it("should return only direct children of the selected category", async () => {
      const mainCategories = await getMainCategories();
      const parent = mainCategories[0];

      const result = await getSubcategories(parent.id);

      result.forEach((category) => {
        expect(category.parentId).toBe(parent.id);
      });
    });

    it("should return an empty array when category has no children", async () => {
      const categories = await getCategories();

      const leafCategory = categories.find(
        (category) =>
          !categories.some((child) => child.parentId === category.id),
      );

      if (!leafCategory) return;

      const result = await getSubcategories(leafCategory.id);

      expect(result).toEqual([]);
    });
  });

  // ========================================
  // getDescendantCategoryIds
  // ========================================

  describe("getDescendantCategoryIds", () => {
    const categories: Category[] = [
      { id: "electronics", name: "Electronics", parentId: null },
      { id: "phones", name: "Phones", parentId: "electronics" },
      { id: "laptops", name: "Laptops", parentId: "electronics" },
      { id: "samsung", name: "Samsung", parentId: "phones" },
      { id: "apple", name: "Apple", parentId: "phones" },
      { id: "gaming", name: "Gaming Laptops", parentId: "laptops" },
    ];

    it("should return descendants from all levels", () => {
      const result = getDescendantCategoryIds("electronics", categories);

      expect(result).toEqual([
        "phones",
        "laptops",
        "samsung",
        "apple",
        "gaming",
      ]);
    });

    it("should return an empty array when category has no descendants", () => {
      const result = getDescendantCategoryIds("samsung", categories);

      expect(result).toEqual([]);
    });

    it("should not include the original category", () => {
      const result = getDescendantCategoryIds("electronics", categories);

      expect(result).not.toContain("electronics");
    });

    it("should handle a circular relationship without infinite looping", () => {
      const circularCategories: Category[] = [
        { id: "a", name: "A", parentId: "c" },
        { id: "b", name: "B", parentId: "a" },
        { id: "c", name: "C", parentId: "b" },
      ];

      const result = getDescendantCategoryIds("a", circularCategories);

      expect(result).toEqual(["b", "c"]);
    });
  });
});
