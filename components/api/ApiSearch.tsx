"use client";

import Input from "@/components/ui/Input";
import { Search } from "lucide-react";

interface ApiSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export default function ApiSearch({ value, onChange }: ApiSearchProps) {
  return (
    <div className="relative w-full max-w-xl">
      <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search APIs (e.g., weather, crypto, image…)"
        className="pl-11"
      />
    </div>
  );
}