"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Share2,
} from "lucide-react";
import type { UpdateItem } from "@/lib/mockData";
import { cn } from "@/lib/utils";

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

interface UpdateCardProps {
  update: UpdateItem;
  onShare?: (update: UpdateItem) => void;
}

export function UpdateCard({ update, onShare }: UpdateCardProps) {
  const siteUrl =
    typeof window !== "undefined"
      ? window.location.origin
      : process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(
    `${update.title} (${update.location}) — ${siteUrl}/updates/${update.slug}`
  )}`;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition-all hover:border-[#111827] hover:shadow-[4px_4px_0px_#111827]"
    >
      <Link
        href={`/updates/${update.slug}`}
        className="relative block aspect-video w-full overflow-hidden border-b border-gray-200 bg-gray-100"
      >
        <Image
          src={update.imageUrl || "/images/thumbnails/weh-gridlock.jpg"}
          alt={update.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span
          className={cn(
            "absolute left-3 top-3 rounded border px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider",
            SEVERITY_BADGE[update.severity]
          )}
        >
          {update.severity}
        </span>
        <span className="absolute bottom-2.5 left-3 rounded bg-[#111827]/90 px-2.5 py-0.5 font-mono text-[10px] font-bold text-white">
          {update.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-semibold text-[#4B5563]">
            <span className="inline-flex items-center gap-1 text-[#111827]">
              <Navigation className="h-3 w-3 text-[#DC2626]" />
              {update.corridor}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {formatTimestamp(update.publishedAt)}
            </span>
          </div>

          <h2 className="mt-2.5 line-clamp-2 text-lg font-extrabold leading-snug text-[#111827] group-hover:underline">
            <Link href={`/updates/${update.slug}`}>{update.title}</Link>
          </h2>

          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#4B5563]">
            {update.summary}
          </p>
        </div>

        <div className="mt-5 space-y-3 border-t border-gray-200 pt-3.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#111827]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#DC2626]" />
            <span className="truncate">{update.location}</span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#15803D] bg-[#15803D]/10 px-3 py-1.5 text-[11px] font-bold text-[#15803D] transition-colors hover:bg-[#15803D] hover:text-white"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>
              {onShare && (
                <button
                  type="button"
                  onClick={() => onShare(update)}
                  aria-label={`Share ${update.title}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-[11px] font-bold text-[#111827] transition-colors hover:border-[#111827] hover:bg-[#FACC15]/30"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  <span>Share</span>
                </button>
              )}
            </div>

            <Link
              href={`/updates/${update.slug}`}
              className="inline-flex items-center gap-1 font-mono text-xs font-extrabold text-[#111827] hover:text-[#DC2626]"
            >
              <span>Read</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
