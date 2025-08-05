import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Check } from 'lucide-react';
import Image from 'next/image';
import { TestimonialsSection } from '@/components/testimonials-section';

const horizonFeatures = [
  'Live mentorship from practicing architects',
  'Studio critique and reviews',
  'A final portfolio-worthy project',
  'Certificate + ecosystem access',
];


export default function HorizonStudioPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
                <div className="flex flex-col justify-center space-y-4">
                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Horizon Studio</h1>
                        <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            A 6-week immersive studio for ambitious designers ready to level up. Sharpen your skills, get mentorship, and ship a portfolio-worthy project.
                        </p>
                    </div>
                     <ul className="space-y-2 text-md text-muted-foreground">
                        {horizonFeatures.map((feature) => (
                          <li key={feature} className="flex items-center gap-2">
                            <Check className="w-4 h-4 text-primary" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    <div className="pt-4">
                        <Button asChild size="lg">
                            <Link href="/#waitlist">Apply for Horizon</Link>
                        </Button>
                    </div>
                </div>
                 <Image
                    src="https://placehold.co/600x400.png"
                    alt="Horizon Studio"
                    width={600}
                    height={400}
                    className="mx-auto overflow-hidden rounded-xl object-cover object-center sm:w-full"
                    data-ai-hint="architectural model modern"
                />
            </div>
          </div>
        </section>
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  );
}
