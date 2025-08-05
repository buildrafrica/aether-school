import { Header } from '@/components/header';
import { HeroSection } from '@/components/hero-section';
import { ExplanationSection } from '@/components/explanation-section';
import { SchoolSection } from '@/components/school-section';
import { CommunitySection } from '@/components/community-section';
import { PlansSection } from '@/components/plans-section';
import { WaitlistSection } from '@/components/waitlist-section';
import { EcosystemSection } from '@/components/ecosystem-section';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ExplanationSection />
        <SchoolSection />
        <CommunitySection />
        <PlansSection />
        <WaitlistSection />
        <EcosystemSection />
      </main>
      <Footer />
    </div>
  );
}
