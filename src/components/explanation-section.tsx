import Image from 'next/image';

export function ExplanationSection() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
          <Image
            src="https://placehold.co/600x400.png"
            alt="Aether Mission"
            width={600}
            height={400}
            className="mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full lg:order-last"
            data-ai-hint="innovation abstract"
          />
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Our Mission</div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">From Vision to Venture with Buildr Africa</h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                At Aether, our mission is to empower the next generation of African builders and entrepreneurs. In partnership with Buildr Africa, we provide the resources, mentorship, and community needed to turn bold ideas into impactful, scalable businesses that will shape the continent's future.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
