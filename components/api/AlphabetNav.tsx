"use client";

import { alphabet } from "@/constants/alphabet";
import { cn } from "@/lib/utils";

interface AlphabetNavProps {
  activeLetter: string;
  availableLetters: string[];
  onLetterClick: (letter: string) => void;
}

export default function AlphabetNav({
  activeLetter,
  availableLetters,
  onLetterClick,
}: AlphabetNavProps) {
  return (
    <div className="sticky top-[132px] z-30 border-b border-slate-200 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/75">
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
        <div className="no-scrollbar overflow-x-auto">
          <div className="flex min-w-max gap-2">
            {alphabet.map((letter) => {
              const isAvailable = availableLetters.includes(letter);
              const isActive = activeLetter === letter;

              return (
                <button
                  key={letter}
                  onClick={() => isAvailable && onLetterClick(letter)}
                  disabled={!isAvailable}
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium transition",
                    isActive
                      ? "bg-blue-600 text-white"
                      : isAvailable
                      ? "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      : "cursor-not-allowed bg-slate-50 text-slate-300"
                  )}
                >
                  {letter}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}