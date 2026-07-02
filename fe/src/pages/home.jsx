import { HeroSection } from "@/features/home/hero-section";
import { AboutSection } from "@/features/home/about-section";
import { TrendingSection } from "@/features/home/trending-section";
import { ParentalGuideSection } from "@/features/home/parental-guide-section";
import { BlogSection } from "@/features/home/blog-section";

// ─────────────────────────────────────────────────
// HomePage — Halaman Landing Page Utama IGRS
//
// Sections (urutan sesuai Figma):
//
//   1. Hero Section
//   2. Tentang IGRS
//   3. Trending Minggu Ini
//   4. Panduan Orang Tua
//   5. Blog & Pengumuman
//   6. CTA Developer / Publisher
//
// ─────────────────────────────────────────────────

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      {/* Main content */}
      <main id="main-content" role="main">
        {/* 1. Hero */}
        <HeroSection />

        {/* 2. Tentang IGRS */}
        <AboutSection />

        {/* 3. Trending Minggu Ini */}
        <TrendingSection />

        {/* 4. Panduan Orang Tua */}
        <ParentalGuideSection />

        {/* 5. Blog & Pengumuman */}
        <BlogSection />
      </main>
    </div>
  );
}
