"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Navigation } from "lucide-react";
import { ROUTE_CORRIDORS } from "@/lib/mockData";
import { SectionHeaderReveal } from "@/components/home/ScrollMotion";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const STATUS_STYLE = {
  Smooth: "bg-[#15803D]/10 text-[#15803D] border-[#15803D]/30",
  "Peak Traffic": "bg-[#FACC15]/40 text-[#111827] border-[#111827]",
  "Ghat Fog": "bg-[#DC2626]/10 text-[#DC2626] border-[#DC2626]/30",
} as const;

export function CorridorStrip() {
  const sectionRef = useRef<HTMLElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const strip = stripRef.current;
    if (!section || !strip) return;

    const cards = Array.from(
      strip.querySelectorAll<HTMLElement>("[data-corridor-card]")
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
    <section
      ref={sectionRef}
      aria-label="Active Highway Corridors"
      className="space-y-6"
    >
      <SectionHeaderReveal
        eyebrow="04 / ACTIVE HIGHWAY CORRIDORS"
        eyebrowClassName="text-[#111827]"
        title="Active Highway Corridors"
        highlightWord="Highway Corridors"
        actionLabel="Full Route Guides & Tolls"
        actionHref="/routes"
      />

      {/* Horizontal scroll-snap on narrow mobile screens, 4-col grid on desktop */}
      <div
        ref={stripRef}
        className="flex w-full max-w-full snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:pb-0 lg:grid-cols-4"
      >
        {ROUTE_CORRIDORS.map((route) => (
          <Link
            key={route.id}
            href="/routes"
            data-corridor-card
            className="opacity-0 translate-y-6 group flex min-w-[250px] shrink-0 snap-start flex-col justify-between rounded-xl border border-gray-200 bg-white p-4 transition-all duration-200 ease-out hover:-translate-y-1 hover:border-gray-900 hover:shadow-[4px_4px_0px_#111827] active:scale-[0.98] sm:min-w-0 sm:shrink sm:hover:shadow-[5px_5px_0px_#111827]"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase text-[#4B5563]">
                  <Navigation className="h-3.5 w-3.5 text-[#111827]" />
                  {route.shortLabel}
                </span>
                <span
                  className={cn(
                    "rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-extrabold uppercase",
                    STATUS_STYLE[route.roadStatus]
                  )}
                >
                  {route.roadStatus}
                </span>
              </div>

              <h3 className="mt-3 flex items-center justify-between gap-2 text-lg font-black text-[#111827] group-hover:underline">
                <span>{route.name}</span>
                <ArrowRight className="h-4 w-4 shrink-0 opacity-0 transition-all duration-200 ease-out group-hover:translate-x-1 group-hover:opacity-100" />
              </h3>
              <p className="mt-1 text-xs font-medium text-[#4B5563]">
                {route.origin} → {route.destination}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-gray-200 pt-3 font-mono text-xs">
              <span className="font-bold text-[#111827]">{route.distance}</span>
              <span className="text-[#4B5563]">{route.driveTime}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
