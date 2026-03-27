"use client";

import { categories, CategoryFilter } from "@/constants/categories";
import { cn } from "@/lib/utils";

interface CategoryChipsProps {
  activeCategory: CategoryFilter;
  onChange: (category: CategoryFilter) => void;
}

export default function CategoryChips({
  activeCategory,
  onChange,
}: CategoryChipsProps) {
  return (
    <div className="no-scrollbar overflow-x-auto">
      <div className="flex min-w-max gap-3">
        {categories.map((category) => {
          const isActive = category === activeCategory;

          return (
            <button
              key={category}
              onClick={() => onChange(category)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-all",
                isActive
                  ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              )}
            >
              {category}
            </button>
          );
        })}
      </div>
    </div>
  );
}