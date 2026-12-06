"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, Eye, MapPin, Play, X } from "lucide-react";
import { BRAND_INFO, type VideoItem } from "@/lib/mockData";
import { YouTubeIcon } from "@/components/ui/YouTubeIcon";
import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";

interface VideoPlayerModalProps {
  video: VideoItem | null;
  onClose: () => void;
}

export function VideoPlayerModal({ video, onClose }: VideoPlayerModalProps) {
  const { lockScroll, unlockScroll } = useSmoothScroll();

  useEffect(() => {
    if (!video) return;
    lockScroll("video-player-modal");
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      unlockScroll("video-player-modal");
    };
  }, [video, onClose, lockScroll, unlockScroll]);

  const isRealYouTubeId =
    video !== null && /^[a-zA-Z0-9_-]{11}$/.test(video.youtubeId);

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl overflow-hidden rounded-xl border-2 border-[#111827] bg-white shadow-[8px_8px_0px_#111827]"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-gray-200 bg-[#FAF9F6] px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2.5 overflow-hidden">
                <span className="shrink-0 rounded border border-[#111827] bg-[#FACC15] px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-[#111827]">
                  {video.series}
                </span>
                <span className="hidden items-center gap-1 font-mono text-xs font-semibold text-[#4B5563] sm:inline-flex">
                  <MapPin className="h-3.5 w-3.5 text-[#DC2626]" />
                  {video.routeTag}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close video player"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gray-300 bg-white text-[#111827] transition-colors hover:border-[#111827] hover:bg-[#FACC15]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Player Frame */}
            <div className="relative aspect-video w-full bg-black">
              {isRealYouTubeId ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                />
              ) : (
                <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gray-900 p-5 text-center sm:p-6">
                  <Image
                    src={video.thumbnailUrl}
                    alt={video.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 896px"
                    className="object-cover opacity-45"
                  />
                  <div className="relative z-10 flex max-w-lg flex-col items-center">
                    <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-[#DC2626] text-white shadow-lg">
                      <Play className="ml-0.5 h-6 w-6 fill-current" />
                    </div>
                    <p className="rounded bg-[#FACC15] px-2.5 py-0.5 font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#111827]">
                      {video.thumbHeadline ??
                        video.episodeTag ??
                        "Creator Preview"}
                    </p>
                    <p className="mt-2.5 text-xs font-medium text-white drop-shadow sm:text-sm">
                      Connect your YouTube video ID in MongoDB Atlas to stream
                      inline, or watch live on {BRAND_INFO.handle}.
                    </p>
                    <a
                      href={BRAND_INFO.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 rounded-lg border-2 border-white bg-[#DC2626] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wide text-white shadow-md transition-transform hover:scale-[1.02]"
                    >
                      <YouTubeIcon className="h-4 w-4" />
                      <span>Watch on YouTube</span>
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Details */}
            <div className="space-y-3 p-4 sm:p-5">
              <h2
                id="video-modal-title"
                className="text-base font-extrabold text-[#111827] sm:text-xl"
              >
                {video.title}
              </h2>
              <p className="text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                {video.description}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 pt-3 text-xs text-[#4B5563]">
                <div className="flex items-center gap-4 font-mono font-semibold">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#111827]" />
                    {video.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Eye className="h-3.5 w-3.5 text-[#DC2626]" />
                    {video.views.toLocaleString("en-IN")} views
                  </span>
                </div>
                <a
                  href={BRAND_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-extrabold text-[#DC2626] hover:underline"
                >
                  <YouTubeIcon className="h-4 w-4" />
                  <span>Open {BRAND_INFO.handle}</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
