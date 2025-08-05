import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function DashboardPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col space-y-4">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">
                Dashboard
              </h1>
              <p className="text-muted-foreground md:text-xl">
                Welcome back! Here's an overview of your progress and community activity.
              </p>
            </div>
            <div className="grid gap-6 mt-8 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                    <CardHeader>
                        <CardTitle>My Courses</CardTitle>
                        <CardDescription>Continue your learning journey.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p>You are not enrolled in any courses yet.</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Community Updates</CardTitle>
                        <CardDescription>Latest discussions and events.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p>No new updates.</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Account Details</CardTitle>
                         <CardDescription>Manage your profile and settings.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p>Your profile is up to date.</p>
                    </CardContent>
                </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
