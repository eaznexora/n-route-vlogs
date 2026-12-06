"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, MessageCircle, Share2, X } from "lucide-react";
import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  slug: string;
  location?: string;
}

export function ShareModal({
  isOpen,
  onClose,
  title,
  slug,
  location,
}: ShareModalProps) {
  const [copied, setCopied] = useState(false);
  const { lockScroll, unlockScroll } = useSmoothScroll();

  useEffect(() => {
    if (!isOpen) return;
    lockScroll("share-modal");
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      unlockScroll("share-modal");
    };
  }, [isOpen, onClose, lockScroll, unlockScroll]);

  const baseUrl =
    typeof window !== "undefined"
      ? window.location.origin
      : process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const shareUrl = `${baseUrl}/updates/${slug}`;
  const shareText = location
    ? `${title} (${location}) — via N-Route Vlogs`
    : `${title} — via N-Route Vlogs`;

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(
    `${shareText}\n${shareUrl}`
  )}`;
  const xShareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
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
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Share city dispatch"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-xl border-2 border-[#111827] bg-white p-5 shadow-[6px_6px_0px_#111827]"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#111827]">
                <Share2 className="h-4 w-4 text-[#DC2626]" />
                <span>Share Road Dispatch</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close share modal"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-300 bg-white text-[#111827] hover:border-[#111827]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 line-clamp-2 text-sm font-semibold text-[#4B5563]">
              {title}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#15803D] bg-[#15803D] px-4 py-2.5 text-xs font-bold text-white transition-opacity hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
              <a
                href={xShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#111827] bg-[#111827] px-4 py-2.5 text-xs font-bold text-white transition-opacity hover:opacity-90"
              >
                <span>Share on X</span>
              </a>
            </div>

            <div className="mt-4 flex items-center gap-2 rounded-lg border border-gray-300 bg-[#FAF9F6] p-1.5">
              <input
                type="text"
                readOnly
                value={shareUrl}
                aria-label="Dispatch link"
                className="min-w-0 flex-1 bg-transparent px-2 font-mono text-xs text-[#4B5563] outline-none"
              />
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#111827] bg-[#FACC15] px-3 py-1.5 text-xs font-extrabold text-[#111827]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
