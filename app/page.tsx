"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bookmark, Settings, Sparkles } from "lucide-react";

import { useSearch } from "@/hooks/useSearch";
import { useFilters } from "@/hooks/useFilters";

import ApiSearch from "@/components/api/ApiSearch";
import CategoryChips from "@/components/api/CategoryChips";
import AlphabetNav from "@/components/api/AlphabetNav";
import ApiSection from "@/components/api/ApiSection";
import ApiGrid from "@/components/api/ApiGrid";
import TryApiPanel from "@/components/api/TryApiPanel";

import { ApiItem } from "@/types/api.types";

export default function HomePage() {
  const { search, setSearch, debouncedSearch, isSearching } = useSearch();

  // Fetch APIs from MongoDB Atlas via backend route
  const [apis, setApis] = useState<ApiItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApis = async () => {
      try {
        const res = await fetch("/api/apis");
        const data = await res.json();
        setApis(data.data);
      } catch (err) {
        console.error("Failed to fetch APIs", err);
      } finally {
        setLoading(false);
      }
    };
    fetchApis();
  }, []);

  const {
    activeCategory,
    setActiveCategory,
    filteredApis,
    groupedApis,
    availableLetters,
  } = useFilters(apis, debouncedSearch);

  const letters = availableLetters;
  const [activeLetter, setActiveLetter] = useState(letters[0] || "A");

  // Try API panel state
  const [tryApi, setTryApi] = useState<ApiItem | null>(null);
  const handleTryApi = (api: ApiItem) => setTryApi(api);

  useEffect(() => {
    if (!letters.includes(activeLetter)) {
      setActiveLetter(letters[0] || "A");
    }
  }, [letters, activeLetter]);

  useEffect(() => {
    if (isSearching) return;

    const observers: IntersectionObserver[] = [];

    groupedApis.forEach((section) => {
      const element = document.getElementById(`section-${section.letter}`);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveLetter(section.letter);
            }
          });
        },
        {
          rootMargin: "-180px 0px -60% 0px",
          threshold: 0.1,
        }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, [groupedApis, isSearching]);

  const handleScrollToLetter = (letter: string) => {
    setActiveLetter(letter);
    const element = document.getElementById(`section-${letter}`);
    if (!element) return;
    element.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <p className="text-slate-600">Loading APIs...</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/75">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-8">
              <Link href="/" className="flex items-center gap-2">
                <div className="rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 p-2 text-white shadow-sm">
                  <Sparkles className="h-5 w-5" />
                </div>
                <span className="text-lg font-semibold tracking-tight">
                  API Explorer
                </span>
              </Link>

              <nav className="flex items-center gap-5 text-sm">
                <Link href="/" className="font-semibold text-blue-600">
                  Explore
                </Link>
                <Link
                  href="/documentation"
                  className="text-slate-600 transition hover:text-slate-900"
                >
                  Documentation
                </Link>
                <Link
                  href="/community"
                  className="text-slate-600 transition hover:text-slate-900"
                >
                  Community
                </Link>
              </nav>
            </div>

            <div className="flex items-center gap-3">
              <ApiSearch value={search} onChange={setSearch} />

              <Link
                href="/bookmarks"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50"
                aria-label="Bookmarks"
              >
                <Bookmark className="h-5 w-5" />
              </Link>

              <button
                className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50"
                aria-label="Settings"
              >
                <Settings className="h-5 w-5" />
              </button>
            </div>
          </div>

          <CategoryChips
            activeCategory={activeCategory}
            onChange={setActiveCategory}
          />
        </div>
      </header>

      {!isSearching && (
        <AlphabetNav
          activeLetter={activeLetter}
          availableLetters={letters}
          onLetterClick={handleScrollToLetter}
        />
      )}

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-2">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Discover developer-friendly public APIs
          </h1>
          <p className="max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
            Browse APIs by category, search instantly, and explore clean,
            structured entries designed for fast developer workflows.
          </p>
        </div>

        {filteredApis.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">No APIs found</h2>
            <p className="mt-2 text-sm text-slate-600">
              Try adjusting your search or selecting a different category.
            </p>
          </div>
        ) : isSearching ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">
                Search Results
              </h2>
              <p className="text-sm text-slate-500">
                {filteredApis.length} result{filteredApis.length > 1 ? "s" : ""}
              </p>
            </div>
            <ApiGrid apis={filteredApis} onTryApi={handleTryApi} />
          </div>
        ) : (
          <div className="space-y-12">
            {groupedApis.map((section) => (
              <ApiSection
                key={section.letter}
                letter={section.letter}
                apis={section.items}
                onTryApi={handleTryApi}
              />
            ))}
          </div>
        )}
      </section>

      {/* Try API slide-in panel */}
      <TryApiPanel api={tryApi} onClose={() => setTryApi(null)} />
    </main>
  );
}