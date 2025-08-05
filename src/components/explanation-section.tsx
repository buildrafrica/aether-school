import Image from 'next/image';

export function ExplanationSection() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
          <Image
            src="https://placehold.co/600x400.png"
            alt="Aether Mission"
            width={600}
            height={400}
            className="mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full lg:order-last"
            data-ai-hint="collaboration abstract design"
          />
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">What is Aether?</h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Aether is more than a school. It’s a growing ecosystem of architects and designers reimagining how we learn, collaborate, and build.
              </p>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Born in Africa, designed for the world — we blend cultural relevance, digital fluency, and creative leadership into a new kind of architectural learning experience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
