import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import Link from 'next/link';

const basicFeatures = [
  'Intro courses (Revit, Rhino, Design Thinking)',
  'Community access',
  'Resource library',
  'Monthly design challenges',
];

const horizonFeatures = [
  'Live mentorship from practicing architects',
  'Studio critique and reviews',
  'A final portfolio-worthy project',
  'Certificate + ecosystem access',
];

export function PlansSection() {
  return (
    <section id="plans" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Choose Your Plan</h2>
          </div>
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none">
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-2xl">Basic Plan</CardTitle>
              <CardDescription>A curated path for early-stage learners or practicing designers exploring new skills.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-baseline space-x-2">
                <span className="text-4xl font-bold">Free</span>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {basicFeatures.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant="outline" asChild>
                <Link href="#waitlist">Join for Free</Link>
              </Button>
            </CardFooter>
          </Card>
          <Card className="border-primary shadow-lg">
            <CardHeader className="pb-4">
              <CardTitle className="text-2xl">Horizon Studio</CardTitle>
              <CardDescription>A 6-week immersive studio for ambitious designers ready to level up.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="flex items-baseline space-x-2">
                <span className="text-4xl font-bold">Cohort-Based</span>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {horizonFeatures.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" asChild>
                <Link href="#waitlist">Apply for Horizon</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  );
}
