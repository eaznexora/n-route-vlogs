"use client";

import { Search, SlidersHorizontal } from "lucide-react";
import { CORRIDOR_OPTIONS, UPDATE_CATEGORIES } from "@/lib/mockData";
import type { UpdateCategory } from "@/models/Update";
import { cn } from "@/lib/utils";

interface UpdateFiltersProps {
  selectedCategory: "All" | UpdateCategory;
  onCategoryChange: (category: "All" | UpdateCategory) => void;
  selectedCorridor: string;
  onCorridorChange: (corridor: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function UpdateFilters({
  selectedCategory,
  onCategoryChange,
  selectedCorridor,
  onCorridorChange,
  searchQuery,
  onSearchChange,
}: UpdateFiltersProps) {
  return (
    <div className="space-y-4 rounded-xl border border-gray-200 bg-white p-4 sm:p-5">
      <div className="flex flex-wrap gap-2">
        {UPDATE_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => onCategoryChange(category)}
              className={cn(
                "rounded-lg border px-3.5 py-1.5 text-xs font-bold transition-colors",
                active
                  ? "border-[#111827] bg-[#FACC15] text-[#111827] shadow-[2px_2px_0px_#111827]"
                  : "border-gray-200 bg-[#FAF9F6] text-[#4B5563] hover:border-[#111827] hover:text-[#111827]"
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="grid gap-3 sm:grid-cols-12">
        <div className="relative sm:col-span-8">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4B5563]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search Mumbai areas, highways, tolls, or alerts..."
            className="h-11 w-full rounded-lg border border-gray-300 bg-[#FAF9F6] pl-10 pr-4 text-sm text-[#111827] placeholder:text-gray-500 focus:border-[#111827] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="relative sm:col-span-4">
          <SlidersHorizontal className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#111827]" />
          <select
            aria-label="Filter by highway corridor"
            value={selectedCorridor}
            onChange={(e) => onCorridorChange(e.target.value)}
            className="h-11 w-full appearance-none rounded-lg border border-gray-300 bg-[#FAF9F6] pl-10 pr-8 text-sm font-semibold text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
          >
            {CORRIDOR_OPTIONS.map((corridor) => (
              <option key={corridor} value={corridor}>
                {corridor}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
