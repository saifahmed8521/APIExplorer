"use client";

import CategoryChips from "@/components/api/CategoryChips";
import { CategoryFilter } from "@/constants/categories";

interface ApiFiltersProps {
  activeCategory: CategoryFilter;
  onCategoryChange: (category: CategoryFilter) => void;
}

export default function ApiFilters({
  activeCategory,
  onCategoryChange,
}: ApiFiltersProps) {
  return (
    <CategoryChips
      activeCategory={activeCategory}
      onChange={onCategoryChange}
    />
  );
}