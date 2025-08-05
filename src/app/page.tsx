import { Header } from '@/components/header';
import { HeroSection } from '@/components/hero-section';
import { WaitlistSection } from '@/components/waitlist-section';
import { Footer } from '@/components/footer';
import { ExplanationSection } from '@/components/explanation-section';
import { SchoolSection } from '@/components/school-section';
import { PlansSection } from '@/components/plans-section';
import { CommunitySection } from '@/components/community-section';
import { TestimonialsSection } from '@/components/testimonials-section';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ExplanationSection />
        <SchoolSection />
        <PlansSection />
        <CommunitySection />
        <TestimonialsSection />
        <WaitlistSection />
      </main>
      <Footer />
    </div>
  );
}
