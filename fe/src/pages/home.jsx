import { TRENDING_GAME_IDS } from '@/data/home-data';
import { useGames } from '@/hooks/useGames';
import { useBlogPosts } from '@/hooks/useBlogPosts';
import { ScrollProgressBar } from '@/components/shared/scroll-progress-bar';
import { HeroSection } from "@/components/home/hero-section";
import { AboutSection } from "@/components/home/about-section";
import { TrendingSection } from "@/components/home/trending-section";
import { ParentalGuideSection } from "@/components/home/parental-guide-section";
import { BlogSection } from "@/components/home/blog-section";

export default function Home() {
  const { data: gamesData } = useGames({});
  const { data: blogData } = useBlogPosts();

  const allGames = gamesData?.data ?? [];
  const posts = blogData?.data ?? [];

  const trendingGames = TRENDING_GAME_IDS
    .map((id) => allGames.find((g) => g.id === id))
    .filter(Boolean)
    .slice(0, 5);

  const featuredGame = trendingGames[0] ?? null;
  const listGames = trendingGames.slice(1);

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <ScrollProgressBar />
      <main id="main-content" role="main">
        <HeroSection />
        <AboutSection />
        <TrendingSection featuredGame={featuredGame} listGames={listGames} />
        <ParentalGuideSection />
        <BlogSection posts={posts} />
      </main>
    </div>
  );
}
