import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Network, Users, Lightbulb } from 'lucide-react';
import Link from 'next/link';

const benefits = [
  {
    icon: <Network className="h-8 w-8 text-primary" />,
    title: 'Connect & Collaborate',
    description: 'Join a vibrant network of innovators, founders, and creators from across Africa. Share ideas, find co-founders, and collaborate on groundbreaking projects.'
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'Expert Mentorship',
    description: 'Gain access to a pool of experienced mentors and industry leaders who are dedicated to helping you succeed. Get personalized guidance and support.'
  },
  {
    icon: <Lightbulb className="h-8 w-8 text-primary" />,
    title: 'Exclusive Opportunities',
    description: 'Be the first to know about exclusive events, workshops, funding opportunities, and job openings within the Aether and Buildr Africa ecosystem.'
  }
];

export function CommunitySection() {
  return (
    <section id="community" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-8 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">More Than a Network, It's a Movement</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              The Aether Community is where Africa's brightest minds come together to build the future.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {benefits.map((benefit) => (
              <Card key={benefit.title} className="flex flex-col items-center p-6 text-center">
                <CardHeader>
                  {benefit.icon}
                  <CardTitle className="mt-4">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <Button asChild size="lg">
            <Link href="#waitlist">Join the Aether Community</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
