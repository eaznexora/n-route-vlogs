"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  Fuel,
  MapPin,
  Navigation,
  Play,
  ReceiptIndianRupee,
  Route,
} from "lucide-react";
import { MOCK_VIDEOS, ROUTE_CORRIDORS, type VideoItem } from "@/lib/mockData";
import { VideoPlayerModal } from "@/components/videos/VideoPlayerModal";
import { cn } from "@/lib/utils";

const STATUS_BADGE = {
  Smooth: "border-[#15803D]/30 bg-[#15803D]/10 text-[#15803D]",
  "Peak Traffic": "border-[#111827] bg-[#FACC15] text-[#111827]",
  "Ghat Fog": "border-[#DC2626]/30 bg-[#DC2626]/10 text-[#DC2626]",
} as const;

export default function RoutesPage() {
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  return (
    <>
      <div className="space-y-8">
        <header className="space-y-2 border-b border-gray-300 pb-5">
          <div className="inline-flex items-center gap-2 rounded border border-[#111827] bg-[#FACC15] px-2.5 py-1 font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#111827]">
            <Route className="h-3.5 w-3.5" />
            <span>4 Major Corridors</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight text-[#111827] sm:text-4xl">
            Mumbai &amp; Intercity Cab Routes
          </h1>
          <p className="max-w-2xl text-sm text-[#4B5563] sm:text-base">
            Tested corridor intelligence from real Ola, Uber, and outstation cab
            runs — distances, drive times, FASTag tolls, CNG refuel points, and
            linked drive vlogs.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-2">
          {ROUTE_CORRIDORS.map((corridor, idx) => {
            const linkedVlogs = MOCK_VIDEOS.filter(
              (v) => v.routeTag === corridor.routeTag
            );

            return (
              <motion.section
                key={corridor.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.25, delay: idx * 0.05 }}
                className="flex flex-col justify-between rounded-xl border-2 border-[#111827] bg-white p-5 shadow-[4px_4px_0px_#111827] sm:p-6"
              >
                <div className="space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#DC2626]">
                        {corridor.origin} → {corridor.destination}
                      </p>
                      <h2 className="mt-1 text-xl font-black text-[#111827] sm:text-2xl">
                        {corridor.name}
                      </h2>
                    </div>

                    <span
                      className={cn(
                        "rounded-full border px-3 py-1 font-mono text-[11px] font-extrabold uppercase tracking-wider",
                        STATUS_BADGE[corridor.roadStatus]
                      )}
                    >
                      {corridor.roadStatus}
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed text-[#4B5563]">
                    {corridor.summary}
                  </p>

                  <div className="grid grid-cols-2 gap-3 rounded-lg border border-gray-200 bg-[#FAF9F6] p-4">
                    <div>
                      <p className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-[#4B5563]">
                        <Navigation className="h-3.5 w-3.5 text-[#111827]" />
                        Distance
                      </p>
                      <p className="mt-1 font-mono text-sm font-black text-[#111827]">
                        {corridor.distance}
                      </p>
                    </div>
                    <div>
                      <p className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-[#4B5563]">
                        <Clock className="h-3.5 w-3.5 text-[#111827]" />
                        Typical Drive
                      </p>
                      <p className="mt-1 font-mono text-sm font-black text-[#111827]">
                        {corridor.driveTime}
                      </p>
                    </div>
                    <div className="col-span-2 border-t border-gray-200 pt-3">
                      <p className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-[#4B5563]">
                        <ReceiptIndianRupee className="h-3.5 w-3.5 text-[#15803D]" />
                        Toll Estimate
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#111827]">
                        {corridor.tollEstimate}
                      </p>
                    </div>
                    <div className="col-span-2 border-t border-gray-200 pt-3">
                      <p className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-[#4B5563]">
                        <Fuel className="h-3.5 w-3.5 text-[#DC2626]" />
                        CNG / Fuel Advisory
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                        {corridor.cngNotes}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {corridor.keyCheckpoints.map((point) => (
                      <span
                        key={point}
                        className="inline-flex items-center gap-1 rounded border border-gray-200 bg-[#FAF9F6] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#111827]"
                      >
                        <MapPin className="h-3 w-3 text-[#DC2626]" />
                        {point}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-gray-200 pt-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#111827]">
                      Linked Drive Vlogs ({linkedVlogs.length})
                    </span>
                    <Link
                      href={`/videos?routeTag=${encodeURIComponent(
                        corridor.routeTag
                      )}`}
                      className="inline-flex items-center gap-1 text-xs font-extrabold text-[#111827] underline decoration-[#FACC15] decoration-2 underline-offset-4 hover:text-[#DC2626]"
                    >
                      <span>View playlist</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  <div className="mt-3 space-y-2">
                    {linkedVlogs.slice(0, 2).map((vlog) => (
                      <button
                        key={vlog._id}
                        type="button"
                        onClick={() => setActiveVideo(vlog)}
                        className="group flex w-full items-center justify-between gap-3 rounded-lg border border-gray-200 bg-[#FAF9F6] px-3.5 py-2.5 text-left transition-colors hover:border-[#111827] hover:bg-[#FACC15]/20"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#DC2626] text-white">
                            <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                          </span>
                          <span className="truncate text-xs font-bold text-[#111827] group-hover:underline">
                            {vlog.title}
                          </span>
                        </div>
                        <span className="shrink-0 font-mono text-[11px] font-semibold text-[#4B5563]">
                          {vlog.duration}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.section>
            );
          })}
        </div>
      </div>

      <VideoPlayerModal
        video={activeVideo}
        onClose={() => setActiveVideo(null)}
      />
    </>
  );
}
