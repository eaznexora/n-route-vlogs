"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cpu, Gauge, Radio } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const STORY_STATEMENT =
  "I traded circuit boards and codebases for Mumbai's steering wheel—measuring every kilometre, CNG refill, surge multiplier, and highway toll like a live engineering log.";

const STORY_BEATS = [
  {
    number: "01",
    title: "The Engineering Mindset",
    description:
      "Approaching Mumbai cab driving not as guesswork, but with real tracking—fuel/CNG per km, app commission math, surge windows, and peak-hour routing.",
    icon: Cpu,
    tag: "SYSTEMS & SHIFT MATH",
  },
  {
    number: "02",
    title: "Unfiltered Ground Reality",
    description:
      "30-Day consecutive shift challenges, monsoon traffic jams, and late-night airport/highway runs documented live on camera.",
    icon: Gauge,
    tag: "30-DAY CHALLENGES",
  },
  {
    number: "03",
    title: "Real-World City Updates",
    description:
      "Giving daily commuters and fellow drivers live, verified street & highway alerts across Mumbai, Pune, Nashik, and Goa.",
    icon: Radio,
    tag: "VERIFIED DISPATCHES",
  },
] as const;

export function CreatorStorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLParagraphElement>(null);
  const beatsWrapRef = useRef<HTMLDivElement>(null);
  const routeLineRef = useRef<HTMLDivElement>(null);
  const highlightRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const beatCards = beatsWrapRef.current
      ? Array.from(
          beatsWrapRef.current.querySelectorAll<HTMLElement>("[data-story-beat]")
        )
      : [];

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      beatCards.forEach((el) => el.classList.remove("opacity-0", "translate-y-6"));
      return;
    }

    const ctx = gsap.context(() => {
      if (highlightRef.current) {
        gsap.set(highlightRef.current, {
          scaleX: 0,
          transformOrigin: "left center",
        });
        gsap.to(highlightRef.current, {
          scaleX: 1,
          duration: 0.75,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 86%",
            once: true,
          },
        });
      }

      // Word-by-word scroll illumination (#9CA3AF -> #111827, opacity 0.22 -> 1)
      if (statementRef.current) {
        const words = statementRef.current.querySelectorAll("[data-story-word]");
        if (words.length > 0) {
          gsap.set(words, { opacity: 0.22, color: "#9CA3AF" });
          gsap.to(words, {
            opacity: 1,
            color: "#111827",
            stagger: 0.06,
            ease: "none",
            scrollTrigger: {
              trigger: statementRef.current,
              start: "top 86%",
              end: "bottom 52%",
              scrub: true,
            },
          });
        }
      }

      // Vertical route line drawing smoothly along beats 01-03
      if (routeLineRef.current && beatsWrapRef.current) {
        gsap.set(routeLineRef.current, {
          scaleY: 0,
          transformOrigin: "top center",
        });
        gsap.to(routeLineRef.current, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: beatsWrapRef.current,
            start: "top 78%",
            end: "bottom 60%",
            scrub: true,
          },
        });
      }

      // Flash-free staggered reveal starting from JSX opacity-0 translate-y-6
      if (beatCards.length > 0) {
        beatCards.forEach((el) => el.classList.remove("translate-y-6"));
        gsap.set(beatCards, { y: 24 });

        gsap.to(beatCards, {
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
      }

      if (beatsWrapRef.current) {
        const dots =
          beatsWrapRef.current.querySelectorAll("[data-milestone-dot]");

        dots.forEach((dot, idx) => {
          const card = beatCards[idx];
          if (!card) return;
          ScrollTrigger.create({
            trigger: card,
            start: "top 62%",
            end: "bottom 35%",
            onEnter: () =>
              gsap.to(dot, {
                backgroundColor: "#FACC15",
                scale: 1.25,
                duration: 0.25,
              }),
            onLeaveBack: () =>
              gsap.to(dot, {
                backgroundColor: "#FFFFFF",
                scale: 1,
                duration: 0.25,
              }),
          });
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const words = STORY_STATEMENT.split(" ");

  return (
    <section
      ref={sectionRef}
      aria-label="Why an Engineer Took the Driver's Seat"
      className="min-w-0 rounded-2xl border-2 border-[#111827] bg-white p-4 shadow-[4px_4px_0px_#111827] sm:p-10 sm:shadow-[6px_6px_0px_#111827]"
    >
      <div className="border-b border-gray-200 pb-4 sm:pb-5">
        <span className="inline-block rounded border border-[#111827] bg-[#FACC15] px-2.5 py-0.5 font-mono text-[11px] font-extrabold uppercase tracking-widest text-[#111827]">
          01 / CREATOR STORY • WHY I DRIVE
        </span>

        <h2 className="mt-3 text-2xl font-black tracking-tight text-[#111827] sm:text-4xl">
          Why an Engineer Took the{" "}
          <span className="relative inline-block">
            <span className="relative z-10">Driver&apos;s Seat</span>
            <span
              ref={highlightRef}
              aria-hidden="true"
              className="absolute bottom-0.5 left-0 right-0 -z-0 h-2.5 bg-[#FACC15]/90 sm:h-3.5"
            />
          </span>
        </h2>
      </div>

      {/* Scrubbed Word-by-Word Manifesto */}
      <p
        ref={statementRef}
        className="mt-6 max-w-4xl text-lg font-extrabold leading-snug tracking-tight text-[#111827] sm:mt-7 sm:text-3xl sm:leading-snug"
      >
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            data-story-word
            className="mr-[0.28em] inline-block"
          >
            {word}
          </span>
        ))}
      </p>

      {/* Vertical Route Track + 3 Beats with Milestone Dots */}
      <div ref={beatsWrapRef} className="relative mt-8 pl-6 sm:mt-10 sm:pl-10">
        <div
          aria-hidden="true"
          className="absolute bottom-3 left-2 top-3 w-0.5 bg-gray-200 sm:left-3.5"
        />
        <div
          ref={routeLineRef}
          aria-hidden="true"
          className="absolute bottom-3 left-2 top-3 w-0.5 origin-top bg-[#111827] sm:left-3.5"
        />

        <div className="grid gap-4 lg:grid-cols-3 lg:gap-5">
          {STORY_BEATS.map((beat) => {
            const Icon = beat.icon;
            return (
              <article
                key={beat.number}
                data-story-beat
                className="opacity-0 translate-y-6 group relative flex h-full min-w-0 flex-col justify-between rounded-xl border border-gray-200 bg-[#FAF9F6] p-4 transition-all duration-200 ease-out hover:-translate-y-1 hover:border-gray-900 hover:bg-white hover:shadow-[5px_5px_0px_#111827] sm:p-5"
              >
                <span
                  data-milestone-dot
                  aria-hidden="true"
                  className="absolute -left-[22px] top-6 h-3 w-3 rounded-full border-2 border-[#111827] bg-white sm:-left-[34px] lg:hidden"
                />

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-black text-[#DC2626] sm:text-xs">
                      {beat.number} / {beat.tag}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#111827] bg-[#FACC15] text-[#111827] transition-transform duration-200 ease-out group-hover:scale-105">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-extrabold text-[#111827] sm:text-lg">
                    {beat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    {beat.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
