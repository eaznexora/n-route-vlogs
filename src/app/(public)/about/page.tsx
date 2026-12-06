"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  CarTaxiFront,
  CheckCircle2,
  Handshake,
  MapPin,
  Radio,
  Send,
  ShieldAlert,
} from "lucide-react";
import { BRAND_INFO } from "@/lib/mockData";
import type { ViewerTipType } from "@/models/ViewerTip";
import { YouTubeIcon } from "@/components/ui/YouTubeIcon";
import { cn } from "@/lib/utils";

export default function AboutPage() {
  const [type, setType] = useState<ViewerTipType>("tip-off");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [location, setLocation] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessInfo(null);

    if (!name.trim() || !contact.trim() || !subject.trim() || !message.trim()) {
      setErrorMsg("Please fill in Name, Contact, Subject, and Message.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/tips", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          name: name.trim(),
          contact: contact.trim(),
          location: location.trim() || undefined,
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Unable to submit right now.");
      }

      setSuccessInfo(
        type === "tip-off"
          ? "Road tip-off logged! Thanks for keeping the Mumbai cab community informed."
          : "Sponsorship / collaboration inquiry received! We will reach out shortly."
      );
      setName("");
      setContact("");
      setLocation("");
      setSubject("");
      setMessage("");
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Something went wrong. Please retry."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Left: Story of N-Route Vlogs */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="space-y-6 lg:col-span-6"
      >
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded border border-[#111827] bg-[#FACC15] px-2.5 py-1 font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#111827]">
            <CarTaxiFront className="h-3.5 w-3.5" />
            <span>Behind The Wheel</span>
          </div>

          <h1 className="text-3xl font-black tracking-tight text-[#111827] sm:text-4xl">
            The Story of N-Route Vlogs
          </h1>
          <p className="font-mono text-xs font-bold tracking-wider text-[#4B5563]">
            {BRAND_INFO.tagline}
          </p>
        </div>

        <div className="space-y-4 rounded-xl border-2 border-[#111827] bg-white p-6 text-sm leading-7 text-[#4B5563] shadow-[4px_4px_0px_#111827]">
          <p>
            Started right from the driver&apos;s seat on Mumbai&apos;s roads,{" "}
            <strong className="text-[#111827]">{BRAND_INFO.name}</strong> (
            <span className="font-mono font-bold text-[#DC2626]">
              {BRAND_INFO.handle}
            </span>
            ) captures the unfiltered reality of driving Ola, Uber, and Rapido
            in India&apos;s financial capital.
          </p>
          <p>
            Beyond viral earnings claims, every vlog breaks down real shift
            economics — peak-hour gridlock traps on Western Express Highway,
            CNG pump waits, Atal Setu &amp; Expressway toll math, and
            late-night Airport T2 runs.
          </p>
          <p>
            Whether you are a fellow cab partner planning your shift hours, a
            daily Mumbai commuter, or planning an intercity trip to Pune,
            Nashik, or Goa, this publication brings road dispatches and dashcam
            stories together in one place.
          </p>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="rounded-lg border border-gray-200 bg-[#FAF9F6] p-4">
              <p className="font-mono text-2xl font-black text-[#111827]">
                {BRAND_INFO.totalVideos}
              </p>
              <p className="mt-1 text-xs font-medium text-[#4B5563]">
                Real shift &amp; highway episodes published
              </p>
            </div>
            <div className="rounded-lg border border-gray-200 bg-[#FAF9F6] p-4">
              <p className="font-mono text-2xl font-black text-[#15803D]">
                100%
              </p>
              <p className="mt-1 text-xs font-medium text-[#4B5563]">
                Transparent gross-to-net CNG &amp; commission logs
              </p>
            </div>
          </div>

          <a
            href={BRAND_INFO.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border-2 border-[#111827] bg-[#DC2626] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wide text-white shadow-[3px_3px_0px_#111827] transition-transform hover:-translate-y-0.5"
          >
            <YouTubeIcon className="h-4 w-4" />
            <span>Subscribe on YouTube</span>
          </a>
        </div>
      </motion.section>

      {/* Right: Viewer Tip-Off & Sponsorship Form */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, delay: 0.06 }}
        className="lg:col-span-6"
      >
        <div className="rounded-xl border-2 border-[#111827] bg-white p-6 shadow-[4px_4px_0px_#111827] sm:p-8">
          <div className="flex items-center gap-2 font-mono text-xs font-extrabold uppercase tracking-wider text-[#DC2626]">
            <Radio className="h-4 w-4" />
            <span>Dispatch &amp; Collab Desk</span>
          </div>
          <h2 className="mt-1.5 text-2xl font-black text-[#111827]">
            Send a Road Tip-Off or Sponsorship Inquiry
          </h2>
          <p className="mt-1 text-xs text-[#4B5563]">
            Spotted a major Mumbai jam, CNG queue, toll change, or want to
            partner with N-Route Vlogs? Drop it below.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-2 rounded-lg border border-gray-200 bg-[#FAF9F6] p-1">
            <button
              type="button"
              onClick={() => setType("tip-off")}
              className={cn(
                "flex items-center justify-center gap-2 rounded-md py-2.5 text-xs font-extrabold transition-all",
                type === "tip-off"
                  ? "border border-[#111827] bg-[#FACC15] text-[#111827]"
                  : "text-[#4B5563] hover:text-[#111827]"
              )}
            >
              <ShieldAlert className="h-4 w-4" />
              <span>Road Tip-Off</span>
            </button>
            <button
              type="button"
              onClick={() => setType("sponsorship")}
              className={cn(
                "flex items-center justify-center gap-2 rounded-md py-2.5 text-xs font-extrabold transition-all",
                type === "sponsorship"
                  ? "border border-[#111827] bg-[#FACC15] text-[#111827]"
                  : "text-[#4B5563] hover:text-[#111827]"
              )}
            >
              <Handshake className="h-4 w-4" />
              <span>Sponsorship</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="tip-name"
                  className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-[#111827]"
                >
                  Your Name *
                </label>
                <input
                  id="tip-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Sameer Khan"
                  className="h-11 w-full rounded-lg border border-gray-300 bg-[#FAF9F6] px-3.5 text-sm text-[#111827] placeholder:text-gray-400 focus:border-[#111827] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="tip-contact"
                  className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-[#111827]"
                >
                  Phone / Email / Handle *
                </label>
                <input
                  id="tip-contact"
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="WhatsApp, Email, or @handle"
                  className="h-11 w-full rounded-lg border border-gray-300 bg-[#FAF9F6] px-3.5 text-sm text-[#111827] placeholder:text-gray-400 focus:border-[#111827] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="tip-location"
                className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-[#111827]"
              >
                Area / Highway Corridor (Optional)
              </label>
              <div className="relative">
                <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#DC2626]" />
                <input
                  id="tip-location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Andheri WEH, Atal Setu, Kasara Ghat"
                  className="h-11 w-full rounded-lg border border-gray-300 bg-[#FAF9F6] pl-10 pr-3.5 text-sm text-[#111827] placeholder:text-gray-400 focus:border-[#111827] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="tip-subject"
                className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-[#111827]"
              >
                Subject *
              </label>
              <input
                id="tip-subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder={
                  type === "tip-off"
                    ? "e.g. Waterlogging near Sion Circle"
                    : "e.g. Dashcam / Auto-care brand collaboration"
                }
                className="h-11 w-full rounded-lg border border-gray-300 bg-[#FAF9F6] px-3.5 text-sm text-[#111827] placeholder:text-gray-400 focus:border-[#111827] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="tip-message"
                className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-[#111827]"
              >
                Details *
              </label>
              <textarea
                id="tip-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  type === "tip-off"
                    ? "Share road condition, timing, alternate route, or driver alert..."
                    : "Tell us about your brand, campaign timeline, and deliverables..."
                }
                className="w-full rounded-lg border border-gray-300 bg-[#FAF9F6] p-3.5 text-sm text-[#111827] placeholder:text-gray-400 focus:border-[#111827] focus:bg-white focus:outline-none"
              />
            </div>

            {errorMsg && (
              <p
                role="alert"
                className="rounded-lg border border-[#DC2626] bg-[#DC2626]/10 px-4 py-2.5 text-xs font-bold text-[#DC2626]"
              >
                {errorMsg}
              </p>
            )}

            {successInfo && (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-lg border border-[#15803D] bg-[#15803D]/10 px-4 py-3 text-xs font-bold text-[#15803D]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{successInfo}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border-2 border-[#111827] bg-[#FACC15] px-6 text-sm font-extrabold text-[#111827] shadow-[3px_3px_0px_#111827] transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              <span>
                {submitting
                  ? "Sending Dispatch..."
                  : type === "tip-off"
                  ? "Submit Road Tip-Off"
                  : "Send Sponsorship Inquiry"}
              </span>
            </button>
          </form>
        </div>
      </motion.section>
    </div>
  );
}
