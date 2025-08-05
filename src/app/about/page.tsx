import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { ExplanationSection } from '@/components/explanation-section';
import { EcosystemSection } from '@/components/ecosystem-section';

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <ExplanationSection />
        <EcosystemSection />
      </main>
      <Footer />
    </div>
  );
}
