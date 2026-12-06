"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Eye, Film, Play } from "lucide-react";
import {
  MOCK_VIDEOS,
  SERIES_SHOWCASE,
  type VideoItem,
} from "@/lib/mockData";
import { VideoPlayerModal } from "@/components/videos/VideoPlayerModal";
import { SectionHeaderReveal } from "@/components/home/ScrollMotion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function SeriesShowcase() {
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;
    if (!section || !grid) return;

    const cards = Array.from(
      grid.querySelectorAll<HTMLElement>("[data-series-card]")
    );
    if (cards.length === 0) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      cards.forEach((el) => el.classList.remove("opacity-0", "translate-y-6"));
      return;
    }

    const ctx = gsap.context(() => {
      cards.forEach((el) => el.classList.remove("translate-y-6"));
      gsap.set(cards, { y: 24 });

      gsap.to(cards, {
        opacity: 1,
        y: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: section,
          start: "top 86%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section
        ref={sectionRef}
        aria-label="Signature Vlog Series and Latest Episodes"
        className="space-y-6"
      >
        <SectionHeaderReveal
          eyebrow="03 / SIGNATURE VLOG SERIES"
          eyebrowClassName="text-[#15803D]"
          title="Signature Vlog Series & Latest Episodes"
          highlightWord="Signature Vlog"
          actionLabel="Browse All 283+ Vlogs"
          actionHref="/videos"
        />

        <div
          ref={gridRef}
          className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4"
        >
          {SERIES_SHOWCASE.map((series) => {
            const episode =
              MOCK_VIDEOS.find((v) => v.series === series.title) ??
              MOCK_VIDEOS[0];

            return (
              <article
                key={series.id}
                data-series-card
                className="opacity-0 translate-y-6 group flex min-w-0 flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-200 ease-out hover:-translate-y-1 hover:border-gray-900 hover:shadow-[4px_4px_0px_#111827] sm:hover:shadow-[5px_5px_0px_#111827]"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-full"
                  style={{ backgroundColor: series.accentColor }}
                />

                <button
                  type="button"
                  onClick={() => setActiveVideo(episode)}
                  className="group/thumb relative block aspect-video w-full overflow-hidden bg-gray-900 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111827]"
                >
                  <Image
                    src={episode.thumbnailUrl}
                    alt={episode.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-300 ease-out group-hover/thumb:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/15"
                  />

                  <span className="absolute left-2.5 top-2.5 rounded bg-[#111827] px-2 py-0.5 font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#FACC15]">
                    {series.badgeText}
                  </span>

                  {episode.thumbHeadline && (
                    <div className="absolute inset-x-2.5 bottom-3 pr-12">
                      <p className="inline-block bg-[#FACC15] px-1.5 py-0.5 text-[11px] font-black uppercase tracking-tight text-[#111827]">
                        {episode.thumbHeadline}
                      </p>
                    </div>
                  )}

                  <span className="absolute bottom-2.5 right-2.5 rounded bg-black/90 px-1.5 py-0.5 font-mono text-[11px] font-bold text-white">
                    {episode.duration}
                  </span>

                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-[#DC2626] text-white shadow-md transition-transform duration-200 ease-out group-hover/thumb:scale-110">
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>
                  </div>

                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-1 bg-white/30"
                  >
                    <div
                      className="h-full bg-[#DC2626]"
                      style={{ width: `${episode.progressPercent ?? 50}%` }}
                    />
                  </div>
                </button>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-bold text-[#4B5563]">
                      <span className="inline-flex items-center gap-1">
                        <Film className="h-3 w-3 text-[#111827]" />
                        {series.episodesCount}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Eye className="h-3 w-3 text-[#DC2626]" />
                        {episode.views.toLocaleString("en-IN")}
                      </span>
                    </div>

                    <h3 className="mt-2 text-base font-black leading-snug text-[#111827]">
                      {series.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
                      {series.subtitle}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-gray-200 pt-3">
                    <button
                      type="button"
                      onClick={() => setActiveVideo(episode)}
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-extrabold uppercase text-[#DC2626] transition-transform duration-200 ease-out hover:underline active:scale-[0.98]"
                    >
                      <Play className="h-3 w-3 fill-current" />
                      <span>Play Ep</span>
                    </button>

                    <Link
                      href={`/videos?series=${encodeURIComponent(
                        series.title
                      )}`}
                      className="group/series inline-flex items-center gap-1 font-mono text-[11px] font-extrabold text-[#111827] transition-colors duration-200 hover:underline active:scale-[0.98]"
                    >
                      <span>Series</span>
                      <ArrowRight className="h-3 w-3 transition-transform duration-200 ease-out group-hover/series:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <VideoPlayerModal
        video={activeVideo}
        onClose={() => setActiveVideo(null)}
      />
    </>
  );
}
