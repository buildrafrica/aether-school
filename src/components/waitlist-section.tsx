import Link from 'next/link';

export function WaitlistSection() {
  return (
    <section id="waitlist" className="w-full py-12 border-t md:py-24 lg:py-32">
      <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
        <div className="space-y-3">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">
            Join the Aether Community
          </h2>
          <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Sign up to access our free intro courses, community design sprints, and curated opportunities for emerging architects.
          </p>
        </div>
        <div className="mx-auto w-full max-w-sm space-y-2">
           <Link href="/signup" className="inline-flex items-center justify-center h-10 px-8 text-sm font-medium text-primary-foreground transition-colors rounded-md bg-primary hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50">
              Create Your Free Account
            </Link>
        </div>
      </div>
    </section>
  );
}
