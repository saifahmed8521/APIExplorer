"use client";

import { useMemo, useState } from "react";
import { filterApis, groupApisAlphabetically } from "@/lib/utils";
import { ApiItem } from "@/types/api.types";
import { CategoryFilter } from "@/constants/categories";

export function useFilters(apis: ApiItem[], search: string) {
const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");

// ✅ Filtered APIs
const filteredApis = useMemo(() => {
return filterApis(apis, search, activeCategory);
}, [apis, search, activeCategory]);

// ✅ Grouped APIs
const groupedApis = useMemo(() => {
return groupApisAlphabetically(filteredApis);
}, [filteredApis]);

// ✅ Available letters
const availableLetters = useMemo(() => {
return groupedApis.map((section) => section.letter);
}, [groupedApis]);

return {
activeCategory,
setActiveCategory,
filteredApis,
groupedApis,
availableLetters,
};
}
