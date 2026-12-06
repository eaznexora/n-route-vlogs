"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  CarTaxiFront,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";
import { BRAND_INFO } from "@/lib/mockData";
import { InstagramIcon, YouTubeIcon } from "@/components/ui/YouTubeIcon";
import { RevealBlock } from "@/components/home/ScrollMotion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function Footer() {
  const columnsRef = useRef<HTMLDivElement>(null);

  const whatsappChannelShare = `https://wa.me/?text=${encodeURIComponent(
    `Check out N-Route Vlogs (@N-Routevlogs) — Hardware & Software Engineer decoding Mumbai Cab Life & City Updates: ${BRAND_INFO.youtubeUrl}`
  )}`;

  useEffect(() => {
    const container = columnsRef.current;
    if (!container) return;

    const cols = Array.from(
      container.querySelectorAll<HTMLElement>("[data-footer-col]")
    );
    if (cols.length === 0) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      cols.forEach((el) => el.classList.remove("opacity-0", "translate-y-6"));
      return;
    }

    const ctx = gsap.context(() => {
      cols.forEach((el) => el.classList.remove("translate-y-6"));
      gsap.set(cols, { y: 24 });

      gsap.to(cols, {
        opacity: 1,
        y: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: container,
          start: "top 88%",
          once: true,
        },
      });
    }, columnsRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer className="mt-auto border-t-2 border-[#111827] bg-white text-[#111827]">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-6 sm:pt-12">
        {/* Top Banner CTA inside Footer */}
        <RevealBlock>
          <div className="rounded-2xl border-2 border-[#111827] bg-[#FACC15] p-5 shadow-[4px_4px_0px_#111827] sm:p-8 sm:shadow-[6px_6px_0px_#111827]">
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center lg:gap-6">
              <div className="max-w-2xl">
                <p className="font-mono text-[11px] font-extrabold uppercase tracking-widest text-[#111827] sm:text-xs">
                  COMMUNITY &amp; COLLABORATION DESK
                </p>
                <h2 className="mt-1.5 text-xl font-black tracking-tight text-[#111827] sm:text-3xl">
                  Got a Mumbai Traffic Tip, Passenger Story, or Brand Collab?
                </h2>
                <p className="mt-2 text-sm font-medium text-[#111827]/85">
                  Help fellow drivers and commuters stay ahead of bottlenecks,
                  or reach out for automotive, dashcam, and mobility
                  partnerships.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:shrink-0">
                <Link
                  href="/about"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-lg border-2 border-[#111827] bg-[#111827] px-5 text-xs font-extrabold uppercase tracking-wide text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#FFFFFF] active:scale-[0.98]"
                >
                  <Send className="h-4 w-4 text-[#FACC15] transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
                  <span>Send a City Tip-Off</span>
                </Link>
                <a
                  href={BRAND_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-lg border-2 border-[#111827] bg-[#DC2626] px-5 text-xs font-extrabold uppercase tracking-wide text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#111827] active:scale-[0.98]"
                >
                  <YouTubeIcon className="h-4 w-4 transition-transform duration-200 ease-out group-hover:scale-110" />
                  <span>Subscribe on YouTube</span>
                </a>
              </div>
            </div>
          </div>
        </RevealBlock>

        {/* Structured 4-Column Navigation */}
        <div
          ref={columnsRef}
          className="mt-10 grid gap-8 sm:mt-12 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4"
        >
          {/* Column 1: Brand Bio + Socials */}
          <div data-footer-col className="opacity-0 translate-y-6 min-w-0">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-[#111827] bg-[#FACC15] text-[#111827]">
                <CarTaxiFront className="h-5 w-5" />
              </span>
              <span className="text-base font-black tracking-tight text-[#111827]">
                N-ROUTE VLOGS
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
              A Hardware &amp; Software Engineer behind the wheel in Mumbai—
              documenting transparent Ola/Uber earnings, toll math, and real
              highway stories.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <a
                href={BRAND_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="N-Route Vlogs on YouTube"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#111827] bg-[#FAF9F6] px-3 py-1.5 text-xs font-bold text-[#111827] transition-all duration-200 ease-out hover:bg-[#DC2626] hover:text-white active:scale-[0.98]"
              >
                <YouTubeIcon className="h-3.5 w-3.5" />
                <span>YouTube</span>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="N-Route Vlogs on Instagram"
                className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-[#FAF9F6] px-3 py-1.5 text-xs font-bold text-[#111827] transition-all duration-200 ease-out hover:border-[#111827] active:scale-[0.98]"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
                <span>Instagram</span>
              </a>
              <a
                href={whatsappChannelShare}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share N-Route Vlogs on WhatsApp"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#15803D]/40 bg-[#15803D]/10 px-3 py-1.5 text-xs font-bold text-[#15803D] transition-all duration-200 ease-out hover:bg-[#15803D] hover:text-white active:scale-[0.98]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Column 2: Explore Pages */}
          <div data-footer-col className="opacity-0 translate-y-6 min-w-0">
            <h3 className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#111827]">
              Explore Pages
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold text-[#4B5563]">
              <li>
                <Link
                  href="/"
                  className="inline-block transition-colors duration-200 hover:text-[#111827] hover:underline"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/updates"
                  className="inline-block transition-colors duration-200 hover:text-[#111827] hover:underline"
                >
                  Real-World Updates
                </Link>
              </li>
              <li>
                <Link
                  href="/videos"
                  className="inline-block transition-colors duration-200 hover:text-[#111827] hover:underline"
                >
                  Vlog Archive
                </Link>
              </li>
              <li>
                <Link
                  href="/routes"
                  className="inline-block transition-colors duration-200 hover:text-[#111827] hover:underline"
                >
                  Intercity Routes
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="inline-block transition-colors duration-200 hover:text-[#111827] hover:underline"
                >
                  About &amp; Tip-Off
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Active Corridors */}
          <div data-footer-col className="opacity-0 translate-y-6 min-w-0">
            <h3 className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#111827]">
              Active Corridors
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold text-[#4B5563]">
              <li>
                <Link
                  href="/routes"
                  className="inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-[#111827] hover:underline"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#DC2626]" />
                  <span>Mumbai Suburbs &amp; CSMIA</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/routes"
                  className="inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-[#111827] hover:underline"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#15803D]" />
                  <span>Mumbai → Pune Expressway</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/routes"
                  className="inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-[#111827] hover:underline"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#D97706]" />
                  <span>Mumbai → Nashik (Kasara)</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/routes"
                  className="inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-[#111827] hover:underline"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#15803D]" />
                  <span>Mumbai → Goa (NH-66)</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Creator Contact / Collaborations */}
          <div data-footer-col className="opacity-0 translate-y-6 min-w-0">
            <h3 className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#111827]">
              Creator &amp; Collabs
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#4B5563]">
              Available for dashcam, EV/CNG mobility, auto-care, and Mumbai
              creator brand collaborations.
            </p>
            <div className="mt-4 space-y-2">
              <Link
                href="/about"
                className="group inline-flex items-center gap-1.5 font-mono text-xs font-extrabold uppercase text-[#111827] underline decoration-[#FACC15] decoration-2 underline-offset-4 transition-colors duration-200 hover:text-[#DC2626]"
              >
                <span>Open Collab / Tip-Off Form</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-1" />
              </Link>
              <p className="font-mono text-xs text-[#4B5563]">
                Handle:{" "}
                <strong className="text-[#111827]">{BRAND_INFO.handle}</strong>
              </p>
            </div>
          </div>
        </div>

        {/* Oversized Editorial Brand Signature */}
        <RevealBlock delay={0.08}>
          <div className="mt-10 border-t border-gray-200 pt-8 sm:mt-12">
            <p className="font-mono text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#4B5563] sm:text-[11px] sm:tracking-[0.18em]">
              HARDWARE &amp; SOFTWARE ENGINEER • MUMBAI CAB LIFE • REAL STORIES
            </p>
            <p
              aria-label="N-Route Vlogs"
              className="mt-2 select-none text-[clamp(1.9rem,9vw,7.5rem)] font-black leading-[0.9] tracking-tighter text-[#111827]"
            >
              N-ROUTE{" "}
              <span className="text-[#FACC15] [-webkit-text-stroke:2px_#111827]">
                VLOGS
              </span>
            </p>
            <div className="mt-6 flex flex-col items-start justify-between gap-2 border-t border-gray-200 pt-5 text-xs font-medium text-[#4B5563] sm:flex-row sm:items-center">
              <p>
                &copy; 2026 N-Route Vlogs ({BRAND_INFO.handle}). All rights
                reserved.
              </p>
              <p className="font-mono text-[11px] font-bold uppercase text-[#111827]">
                MUMBAI • PUNE • NASHIK • GOA
              </p>
            </div>
          </div>
        </RevealBlock>
      </div>
    </footer>
  );
}
