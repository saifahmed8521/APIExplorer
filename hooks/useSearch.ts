"use client";

import { useState, useEffect } from "react";

export function useSearch(initialValue = "") {
  const [search, setSearch] = useState(initialValue);
  const [debouncedSearch, setDebouncedSearch] = useState(initialValue);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  return {
    search,          // raw value → bind to the input (stays responsive)
    setSearch,
    debouncedSearch, // debounced value → pass to useFilters
    isSearching: debouncedSearch.trim().length > 0,
  };
}