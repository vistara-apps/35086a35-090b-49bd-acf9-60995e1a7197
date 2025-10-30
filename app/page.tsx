import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { ArticleGrid } from '@/components/ArticleGrid';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <ArticleGrid />
      </main>
      <Footer />
    </div>
  );
}
