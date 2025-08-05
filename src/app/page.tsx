import { Header } from '@/components/header';
import { HeroSection } from '@/components/hero-section';
import { WaitlistSection } from '@/components/waitlist-section';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <WaitlistSection />
      </main>
      <Footer />
    </div>
  );
}
