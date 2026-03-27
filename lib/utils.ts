import { ApiItem } from "@/types/api.types";

// ✅ Fix: accept full boolean (true | false), not just false
export function cn(...classes: Array<string | boolean | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

// ✅ Fix: explicitly type the parameter as string | null | undefined
export function normalizeText(value?: string | null): string {
  return (value ?? "").trim().toLowerCase();
}

export function filterApis(
  apis: ApiItem[],
  search: string,
  category: string
): ApiItem[] {
  const normalizedSearch = normalizeText(search);

  return apis.filter((api) => {
    const matchesCategory = category === "All" || api.category === category;

    // ✅ Fix: use optional chaining on description and tags for safety
    const matchesSearch =
      !normalizedSearch ||
      normalizeText(api.name).includes(normalizedSearch) ||
      normalizeText(api.description ?? "").includes(normalizedSearch) ||
      normalizeText(api.category).includes(normalizedSearch) ||
      (api.tags ?? []).some((tag) =>
        normalizeText(tag).includes(normalizedSearch)
      );

    return matchesCategory && matchesSearch;
  });
}

export function groupApisAlphabetically(
  apis: ApiItem[]
): { letter: string; items: ApiItem[] }[] {
  const grouped = apis.reduce<Record<string, ApiItem[]>>((acc, api) => {
    // ✅ Fix: guard against empty name before calling charAt
    const firstChar = normalizeText(api.name).charAt(0).toUpperCase();
    const letter = /^[A-Z]$/.test(firstChar) ? firstChar : "#";

    if (!acc[letter]) acc[letter] = [];
    acc[letter].push(api);

    return acc;
  }, {});

  return Object.entries(grouped)
    .sort(([a], [b]) => {
      if (a === "#") return 1;
      if (b === "#") return -1;
      return a.localeCompare(b);
    })
    .map(([letter, items]) => ({
      letter,
      items: items.sort((a, b) => (a.name ?? "").localeCompare(b.name ?? "")),
    }));
}