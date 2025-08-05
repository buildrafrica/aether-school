import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, MessageSquare, Calendar } from 'lucide-react';
import Link from 'next/link';

const benefits = [
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'Weekly co-learning sprints',
  },
  {
    icon: <MessageSquare className="h-8 w-8 text-primary" />,
    title: 'Show your work, get feedback',
  },
  {
    icon: <Calendar className="h-8 w-8 text-primary" />,
    title: 'Guest sessions & curated events',
  }
];

export function CommunitySection() {
  return (
    <section id="community" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-8 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">A community of builders, thinkers, and dreamers</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Aether Community is our digital studio — a space to connect, share work, join challenges, and grow with like minds.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {benefits.map((benefit) => (
              <Card key={benefit.title} className="flex flex-col items-center p-6 text-center">
                <CardHeader>
                  {benefit.icon}
                  <CardTitle className="mt-4 text-xl">{benefit.title}</CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
          <Button asChild size="lg">
            <Link href="#waitlist">Join the Community</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
