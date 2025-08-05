import Link from 'next/link';
import { Button } from './ui/button';

export function EcosystemSection() {
  return (
    <section id="ecosystem" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center">
          <div className="space-y-3">
             <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Ecosystem</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
              Part of the Buildr Africa Network
            </h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
              Aether is part of the broader Buildr Africa network — a constellation of platforms driving skills, knowledge, and creativity from Africa to the world. While Aether focuses on architecture and design, the ecosystem includes tools for web3, tech, and more.
            </p>
          </div>
          <Button asChild>
            <Link href="#">Learn more about Buildr Africa</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
