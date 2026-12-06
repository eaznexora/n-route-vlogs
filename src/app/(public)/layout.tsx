import { Suspense, type ReactNode } from "react";
import { LiveDispatchTicker } from "@/components/layout/LiveDispatchTicker";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { MobileQuickBar } from "@/components/layout/MobileQuickBar";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <SmoothScrollProvider>
      <div className="flex min-h-screen w-full max-w-full flex-col overflow-x-clip bg-[#FAF9F6] text-[#111827]">
        <LiveDispatchTicker />
        <Suspense
          fallback={<div className="h-16 border-b border-gray-200 bg-white" />}
        >
          <Navbar />
        </Suspense>
        <main className="mx-auto w-full min-w-0 max-w-7xl flex-1 px-4 pb-12 pt-5 sm:px-6 sm:pb-16 sm:pt-8">
          {children}
        </main>
        <div className="w-full min-w-0 pb-16 md:pb-0">
          <Footer />
        </div>
        <Suspense fallback={null}>
          <MobileQuickBar />
        </Suspense>
      </div>
    </SmoothScrollProvider>
  );
}
