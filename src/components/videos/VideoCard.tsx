"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Eye, MapPin, Play } from "lucide-react";
import type { VideoItem } from "@/lib/mockData";

interface VideoCardProps {
  video: VideoItem;
  onPlay: (video: VideoItem) => void;
}

export function VideoCard({ video, onPlay }: VideoCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition-all hover:border-[#111827] hover:shadow-[4px_4px_0px_#111827]"
    >
      <button
        type="button"
        onClick={() => onPlay(video)}
        className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111827]"
      >
        <div className="relative aspect-video w-full overflow-hidden bg-gray-900">
          <Image
            src={video.thumbnailUrl}
            alt={video.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/15"
          />

          <span className="absolute left-2.5 top-2.5 rounded bg-[#111827] px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#FACC15]">
            {video.episodeTag ?? video.series}
          </span>

          {/* Creator Thumbnail Bold Overlay */}
          {video.thumbHeadline && (
            <div className="absolute inset-x-2.5 bottom-3 pr-14">
              <p className="inline-block bg-[#FACC15] px-1.5 py-0.5 text-xs font-black uppercase tracking-tight text-[#111827]">
                {video.thumbHeadline}
              </p>
              {video.thumbSubtext && (
                <p className="mt-0.5 line-clamp-1 text-[11px] font-bold text-white drop-shadow">
                  {video.thumbSubtext}
                </p>
              )}
            </div>
          )}

          <span className="absolute bottom-2.5 right-2.5 rounded bg-black/90 px-1.5 py-0.5 font-mono text-[11px] font-bold text-white">
            {video.duration}
          </span>

          <div className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-[#DC2626] text-white shadow-md transition-transform duration-200 group-hover:scale-110">
              <Play className="ml-0.5 h-5 w-5 fill-current" />
            </span>
          </div>

          {/* Red YouTube Progress Line */}
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-white/30">
            <div
              className="h-full bg-[#DC2626]"
              style={{ width: `${video.progressPercent ?? 40}%` }}
            />
          </div>
        </div>

        <div className="space-y-2 p-4">
          <p className="font-mono text-[11px] font-bold uppercase text-[#4B5563]">
            {video.series}
          </p>
          <h2 className="line-clamp-2 text-base font-extrabold leading-snug text-[#111827] group-hover:underline">
            {video.title}
          </h2>
          <p className="line-clamp-2 text-xs leading-relaxed text-[#4B5563]">
            {video.description}
          </p>
          <div className="flex items-center justify-between gap-2 border-t border-gray-200 pt-3 font-mono text-[11px] font-semibold text-[#4B5563]">
            <span className="inline-flex items-center gap-1 text-[#15803D]">
              <MapPin className="h-3.5 w-3.5" />
              {video.routeTag}
            </span>
            <span className="inline-flex items-center gap-1">
              <Eye className="h-3.5 w-3.5 text-[#DC2626]" />
              {video.views.toLocaleString("en-IN")}
            </span>
          </div>
        </div>
      </button>
    </motion.article>
  );
}
