import fs from "node:fs";
import path from "node:path";
import { HeroSection } from "@/components/home/HeroSection";
import { VelocityMarquee } from "@/components/home/VelocityMarquee";
import { CreatorStorySection } from "@/components/home/CreatorStorySection";
import { FeaturedUpdates } from "@/components/home/FeaturedUpdates";
import { SeriesShowcase } from "@/components/home/SeriesShowcase";
import { CorridorStrip } from "@/components/home/CorridorStrip";

function resolveHeroPortrait(): { portraitSrc: string; isCutout: boolean } {
  const cwd = process.cwd();
  if (fs.existsSync(path.join(cwd, "public", "images", "hero-image.png"))) {
    return { portraitSrc: "/images/hero-image.png", isCutout: true };
  }
  if (fs.existsSync(path.join(cwd, "public", "hero-image.png"))) {
    return { portraitSrc: "/hero-image.png", isCutout: true };
  }
  return { portraitSrc: "/images/creator-placeholder.jpg", isCutout: false };
}

export default function HomePage() {
  const { portraitSrc, isCutout } = resolveHeroPortrait();

  return (
    <div className="w-full min-w-0 space-y-10 sm:space-y-14">
      <HeroSection portraitSrc={portraitSrc} isCutout={isCutout} />
      <VelocityMarquee />
      <CreatorStorySection />
      <FeaturedUpdates />
      <SeriesShowcase />
      <CorridorStrip />
    </div>
  );
}
