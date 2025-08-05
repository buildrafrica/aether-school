import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

const courses = [
  {
    title: 'Introduction to Revit',
    description: 'Learn the fundamentals of Autodesk Revit for architectural design.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'architectural software screenshot'
  },
  {
    title: 'Advanced Rhino Modeling',
    description: 'Master complex 3D modeling techniques with Rhino.',
    image: 'https://placehold.co/600x400.png',
    aiHint: '3d modeling abstract'
  },
  {
    title: 'Design Thinking for Architects',
    description: 'Apply design thinking principles to solve architectural challenges.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'whiteboard design thinking'
  },
  {
    title: 'Sustainable Design Practices',
    description: 'Explore eco-friendly materials and sustainable building methods.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'green building architecture'
  },
];

export default function CoursesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
                Our Courses
              </h1>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Explore our range of courses designed to equip you with the skills for the future of architecture.
              </p>
            </div>
            <div className="grid gap-6 mt-12 md:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => (
                <Card key={course.title}>
                  <CardHeader>
                    <Image 
                      src={course.image} 
                      alt={course.title}
                      width={600}
                      height={400}
                      className="object-cover w-full rounded-t-lg aspect-video"
                      data-ai-hint={course.aiHint}
                    />
                  </CardHeader>
                  <CardContent>
                    <CardTitle className="mb-2 text-xl">{course.title}</CardTitle>
                    <p className="text-muted-foreground">{course.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
