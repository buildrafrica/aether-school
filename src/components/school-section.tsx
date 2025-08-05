import { Check } from 'lucide-react';

const features = [
  'Revit, Rhino, and design software',
  'Visualization and storytelling',
  'Real-world design projects',
  'Industry tools and workflows'
];

export function SchoolSection() {
  return (
    <section id="school" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">A new model of architectural education</h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                The Aether School is an online, modular learning platform focused on practical tools, creative thinking, and professional growth. Choose your path. Study on your terms. Grow with others.
              </p>
            </div>
          </div>
          <div className="flex items-center">
            <div className="grid w-full gap-4">
              <h3 className="text-xl font-bold">Learn what matters:</h3>
              <ul className="grid gap-2">
                {features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
