import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Check } from 'lucide-react';
import Image from 'next/image';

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


import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

const testimonials = [
  {
    name: 'Amina Yusuf',
    role: 'Founder, TechSavvy Nigeria',
    avatar: 'https://placehold.co/100x100.png',
    testimonial: "Aether's Horizon Studio was a game-changer. The mentorship and connections were invaluable.",
    aiHint: "woman smiling",
  },
  {
    name: 'Kwame Owusu',
    role: 'Software Engineer, Ghana',
    avatar: 'https://placehold.co/100x100.png',
    testimonial: "The community is incredible. I've learned more from my peers here than in any other course.",
    aiHint: "man professional",
  },
  {
    name: 'Fatima Al-Jamil',
    role: 'Product Designer, Kenya',
    avatar: 'https://placehold.co/100x100.png',
    testimonial: 'Joining Aether was the best career decision I ever made. The access to real-world projects helped me build a portfolio that landed me my dream job.',
    aiHint: "woman portrait",
  },
];

function TestimonialsSection() {
  return (
    <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Trusted by the Continent's Best</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Hear what our members have to say about their journey with Aether.
            </p>
          </div>
        </div>
        <Carousel
          opts={{
            align: 'start',
          }}
          className="w-full max-w-4xl mx-auto mt-12"
        >
          <CarouselContent>
            {testimonials.map((item) => (
              <CarouselItem key={item.name} className="md:basis-1/2">
                <div className="p-1">
                  <Card>
                    <CardContent className="flex flex-col items-center gap-4 p-6 text-center">
                      <Avatar className="w-20 h-20">
                        <AvatarImage src={item.avatar} alt={item.name} data-ai-hint={item.aiHint} />
                        <AvatarFallback>{item.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                      </Avatar>
                      <blockquote className="text-muted-foreground font-accent italic">"{item.testimonial}"</blockquote>
                      <div className="font-semibold">{item.name}</div>
                      <div className="text-sm text-muted-foreground">{item.role}</div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
