"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const MARQUEE_PHRASES = [
  "MUMBAI",
  "PUNE",
  "NASHIK",
  "GOA",
  "REAL DRIVES",
  "REAL EARNINGS",
  "30-DAY SHIFT LOGS",
];

export function VelocityMarquee() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !wrapperRef.current ||
      !trackRef.current
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      const track = trackRef.current;
      if (!track) return;

      let direction = 1;

      const loop = gsap.to(track, {
        xPercent: -50,
        repeat: -1,
        duration: 24,
        ease: "none",
      });

      const resetTimeScale = gsap.quickTo(loop, "timeScale", {
        duration: 0.45,
        ease: "power2.out",
      });

      const resetSkew = gsap.quickTo(track, "skewX", {
        duration: 0.35,
        ease: "power2.out",
      });

      ScrollTrigger.create({
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          if (Math.abs(velocity) < 15) return;

          direction = velocity >= 0 ? 1 : -1;
          const boost = Math.min(Math.abs(velocity) / 380, 3.2);
          loop.timeScale(direction * (1 + boost));
          resetTimeScale(direction);

          const skew = gsap.utils.clamp(-3.5, 3.5, velocity / 450);
          resetSkew(skew);
          gsap.delayedCall(0.18, () => resetSkew(0));
        },
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  const repeated = [...MARQUEE_PHRASES, ...MARQUEE_PHRASES];

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="w-full max-w-full overflow-hidden rounded-xl border-2 border-[#111827] bg-[#FACC15] py-3 sm:py-3.5"
    >
      <div
        ref={trackRef}
        className="flex w-max items-center will-change-transform"
      >
        {[0, 1].map((group) => (
          <div key={group} className="flex shrink-0 items-center">
            {repeated.map((phrase, idx) => (
              <span
                key={`${group}-${phrase}-${idx}`}
                className="inline-flex items-center font-mono text-xs font-black uppercase tracking-widest text-[#111827] sm:text-sm"
              >
                <span className="px-4">{phrase}</span>
                <span className="text-[#DC2626]">•</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

