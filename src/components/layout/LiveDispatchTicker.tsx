"use client";

import Link from "next/link";
import { MOCK_UPDATES, type UpdateItem } from "@/lib/mockData";
import { cn } from "@/lib/utils";

const SEVERITY_DOT = {
  critical: "bg-[#DC2626]",
  high: "bg-[#FACC15]",
  normal: "bg-[#22C55E]",
} as const;

export function LiveDispatchTicker({ items }: { items?: UpdateItem[] }) {
  const pinned = (items ?? MOCK_UPDATES).filter((u) => u.isPinnedTicker);
  if (pinned.length === 0) return null;

  const loopItems = [...pinned, ...pinned];

  return (
    <div
      role="region"
      aria-label="Live Mumbai Dispatch Ticker"
      className="relative z-50 h-9 w-full max-w-full overflow-hidden border-b border-gray-900 bg-[#111827] text-white"
    >
      <div className="mx-auto flex h-full max-w-7xl items-center">
        {/* Breaking Badge */}
        <div className="flex h-full shrink-0 items-center gap-2 bg-[#DC2626] px-3 sm:px-4">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-85" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
          </span>
          <span className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-white">
            LIVE DISPATCH
          </span>
        </div>

        {/* Scrolling Alerts */}
        <div className="ticker-group relative flex h-full min-w-0 flex-1 items-center overflow-hidden">
          <div className="animate-ticker items-center gap-7 px-4">
            {loopItems.map((item, idx) => (
              <Link
                key={`${item._id}-${idx}`}
                href={`/updates/${item.slug}`}
                className="group inline-flex shrink-0 items-center gap-2 text-xs text-gray-100 transition-colors hover:text-[#FACC15]"
              >
                <span
                  className={cn(
                    "h-2 w-2 shrink-0 rounded-full",
                    SEVERITY_DOT[item.severity] ?? SEVERITY_DOT.normal
                  )}
                />
                <span className="font-mono text-[11px] font-bold uppercase text-[#FACC15]">
                  {item.corridor}:
                </span>
                <span className="font-medium text-white group-hover:underline">
                  {item.title}
                </span>
                <span className="text-gray-500" aria-hidden="true">
                  |
                </span>
              </Link>
            ))}
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#111827] to-transparent"
          />
        </div>
      </div>
    </div>
  );
}
