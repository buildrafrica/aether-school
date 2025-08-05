import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { CommunitySection } from '@/components/community-section';

export default function CommunityPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <CommunitySection />
      </main>
      <Footer />
    </div>
  );
}
