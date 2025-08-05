import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

const testimonials = [
  {
    name: 'Amina Yusuf',
    role: 'Founder, TechSavvy Nigeria',
    avatar: 'https://placehold.co/100x100.png',
    testimonial: "Aether School's Horizon plan was a game-changer for my startup. The mentorship and connections were invaluable. We secured our pre-seed round thanks to an introduction made through the community.",
    aiHint: "woman smiling",
  },
  {
    name: 'Kwame Owusu',
    role: 'Software Engineer, Ghana',
    avatar: 'https://placehold.co/100x100.png',
    testimonial: "The community is incredible. I've learned more from my peers here than in any other course. It's a supportive environment where everyone wants to see you win.",
    aiHint: "man professional",
  },
  {
    name: 'Fatima Al-Jamil',
    role: 'Product Designer, Kenya',
    avatar: 'https://placehold.co/100x100.png',
    testimonial: 'Joining Aether was the best career decision I ever made. The curriculum is top-notch and the access to real-world projects helped me build a portfolio that landed me my dream job.',
    aiHint: "woman portrait",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32">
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
