"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Copy, MessageCircle, Play } from "lucide-react";
import { BRAND_INFO, type UpdateItem } from "@/lib/mockData";
import { YouTubeIcon } from "@/components/ui/YouTubeIcon";

export function UpdateDetailActions({ update }: { update: UpdateItem }) {
  const [copied, setCopied] = useState(false);

  const baseUrl =
    typeof window !== "undefined"
      ? window.location.origin
      : process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const shareUrl = `${baseUrl}/updates/${update.slug}`;
  const shareText = `${update.title} (${update.location}) — N-Route Vlogs`;

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(
    `${shareText}\n${shareUrl}`
  )}`;
  const xUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    shareText
  )}&url=${encodeURIComponent(shareUrl)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-lg border border-[#15803D] bg-[#15803D] px-4 py-2 text-xs font-bold text-white transition-opacity hover:opacity-90"
      >
        <MessageCircle className="h-4 w-4" />
        <span>Share on WhatsApp</span>
      </a>

      <a
        href={xUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-lg border border-[#111827] bg-white px-4 py-2 text-xs font-bold text-[#111827] transition-colors hover:bg-[#FACC15]/25"
      >
        <span>Share on X</span>
      </a>

      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-[#FAF9F6] px-4 py-2 text-xs font-bold text-[#111827] transition-colors hover:border-[#111827]"
      >
        {copied ? (
          <>
            <Check className="h-4 w-4 text-[#15803D]" />
            <span>Link Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-4 w-4" />
            <span>Copy Link</span>
          </>
        )}
      </button>
    </div>
  );
}

export function UpdateVideoEmbed({
  youtubeVideoId,
  title,
  coverUrl,
}: {
  youtubeVideoId: string;
  title: string;
  coverUrl?: string;
}) {
  const isRealYouTubeId = /^[a-zA-Z0-9_-]{11}$/.test(youtubeVideoId);

  return (
    <div className="overflow-hidden rounded-xl border-2 border-[#111827] bg-white shadow-[4px_4px_0px_#111827]">
      <div className="flex items-center justify-between border-b border-gray-200 bg-[#FAF9F6] px-4 py-2.5">
        <span className="inline-flex items-center gap-2 font-mono text-xs font-extrabold uppercase text-[#111827]">
          <YouTubeIcon className="h-4 w-4 text-[#DC2626]" />
          <span>Linked Dashcam / Vlog Clip</span>
        </span>
        <a
          href={BRAND_INFO.youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[11px] font-bold text-[#DC2626] hover:underline"
        >
          {BRAND_INFO.handle}
        </a>
      </div>

      <div className="relative aspect-video w-full bg-gray-900">
        {isRealYouTubeId ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeVideoId}?rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
            {coverUrl && (
              <Image
                src={coverUrl}
                alt={title}
                fill
                sizes="(max-width: 1024px) 100vw, 800px"
                className="object-cover opacity-45"
              />
            )}
            <div className="relative z-10 flex max-w-md flex-col items-center">
              <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-[#DC2626] text-white shadow-lg">
                <Play className="ml-0.5 h-5 w-5 fill-current" />
              </span>
              <p className="rounded bg-[#FACC15] px-2.5 py-0.5 font-mono text-xs font-extrabold uppercase tracking-wider text-[#111827]">
                Video Companion Linked
              </p>
              <p className="mt-2 text-xs font-medium text-white drop-shadow">
                Watch full dashcam coverage and street walkthroughs on{" "}
                {BRAND_INFO.handle}.
              </p>
              <a
                href={BRAND_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-lg border-2 border-white bg-[#DC2626] px-4 py-2 text-xs font-extrabold uppercase text-white"
              >
                <YouTubeIcon className="h-4 w-4" />
                <span>Watch on YouTube</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
