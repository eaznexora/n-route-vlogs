"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CarTaxiFront } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function RouteProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);
  const markerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !barRef.current ||
      !markerRef.current
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(barRef.current, { scaleX: 0, transformOrigin: "left center" });
      gsap.set(markerRef.current, { left: "3%" });

      ScrollTrigger.create({
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          gsap.set(barRef.current, { scaleX: p });
          gsap.set(markerRef.current, { left: `${3 + p * 94}%` });
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div aria-hidden="true" className="relative h-[3px] w-full overflow-x-clip bg-gray-200">
      <div ref={barRef} className="h-full w-full origin-left bg-[#FACC15]" />
      <div
        ref={markerRef}
        className="pointer-events-none absolute top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1 rounded-full border border-[#111827] bg-[#FACC15] px-1.5 py-0.5 shadow-sm"
      >
        <CarTaxiFront className="h-2.5 w-2.5 text-[#111827]" />
        <span className="hidden font-mono text-[8px] font-black uppercase leading-none text-[#111827] sm:inline">
          KM
        </span>
      </div>
    </div>
  );
}
