export const categories = [
  "All",
  "Weather",
  "AI",
  "Finance",
  "Crypto",
  "Images",
  "Sports",
  "Health",
  "Travel",
] as const;

export type CategoryFilter = (typeof categories)[number];