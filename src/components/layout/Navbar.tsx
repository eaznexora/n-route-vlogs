"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ArrowRight, CarTaxiFront, Menu, X } from "lucide-react";
import { BRAND_INFO } from "@/lib/mockData";
import { YouTubeIcon } from "@/components/ui/YouTubeIcon";
import { RouteProgressBar } from "@/components/layout/RouteProgressBar";
import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Real-World Updates", href: "/updates" },
  { label: "Vlogs", href: "/videos" },
  { label: "Intercity Routes", href: "/routes" },
  { label: "About & Tip-Off", href: "/about" },
];

export function Navbar() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  const toggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const { lockScroll, unlockScroll } = useSmoothScroll();

  const activeHref =
    NAV_ITEMS.find((item) =>
      item.href === "/"
        ? pathname === "/"
        : pathname === item.href || pathname.startsWith(`${item.href}/`)
    )?.href ?? "/";

  useEffect(() => {
    if (!open) return;

    lockScroll("mobile-drawer");
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      if (drawerRef.current) {
        gsap.fromTo(
          drawerRef.current,
          { x: "100%" },
          { x: "0%", duration: 0.28, ease: "power3.out" }
        );
        gsap.fromTo(
          drawerRef.current.querySelectorAll("[data-drawer-item]"),
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.35,
            stagger: 0.06,
            delay: 0.08,
            ease: "power3.out",
          }
        );
      }
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenPath(null);
        toggleRef.current?.focus();
      }
    };
    const wide = window.matchMedia("(min-width: 1024px)");
    const onResize = (e: MediaQueryListEvent) =>
      e.matches && setOpenPath(null);

    document.addEventListener("keydown", onKeyDown);
    wide.addEventListener("change", onResize);
    return () => {
      ctx.revert();
      unlockScroll("mobile-drawer");
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
      wide.removeEventListener("change", onResize);
    };
  }, [open, lockScroll, unlockScroll]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-gray-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          {/* Left Wordmark */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111827]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-[#111827] bg-[#FACC15] text-[#111827] shadow-[2px_2px_0px_#111827]">
              <CarTaxiFront className="h-5 w-5" strokeWidth={2.2} />
            </span>
            <div className="flex flex-col leading-none">
              <span className="text-base font-black tracking-tight text-[#111827]">
                N-ROUTE VLOGS
              </span>
              <span className="mt-0.5 inline-flex items-center gap-1 rounded bg-[#FACC15] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#111827]">
                {BRAND_INFO.handle} • Mumbai
              </span>
            </div>
          </Link>

          {/* Center Desktop Navigation */}
          <nav aria-label="Main Navigation" className="hidden lg:block">
            <ul className="flex items-center gap-6">
              {NAV_ITEMS.map((item) => {
                const isActive = item.href === activeHref;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "group relative py-5 text-sm font-semibold transition-colors",
                        isActive
                          ? "text-[#111827]"
                          : "text-[#4B5563] hover:text-[#111827]"
                      )}
                    >
                      <span className="relative">
                        {item.label}
                        <span
                          aria-hidden="true"
                          className={cn(
                            "absolute -bottom-1.5 left-0 right-0 h-0.5 origin-left transition-transform duration-200",
                            isActive
                              ? "scale-x-100 bg-[#111827]"
                              : "scale-x-0 bg-[#FACC15] group-hover:scale-x-100"
                          )}
                        />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right YouTube CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2.5">
            <a
              href={BRAND_INFO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-lg border-2 border-[#111827] bg-[#DC2626] px-4 py-2 text-xs font-extrabold uppercase tracking-wide text-white shadow-[2px_2px_0px_#111827] transition-all duration-200 ease-out hover:-translate-y-0.5 active:scale-[0.98] sm:inline-flex"
            >
              <YouTubeIcon className="h-4 w-4" />
              <span>Subscribe • {BRAND_INFO.subscribers}</span>
            </a>

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpenPath(open ? null : pathname)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-gray-300 bg-white text-[#111827] transition-colors hover:border-[#111827] active:scale-[0.96] lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Highway Scroll Progress Bar pinned under sticky Navbar */}
        <RouteProgressBar />
      </header>

      {/* Full-Height Daylight Slide-Over Mobile Drawer with GSAP staggered links */}
      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/45 lg:hidden"
          onClick={() => setOpenPath(null)}
        >
          <aside
            ref={drawerRef}
            onClick={(e) => e.stopPropagation()}
            aria-label="Mobile Navigation"
            className="ml-auto flex h-full w-full max-w-sm flex-col justify-between border-l-2 border-[#111827] bg-[#FAF9F6] p-5"
          >
            <div>
              <div className="flex items-center justify-between border-b border-gray-200 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-[#111827] bg-[#FACC15] text-[#111827]">
                    <CarTaxiFront className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-black text-[#111827]">
                    N-ROUTE VLOGS
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setOpenPath(null)}
                  aria-label="Close mobile menu"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-300 bg-white text-[#111827]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <ul className="mt-6 space-y-2.5">
                {NAV_ITEMS.map((item) => {
                  const isActive = item.href === activeHref;
                  return (
                    <li key={item.href} data-drawer-item>
                      <Link
                        href={item.href}
                        onClick={() => setOpenPath(null)}
                        className={cn(
                          "flex min-h-[52px] items-center justify-between rounded-xl border px-4 py-3 text-base font-extrabold transition-all active:scale-[0.98]",
                          isActive
                            ? "border-[#111827] bg-[#FACC15] text-[#111827] shadow-[3px_3px_0px_#111827]"
                            : "border-gray-200 bg-white text-[#111827] hover:border-[#111827]"
                        )}
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div
              data-drawer-item
              className="space-y-3 border-t border-gray-200 pt-5"
            >
              <a
                href={BRAND_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpenPath(null)}
                className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl border-2 border-[#111827] bg-[#DC2626] px-5 text-sm font-extrabold uppercase tracking-wide text-white shadow-[3px_3px_0px_#111827] active:scale-[0.98]"
              >
                <YouTubeIcon className="h-4 w-4" />
                <span>Subscribe • {BRAND_INFO.subscribers}</span>
              </a>
              <p className="text-center font-mono text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                {BRAND_INFO.tagline}
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
