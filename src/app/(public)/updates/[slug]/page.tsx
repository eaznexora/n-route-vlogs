import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, MapPin, Navigation } from "lucide-react";
import { MOCK_UPDATES } from "@/lib/mockData";
import {
  UpdateDetailActions,
  UpdateVideoEmbed,
} from "@/components/updates/UpdateDetailActions";
import { cn } from "@/lib/utils";

const SEVERITY_BADGE = {
  critical: "bg-[#DC2626] text-white border-[#111827]",
  high: "bg-[#FACC15] text-[#111827] border-[#111827]",
  normal: "bg-[#15803D] text-white border-[#111827]",
} as const;

function formatFullDate(iso: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

async function UpdateDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const update = MOCK_UPDATES.find((item) => item.slug === slug);

  if (!update) {
    notFound();
  }

  const paragraphs = update.content.split(/\n\n+/);

  return (
    <article className="mx-auto max-w-4xl space-y-6">
      <Link
        href="/updates"
        className="inline-flex items-center gap-2 font-mono text-xs font-extrabold uppercase tracking-wider text-[#111827] hover:text-[#DC2626]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to All Updates</span>
      </Link>

      <div className="overflow-hidden rounded-xl border-2 border-[#111827] bg-white shadow-[6px_6px_0px_#111827]">
        <div className="relative aspect-video w-full overflow-hidden border-b border-gray-200 bg-gray-100 sm:aspect-[21/9]">
          <Image
            src={update.imageUrl || "/images/thumbnails/weh-gridlock.jpg"}
            alt={update.title}
            fill
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={cn(
                "rounded border px-3 py-1 font-mono text-[11px] font-extrabold uppercase tracking-wider",
                SEVERITY_BADGE[update.severity]
              )}
            >
              {update.severity}
            </span>
            <span className="rounded border border-gray-300 bg-[#FAF9F6] px-3 py-1 font-mono text-[11px] font-bold text-[#111827]">
              {update.category}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#4B5563]">
              <Clock className="h-3.5 w-3.5 text-[#111827]" />
              {formatFullDate(update.publishedAt)}
            </span>
          </div>

          <h1 className="text-2xl font-black leading-tight tracking-tight text-[#111827] sm:text-4xl">
            {update.title}
          </h1>

          <div className="flex flex-wrap gap-4 rounded-lg border border-gray-200 bg-[#FAF9F6] p-4 text-xs text-[#4B5563]">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#DC2626]" />
              <strong className="text-[#111827]">Area:</strong> {update.location}
            </span>
            <span className="inline-flex items-center gap-2">
              <Navigation className="h-4 w-4 text-[#15803D]" />
              <strong className="text-[#111827]">Corridor:</strong>{" "}
              {update.corridor}
            </span>
          </div>

          <UpdateDetailActions update={update} />

          <p className="border-l-4 border-[#FACC15] pl-4 text-base font-semibold leading-relaxed text-[#111827]">
            {update.summary}
          </p>

          <div className="space-y-4 text-sm leading-7 text-[#4B5563] sm:text-base">
            {paragraphs.map((block, index) => (
              <p key={index} className="whitespace-pre-line">
                {block}
              </p>
            ))}
          </div>

          {update.youtubeVideoId && (
            <UpdateVideoEmbed
              youtubeVideoId={update.youtubeVideoId}
              title={update.title}
              coverUrl={update.imageUrl}
            />
          )}
        </div>
      </div>
    </article>
  );
}

export default function UpdateDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl rounded-xl border border-gray-200 bg-white p-8 text-sm text-[#4B5563]">
          Loading dispatch...
        </div>
      }
    >
      <UpdateDetailContent params={params} />
    </Suspense>
  );
}
