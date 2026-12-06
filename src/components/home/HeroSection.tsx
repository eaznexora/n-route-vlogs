"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Cpu, Play } from "lucide-react";
import { BRAND_INFO, MOCK_VIDEOS, type VideoItem } from "@/lib/mockData";
import { VideoPlayerModal } from "@/components/videos/VideoPlayerModal";
import { YouTubeIcon } from "@/components/ui/YouTubeIcon";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function HeroSection({
  portraitSrc = "/images/hero-image.png",
  isCutout = true,
  featuredVideo,
}: {
  portraitSrc?: string;
  isCutout?: boolean;
  featuredVideo?: VideoItem;
}) {
  const video =
    featuredVideo ??
    MOCK_VIDEOS.find((v) => v.isFeatured) ??
    MOCK_VIDEOS[0];
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  const heroRef = useRef<HTMLElement>(null);
  const kickerRef = useRef<HTMLDivElement>(null);
  const highlightRef = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const credsRef = useRef<HTMLDivElement>(null);
  const cutoutRef = useRef<HTMLDivElement>(null);
  const topBadgeRef = useRef<HTMLDivElement>(null);
  const bottomBadgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !heroRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      const lines = heroRef.current?.querySelectorAll("[data-hero-line]");

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      if (kickerRef.current) {
        tl.from(kickerRef.current, { y: 16, opacity: 0, duration: 0.45 });
      }

      if (lines && lines.length > 0) {
        tl.from(
          lines,
          {
            yPercent: 100,
            opacity: 0,
            duration: 0.58,
            stagger: 0.09,
          },
          "-=0.22"
        );
      }

      if (highlightRef.current) {
        tl.fromTo(
          highlightRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: "left center",
            duration: 0.55,
            ease: "power2.out",
          },
          "-=0.28"
        );
      }

      if (subRef.current) {
        tl.from(subRef.current, { y: 16, opacity: 0, duration: 0.45 }, "-=0.35");
      }

      if (ctaRef.current) {
        tl.from(ctaRef.current, { y: 14, opacity: 0, duration: 0.4 }, "-=0.3");
      }

      if (credsRef.current) {
        tl.from(credsRef.current, { opacity: 0, duration: 0.4 }, "-=0.25");
      }

      if (cutoutRef.current) {
        tl.from(
          cutoutRef.current,
          { y: 45, opacity: 0, duration: 0.7, ease: "power3.out" },
          0.18
        );
      }

      const badges = [topBadgeRef.current, bottomBadgeRef.current].filter(
        Boolean
      );
      if (badges.length > 0) {
        tl.from(
          badges,
          {
            scale: 0.84,
            opacity: 0,
            duration: 0.45,
            stagger: 0.1,
            ease: "back.out(1.7)",
          },
          "-=0.3"
        );
      }

      // Scrubbed scroll parallax as user scrolls past the hero
      if (cutoutRef.current) {
        gsap.to(cutoutRef.current, {
          y: -18,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1.2,
          },
        });
      }

      if (badges.length > 0) {
        gsap.to(badges, {
          y: 14,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1.2,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section
        ref={heroRef}
        aria-label="N-Route Vlogs Creator Portfolio Hero"
        className="border-b-2 border-[#111827] pb-10 pt-2 sm:pb-16"
      >
        <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 Columns: Engineering-to-Street Story */}
          <div className="lg:col-span-7">
            <div
              ref={kickerRef}
              className="inline-flex flex-wrap items-center gap-2"
            >
              <span className="inline-flex items-center gap-1.5 rounded border border-[#111827] bg-[#FACC15] px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#111827] shadow-[2px_2px_0px_#111827] sm:px-3 sm:text-[11px]">
                <Cpu className="h-3.5 w-3.5 shrink-0" />
                HARDWARE &amp; SOFTWARE ENGINEER → MUMBAI CAB CREATOR
              </span>
            </div>

            {/* GSAP Masked Headline Lines */}
            <h1 className="mt-4 text-[2rem] font-black leading-[1.12] tracking-tight text-[#111827] sm:mt-5 sm:text-5xl sm:leading-[1.07]">
              <span className="block overflow-hidden">
                <span data-hero-line className="block">
                  An Engineer{" "}
                  <span className="relative inline-block">
                    <span className="relative z-10">Behind the Wheel:</span>
                    <span
                      ref={highlightRef}
                      aria-hidden="true"
                      className="absolute bottom-0.5 left-0 right-0 -z-0 h-2.5 bg-[#FACC15]/90 sm:bottom-1 sm:h-4"
                    />
                  </span>
                </span>
              </span>
              <span className="block overflow-hidden">
                <span data-hero-line className="block">
                  Real Mumbai Cab Life,
                </span>
              </span>
              <span className="block overflow-hidden">
                <span data-hero-line className="block">
                  Shift Math &amp; City Updates.
                </span>
              </span>
            </h1>

            <p
              ref={subRef}
              className="mt-4 max-w-2xl text-sm leading-relaxed text-[#4B5563] sm:mt-5 sm:text-lg"
            >
              From debugging code and hardware circuits to decoding
              Mumbai&apos;s streets — real daily Ola/Uber earnings, peak-hour
              bottlenecks, and outstation runs across Pune, Nashik &amp; Goa.
            </p>

            {/* Thumb-Friendly 48px-Tall Action Row */}
            <div
              ref={ctaRef}
              className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:items-center"
            >
              <button
                type="button"
                onClick={() => setActiveVideo(video)}
                className="group inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-lg border-2 border-[#111827] bg-[#111827] px-6 text-sm font-extrabold text-white shadow-[4px_4px_0px_#FACC15] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#FACC15] active:scale-[0.98] sm:w-auto"
              >
                <Play className="h-4 w-4 fill-[#FACC15] text-[#FACC15] transition-transform duration-200 ease-out group-hover:scale-110" />
                <span>Watch Latest Vlog</span>
              </button>

              <Link
                href="/updates"
                className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border-2 border-[#111827] bg-white px-6 text-sm font-extrabold text-[#111827] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#FACC15]/25 hover:shadow-[4px_4px_0px_#111827] active:scale-[0.98] sm:w-auto"
              >
                <span>Live City Updates</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Credentials Bar */}
            <div
              ref={credsRef}
              className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-gray-300 pt-4 font-mono text-[11px] font-bold text-[#111827] sm:mt-8 sm:gap-x-4 sm:pt-5 sm:text-xs"
            >
              <span>{BRAND_INFO.totalVideos} Real Drives</span>
              <span aria-hidden="true" className="text-[#DC2626]">
                •
              </span>
              <span>30-Day Shift Logs</span>
              <span aria-hidden="true" className="text-[#DC2626]">
                •
              </span>
              <span className="text-[#4B5563]">
                Engineer&apos;s Data &amp; Toll Breakdown
              </span>
            </div>
          </div>

          {/* Right 5 Columns: Transparent Cutout Pedestal Frame + GSAP Parallax Badges */}
          <div className="relative lg:col-span-5">
            {/* Top-Left Floating Credential Badge */}
            <div
              ref={topBadgeRef}
              className="relative z-20 mb-2.5 inline-flex items-center gap-2 rounded-lg border-2 border-[#111827] bg-white px-3 py-1.5 shadow-[3px_3px_0px_#111827] sm:absolute sm:-left-5 sm:top-6 sm:mb-0 sm:px-3.5 sm:py-2 sm:shadow-[4px_4px_0px_#111827]"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#15803D]" />
              <span className="font-mono text-[11px] font-extrabold text-[#111827] sm:text-xs">
                Ex-Hardware &amp; Software Engineer
              </span>
            </div>

            {/* Pedestal Frame (max-h-[340px] on mobile so face & headline both fit above fold) */}
            <div className="relative overflow-hidden rounded-2xl border-2 border-[#111827] bg-[#FACC15] pt-3 pb-0 shadow-[6px_6px_0px_#111827] sm:pt-5 sm:shadow-[8px_8px_0px_#111827]">
              {/* Diagonal Route-Map & Grid Backdrop */}
              <svg
                aria-hidden="true"
                viewBox="0 0 420 460"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
              >
                <path
                  d="M-20 120 L440 -20 M-20 240 L440 100 M-20 360 L440 220 M-20 480 L440 340"
                  stroke="#111827"
                  strokeWidth="1"
                />
                <path
                  d="M80 0 V460 M170 0 V460 M260 0 V460 M350 0 V460"
                  stroke="#111827"
                  strokeWidth="1"
                />
                <path
                  d="M20 420 Q155 275 235 225 T405 45"
                  fill="none"
                  stroke="#111827"
                  strokeWidth="3"
                  strokeDasharray="9 8"
                />
              </svg>

              {/* Flush-Bottom Waist-Up Cutout Container */}
              <div
                ref={cutoutRef}
                className="relative mx-auto aspect-[4/4.2] max-h-[340px] w-full sm:max-h-none"
              >
                <Image
                  src={portraitSrc}
                  alt="N-Route Vlogs Creator Portrait — Hardware & Software Engineer in Mumbai"
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className={
                    isCutout
                      ? "object-contain object-bottom drop-shadow-[0_14px_24px_rgba(17,24,39,0.22)]"
                      : "object-cover object-top drop-shadow-[0_14px_24px_rgba(17,24,39,0.22)]"
                  }
                />
              </div>
            </div>

            {/* Bottom-Right Floating Credential Badge */}
            <div
              ref={bottomBadgeRef}
              className="relative z-20 mt-2.5 flex justify-end sm:absolute sm:-bottom-4 sm:-right-4 sm:mt-0"
            >
              <a
                href={BRAND_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-lg border-2 border-[#111827] bg-[#DC2626] px-3 py-1.5 text-[11px] font-extrabold text-white shadow-[3px_3px_0px_#111827] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#111827] active:scale-[0.98] sm:px-3.5 sm:py-2 sm:text-xs sm:shadow-[4px_4px_0px_#111827]"
              >
                <YouTubeIcon className="h-4 w-4 transition-transform duration-200 ease-out group-hover:scale-110" />
                <span>
                  {BRAND_INFO.totalVideos} Episodes • {BRAND_INFO.handle}
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <VideoPlayerModal
        video={activeVideo}
        onClose={() => setActiveVideo(null)}
      />
    </>
  );
}
