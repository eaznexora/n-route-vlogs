"use client";

import { useMemo, useState } from "react";
import { Radio } from "lucide-react";
import { MOCK_UPDATES, type UpdateItem } from "@/lib/mockData";
import type { UpdateCategory } from "@/models/Update";
import { UpdateFilters } from "@/components/updates/UpdateFilters";
import { UpdateCard } from "@/components/updates/UpdateCard";
import { ShareModal } from "@/components/updates/ShareModal";

export default function UpdatesPage() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | UpdateCategory
  >("All");
  const [selectedCorridor, setSelectedCorridor] = useState("All Corridors");
  const [searchQuery, setSearchQuery] = useState("");
  const [shareTarget, setShareTarget] = useState<UpdateItem | null>(null);

  const filteredUpdates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MOCK_UPDATES.filter((item) => {
      if (selectedCategory !== "All" && item.category !== selectedCategory) {
        return false;
      }
      if (
        selectedCorridor !== "All Corridors" &&
        item.corridor !== selectedCorridor
      ) {
        return false;
      }
      if (q) {
        const haystack =
          `${item.title} ${item.summary} ${item.location} ${item.corridor} ${item.category}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [selectedCategory, selectedCorridor, searchQuery]);

  return (
    <>
      <div className="space-y-6">
        <header className="space-y-2 border-b border-gray-300 pb-5">
          <div className="inline-flex items-center gap-2 rounded border border-[#111827] bg-[#FACC15] px-2.5 py-1 font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#111827]">
            <Radio className="h-3.5 w-3.5 text-[#DC2626]" />
            <span>Real-World City Dispatch</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight text-[#111827] sm:text-4xl">
            Mumbai City &amp; Highway Updates
          </h1>
          <p className="max-w-2xl text-sm text-[#4B5563] sm:text-base">
            Live street observations from behind the wheel — gridlock traps,
            platform earning shifts, toll updates, and outstation ghat advisories.
          </p>
        </header>

        <UpdateFilters
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          selectedCorridor={selectedCorridor}
          onCorridorChange={setSelectedCorridor}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {filteredUpdates.length === 0 ? (
          <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
            <p className="text-base font-extrabold text-[#111827]">
              No dispatches match your current filter.
            </p>
            <p className="mt-1 text-sm text-[#4B5563]">
              Reset the category, corridor, or search keywords to view all Mumbai
              updates.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSelectedCorridor("All Corridors");
                setSearchQuery("");
              }}
              className="mt-4 rounded-lg border border-[#111827] bg-[#FACC15] px-5 py-2 text-xs font-extrabold text-[#111827]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredUpdates.map((update) => (
              <UpdateCard
                key={update._id}
                update={update}
                onShare={setShareTarget}
              />
            ))}
          </div>
        )}
      </div>

      <ShareModal
        isOpen={shareTarget !== null}
        onClose={() => setShareTarget(null)}
        title={shareTarget?.title ?? ""}
        slug={shareTarget?.slug ?? ""}
        location={shareTarget?.location}
      />
    </>
  );
}
