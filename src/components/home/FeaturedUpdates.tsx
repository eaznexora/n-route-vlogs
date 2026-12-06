"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Clock, MapPin, MessageCircle } from "lucide-react";
import { MOCK_UPDATES, type UpdateItem } from "@/lib/mockData";
import { SectionHeaderReveal } from "@/components/home/ScrollMotion";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const SEVERITY_BADGE = {
  critical: "bg-[#DC2626] text-white border-[#111827]",
  high: "bg-[#FACC15] text-[#111827] border-[#111827]",
  normal: "bg-[#15803D] text-white border-[#111827]",
} as const;

function formatTimestamp(iso: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

function getWhatsAppShareUrl(update: UpdateItem) {
  const baseUrl =
    typeof window !== "undefined"
      ? window.location.origin
      : process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return `https://wa.me/?text=${encodeURIComponent(
    `${update.title} (${update.location}) — ${baseUrl}/updates/${update.slug}`
  )}`;
}

export function FeaturedUpdates({ updates }: { updates?: UpdateItem[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const featured = (updates ?? MOCK_UPDATES)
    .filter((u) => u.isFeatured)
    .slice(0, 3);

  const lead = featured[0];
  const sideStories = featured.slice(1, 3);

  useEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;
    if (!section || !grid) return;

    const cards = Array.from(
      grid.querySelectorAll<HTMLElement>("[data-update-card]")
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

  if (!lead) return null;

  return (
    <section
      ref={sectionRef}
      aria-label="Latest Mumbai and Highway Updates"
      className="space-y-6"
    >
      <SectionHeaderReveal
        eyebrow="02 / LIVE ON THE GROUND"
        eyebrowClassName="text-[#DC2626]"
        title="Latest Real-World City & Highway Updates"
        highlightWord="City & Highway"
        actionLabel="View All Updates"
        actionHref="/updates"
      />

      <div ref={gridRef} className="grid min-w-0 gap-5 lg:grid-cols-12 lg:gap-6">
        <article
          data-update-card
          className="opacity-0 translate-y-6 group flex min-w-0 flex-col overflow-hidden rounded-xl border-2 border-[#111827] bg-white shadow-[3px_3px_0px_#111827] transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-[6px_6px_0px_#111827] sm:shadow-[4px_4px_0px_#111827] lg:col-span-7"
        >
          <Link
            href={`/updates/${lead.slug}`}
            className="relative block aspect-video w-full overflow-hidden border-b border-gray-200 bg-gray-100"
          >
            <Image
              src={lead.imageUrl || "/images/thumbnails/weh-gridlock.jpg"}
              alt={lead.title}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
            <span
              className={cn(
                "absolute left-3 top-3 rounded border px-2.5 py-0.5 font-mono text-[11px] font-extrabold uppercase tracking-wider",
                SEVERITY_BADGE[lead.severity]
              )}
            >
              {lead.severity}
            </span>
          </Link>

          <div className="flex min-w-0 flex-1 flex-col justify-between p-4 sm:p-6">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] font-semibold text-[#4B5563] sm:text-xs">
                <span className="inline-flex min-w-0 items-center gap-1 text-[#111827]">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#DC2626]" />
                  <span className="break-words">{lead.location}</span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {formatTimestamp(lead.publishedAt)}
                </span>
              </div>

              <h3 className="mt-3 break-words text-lg font-black leading-snug text-[#111827] group-hover:underline sm:text-2xl">
                <Link href={`/updates/${lead.slug}`}>{lead.title}</Link>
              </h3>

              <p className="mt-2.5 break-words text-sm leading-relaxed text-[#4B5563] sm:text-base">
                {lead.summary}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-gray-200 pt-4">
              <a
                href={getWhatsAppShareUrl(lead)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#15803D] bg-[#15803D]/10 px-3 py-1.5 text-xs font-bold text-[#15803D] transition-all duration-200 ease-out hover:bg-[#15803D] hover:text-white active:scale-[0.98]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Share on WhatsApp</span>
              </a>

              <Link
                href={`/updates/${lead.slug}`}
                className="group/read inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-[#111827] transition-colors duration-200 hover:text-[#DC2626] active:scale-[0.98]"
              >
                <span>Read Full Dispatch</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover/read:translate-x-1" />
              </Link>
            </div>
          </div>
        </article>

        <div className="flex min-w-0 flex-col gap-4 sm:gap-5 lg:col-span-5">
          {sideStories.map((story) => (
            <article
              key={story._id}
              data-update-card
              className="opacity-0 translate-y-6 group flex min-w-0 flex-1 flex-col justify-between rounded-xl border border-gray-200 bg-white p-4 transition-all duration-200 ease-out hover:-translate-y-1 hover:border-gray-900 hover:shadow-[4px_4px_0px_#111827] sm:p-5 sm:hover:shadow-[5px_5px_0px_#111827]"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={cn(
                      "rounded border px-2 py-0.5 font-mono text-[11px] font-extrabold uppercase tracking-wider",
                      SEVERITY_BADGE[story.severity]
                    )}
                  >
                    {story.severity}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-medium text-[#4B5563]">
                    <Clock className="h-3 w-3" />
                    {formatTimestamp(story.publishedAt)}
                  </span>
                </div>

                <h3 className="mt-3 break-words text-base font-extrabold leading-snug text-[#111827] group-hover:underline sm:text-lg">
                  <Link href={`/updates/${story.slug}`}>{story.title}</Link>
                </h3>

                <p className="mt-2 line-clamp-2 break-words text-sm leading-relaxed text-[#4B5563]">
                  {story.summary}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-gray-200 pt-3">
                <span className="inline-flex min-w-0 items-center gap-1 truncate font-mono text-[11px] font-semibold text-[#111827]">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#DC2626]" />
                  <span className="truncate">{story.location}</span>
                </span>

                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href={getWhatsAppShareUrl(story)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Share ${story.title} on WhatsApp`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 text-[#15803D] transition-all duration-200 ease-out hover:border-[#15803D] hover:bg-[#15803D] hover:text-white active:scale-[0.98]"
                  >
                    <MessageCircle className="h-4 w-4" />
                  </a>
                  <Link
                    href={`/updates/${story.slug}`}
                    className="group/link inline-flex items-center gap-1 font-mono text-xs font-extrabold text-[#111827] transition-colors duration-200 hover:text-[#DC2626] active:scale-[0.98]"
                  >
                    <span>Read</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
