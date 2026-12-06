"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Film, Home, Radio, ShieldAlert } from "lucide-react";
import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";
import { cn } from "@/lib/utils";

export function MobileQuickBar() {
  const pathname = usePathname();
  const { isScrollLocked } = useSmoothScroll();
  const [hidden, setHidden] = useState(false);
  const lastYRef = useRef(0);

  useEffect(() => {
    lastYRef.current = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastYRef.current;

      if (currentY < 80) {
        setHidden(false);
      } else if (delta > 16) {
        // Hide only on deliberate fast downward scroll
        setHidden(true);
      } else if (delta < -10) {
        setHidden(false);
      }

      lastYRef.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const shouldHide = hidden || isScrollLocked;

  const navItems = [
    { label: "Home", href: "/", icon: Home, isCta: false },
    { label: "Updates", href: "/updates", icon: Radio, isCta: false },
    { label: "Vlogs", href: "/videos", icon: Film, isCta: false },
    { label: "Tip-Off", href: "/about", icon: ShieldAlert, isCta: true },
  ];

  return (
    <nav
      aria-label="Mobile Quick Navigation"
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t-2 border-[#111827] bg-white/95 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-md transition-transform duration-200 ease-out md:hidden",
        shouldHide ? "translate-y-full" : "translate-y-0"
      )}
    >
      <ul className="mx-auto grid max-w-md grid-cols-4 gap-1.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl border text-[11px] font-extrabold transition-all active:scale-[0.96]",
                  item.isCta
                    ? "border-[#111827] bg-[#FACC15] text-[#111827] shadow-[2px_2px_0px_#111827]"
                    : active
                    ? "border-[#111827] bg-[#111827] text-white"
                    : "border-transparent bg-transparent text-[#4B5563] hover:text-[#111827]"
                )}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
