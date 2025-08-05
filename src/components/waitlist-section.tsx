import { WaitlistForm } from './waitlist-form';

export function WaitlistSection() {
  return (
    <section id="waitlist" className="w-full py-12 border-t md:py-24 lg:py-32">
      <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
        <div className="space-y-3">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">
            Be the First to Know
          </h2>
          <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Join our waitlist to get exclusive updates on our launch, community events, and new course offerings.
          </p>
        </div>
        <div className="mx-auto w-full max-w-sm space-y-2">
          <WaitlistForm />
          <p className="text-xs text-muted-foreground">
            Get ready to build the future. We respect your privacy.
          </p>
        </div>
      </div>
    </section>
  );
}
