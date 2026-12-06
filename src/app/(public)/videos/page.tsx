"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Film } from "lucide-react";
import { BRAND_INFO, MOCK_VIDEOS, type VideoItem } from "@/lib/mockData";
import type { VideoSeries } from "@/models/Video";
import { VideoCard } from "@/components/videos/VideoCard";
import { VideoPlayerModal } from "@/components/videos/VideoPlayerModal";
import { YouTubeIcon } from "@/components/ui/YouTubeIcon";
import { cn } from "@/lib/utils";

const SERIES_FILTERS: ReadonlyArray<"All" | VideoSeries> = [
  "All",
  "30 Days Shift Challenge",
  "Engineer's Earnings & Toll Math",
  "Peak Hour Mumbai Gridlock",
  "Outstation: Pune • Nashik • Goa",
];

const ROUTE_TAG_FILTERS: ReadonlyArray<string> = [
  "All Routes",
  "Mumbai Local",
  "Mumbai → Pune",
  "Mumbai → Nashik",
  "Mumbai → Goa",
];

function VideosArchiveClient() {
  const searchParams = useSearchParams();
  const initialSeriesParam = searchParams.get("series");
  const initialRouteParam = searchParams.get("routeTag");

  const validInitialSeries = SERIES_FILTERS.includes(
    initialSeriesParam as "All" | VideoSeries
  )
    ? (initialSeriesParam as "All" | VideoSeries)
    : "All";

  const validInitialRoute = ROUTE_TAG_FILTERS.includes(
    initialRouteParam ?? ""
  )
    ? (initialRouteParam as string)
    : "All Routes";

  const [selectedSeries, setSelectedSeries] = useState<"All" | VideoSeries>(
    validInitialSeries
  );
  const [selectedRoute, setSelectedRoute] = useState<string>(validInitialRoute);
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  const filteredVideos = useMemo(() => {
    return MOCK_VIDEOS.filter((video) => {
      if (selectedSeries !== "All" && video.series !== selectedSeries) {
        return false;
      }
      if (selectedRoute !== "All Routes" && video.routeTag !== selectedRoute) {
        return false;
      }
      return true;
    });
  }, [selectedSeries, selectedRoute]);

  return (
    <>
      <div className="space-y-6">
        <header className="flex flex-col justify-between gap-4 border-b border-gray-300 pb-5 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded border border-[#111827] bg-[#FACC15] px-2.5 py-1 font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#111827]">
              <Film className="h-3.5 w-3.5" />
              <span>{BRAND_INFO.totalVideos} Real Drives Archive</span>
            </div>
            <h1 className="text-3xl font-black tracking-tight text-[#111827] sm:text-4xl">
              Vlog Archive &amp; Series
            </h1>
            <p className="max-w-2xl text-sm text-[#4B5563] sm:text-base">
              Filter by flagship series or highway corridor and watch N-Route
              Vlogs directly inside the site.
            </p>
          </div>

          <a
            href={BRAND_INFO.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg border-2 border-[#111827] bg-[#DC2626] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wide text-white shadow-[3px_3px_0px_#111827] transition-transform hover:-translate-y-0.5"
          >
            <YouTubeIcon className="h-4 w-4" />
            <span>Open Channel</span>
          </a>
        </header>

        <div className="space-y-3 rounded-xl border border-gray-200 bg-white p-4 sm:p-5">
          <div className="flex flex-wrap gap-2">
            {SERIES_FILTERS.map((series) => {
              const active = selectedSeries === series;
              return (
                <button
                  key={series}
                  type="button"
                  onClick={() => setSelectedSeries(series)}
                  className={cn(
                    "rounded-lg border px-3.5 py-1.5 text-xs font-bold transition-colors",
                    active
                      ? "border-[#111827] bg-[#FACC15] text-[#111827] shadow-[2px_2px_0px_#111827]"
                      : "border-gray-200 bg-[#FAF9F6] text-[#4B5563] hover:border-[#111827] hover:text-[#111827]"
                  )}
                >
                  {series}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-gray-200 pt-3">
            <span className="mr-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#4B5563]">
              Route:
            </span>
            {ROUTE_TAG_FILTERS.map((route) => {
              const active = selectedRoute === route;
              return (
                <button
                  key={route}
                  type="button"
                  onClick={() => setSelectedRoute(route)}
                  className={cn(
                    "rounded-md border px-3 py-1 font-mono text-[11px] font-bold transition-colors",
                    active
                      ? "border-[#111827] bg-[#111827] text-[#FACC15]"
                      : "border-gray-200 bg-[#FAF9F6] text-[#4B5563] hover:border-[#111827] hover:text-[#111827]"
                  )}
                >
                  {route}
                </button>
              );
            })}
          </div>
        </div>

        {filteredVideos.length === 0 ? (
          <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
            <p className="text-base font-extrabold text-[#111827]">
              No vlogs found for this series + route combination.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedSeries("All");
                setSelectedRoute("All Routes");
              }}
              className="mt-4 rounded-lg border border-[#111827] bg-[#FACC15] px-5 py-2 text-xs font-extrabold text-[#111827]"
            >
              Show All Vlogs
            </button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredVideos.map((video) => (
              <VideoCard
                key={video._id}
                video={video}
                onPlay={setActiveVideo}
              />
            ))}
          </div>
        )}
      </div>

      <VideoPlayerModal
        video={activeVideo}
        onClose={() => setActiveVideo(null)}
      />
    </>
  );
}

export default function VideosPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-xl border border-gray-200 bg-white p-8 text-sm text-[#4B5563]">
          Loading vlog archive...
        </div>
      }
    >
      <VideosArchiveClient />
    </Suspense>
  );
}
