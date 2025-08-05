import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import Link from 'next/link';

const basicFeatures = [
  'Access to core curriculum',
  'Community forum access',
  'Weekly live sessions',
  'Email support',
];

const horizonFeatures = [
  'All features from Basic',
  'One-on-one mentorship',
  'Exclusive project opportunities',
  'Direct access to industry partners',
  'Career placement assistance',
];

export function SchoolSection() {
  return (
    <section id="school" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Aether School</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Choose Your Path to Mastery</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Whether you're starting out or aiming for the horizon, we have a plan that fits your ambition.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none">
          <Card>
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-2xl">Basic</CardTitle>
              <CardDescription>Perfect for getting started and building a strong foundation.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-baseline justify-center space-x-2">
                <span className="text-4xl font-bold">$49</span>
                <span className="text-muted-foreground">/month</span>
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
                <Link href="#waitlist">Get Started with Basic</Link>
              </Button>
            </CardFooter>
          </Card>
          <Card className="border-primary shadow-lg">
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-2xl">Horizon</CardTitle>
              <CardDescription>For those committed to reaching the highest levels of their craft.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-baseline justify-center space-x-2">
                <span className="text-4xl font-bold">$199</span>
                <span className="text-muted-foreground">/month</span>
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
                <Link href="#waitlist">Reach for Horizon</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  );
}
