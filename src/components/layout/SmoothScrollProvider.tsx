"use client";

import {
  Suspense,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface SmoothScrollContextValue {
  isScrollLocked: boolean;
  lockScroll: (id: string) => void;
  unlockScroll: (id: string) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  isScrollLocked: false,
  lockScroll: () => {},
  unlockScroll: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

function ScrollTriggerRouteSync() {
  const pathname = usePathname();

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return null;
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const locksRef = useRef<Set<string>>(new Set());
  const [isScrollLocked, setIsScrollLocked] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    if (locksRef.current.size > 0) {
      lenis.stop();
    }

    const refreshRaf = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    return () => {
      cancelAnimationFrame(refreshRaf);
      window.clearTimeout(refreshTimer);
      gsap.ticker.remove(tick);
      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const lockScroll = useCallback((id: string) => {
    locksRef.current.add(id);
    setIsScrollLocked(true);
    lenisRef.current?.stop();
  }, []);

  const unlockScroll = useCallback((id: string) => {
    locksRef.current.delete(id);
    const stillLocked = locksRef.current.size > 0;
    setIsScrollLocked(stillLocked);
    if (!stillLocked) {
      lenisRef.current?.start();
    }
  }, []);

  const value = useMemo(
    () => ({ isScrollLocked, lockScroll, unlockScroll }),
    [isScrollLocked, lockScroll, unlockScroll]
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      <Suspense fallback={null}>
        <ScrollTriggerRouteSync />
      </Suspense>
      {children}
    </SmoothScrollContext.Provider>
  );
}
