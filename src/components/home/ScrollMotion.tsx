"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function RevealBlock({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !ref.current
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          delay,
          ease: "power2.out",
          immediateRender: false,
          clearProps: "transform",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 90%",
            once: true,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function SectionHeaderReveal({
  eyebrow,
  eyebrowClassName,
  title,
  highlightWord,
  actionLabel,
  actionHref,
}: {
  eyebrow: string;
  eyebrowClassName?: string;
  title: string;
  highlightWord?: string;
  actionLabel?: string;
  actionHref?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const highlightRef = useRef<HTMLSpanElement>(null);
  const actionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !rootRef.current
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      const targets = [eyebrowRef.current, titleRef.current].filter(Boolean);

      if (targets.length > 0) {
        gsap.fromTo(
          targets,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.1,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "transform",
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top 90%",
              once: true,
            },
          }
        );
      }

      if (highlightRef.current) {
        gsap.fromTo(
          highlightRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: "left center",
            duration: 0.75,
            delay: 0.15,
            ease: "power2.out",
            immediateRender: false,
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top 90%",
              once: true,
            },
          }
        );
      }

      if (actionRef.current) {
        gsap.fromTo(
          actionRef.current,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            delay: 0.15,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "transform",
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top 90%",
              once: true,
            },
          }
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const renderTitle = () => {
    if (!highlightWord || !title.includes(highlightWord)) {
      return title;
    }
    const parts = title.split(highlightWord);
    return (
      <>
        {parts[0]}
        <span className="relative inline-block">
          <span className="relative z-10">{highlightWord}</span>
          <span
            ref={highlightRef}
            aria-hidden="true"
            className="absolute bottom-0.5 left-0 right-0 -z-0 h-2.5 bg-[#FACC15]/90 sm:h-3"
          />
        </span>
        {parts.slice(1).join(highlightWord)}
      </>
    );
  };

  return (
    <div
      ref={rootRef}
      className="flex flex-col justify-between gap-3 border-b border-gray-300 pb-4 sm:flex-row sm:items-end"
    >
      <div>
        <div className="overflow-hidden">
          <p
            ref={eyebrowRef}
            className={cn(
              "font-mono text-[11px] font-extrabold uppercase tracking-widest sm:text-xs",
              eyebrowClassName ?? "text-[#111827]"
            )}
          >
            {eyebrow}
          </p>
        </div>

        <div className="mt-1 overflow-hidden">
          <h2
            ref={titleRef}
            className="text-2xl font-black tracking-tight text-[#111827] sm:text-3xl"
          >
            {renderTitle()}
          </h2>
        </div>
      </div>

      {actionLabel && actionHref && (
        <div ref={actionRef}>
          <Link
            href={actionHref}
            className="group relative inline-flex items-center gap-1.5 pb-1 text-sm font-extrabold text-[#111827] transition-colors duration-200 ease-out hover:text-[#DC2626] active:scale-[0.98]"
          >
            <span>{actionLabel}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1" />
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FACC15] transition-all duration-200 ease-out group-hover:bg-[#DC2626]"
            />
          </Link>
        </div>
      )}
    </div>
  );
}
