"use client";

import { useState, useEffect } from 'react';
import { getAuth, onAuthStateChanged, User } from 'firebase/auth';
import { app } from '@/lib/firebase';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, BookOpen, Users, User as UserIcon, Loader2, MessageCircle, Bell, Download, Award } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

const enrolledCourses = [
  {
    title: 'Introduction to Revit',
    progress: 75,
    href: '/courses/introduction-to-revit'
  },
  {
    title: 'Advanced Rhino Modeling',
    progress: 30,
    href: '/courses/advanced-rhino-modeling'
  },
];

const quickLinks = [
    {
        title: 'Explore Courses',
        icon: <BookOpen className="w-4 h-4 text-muted-foreground" />,
        description: 'Browse our full course catalog.',
        href: '/courses',
        cta: 'View Courses'
    },
    {
        title: 'Community Hub',
        icon: <Users className="w-4 h-4 text-muted-foreground" />,
        description: 'Connect with other designers.',
        href: '/community',
        cta: 'Join Discussions'
    },
    {
        title: 'My Profile',
        icon: <UserIcon className="w-4 h-4 text-muted-foreground" />,
        description: 'Keep your account details up to date.',
        href: '#',
        cta: 'Manage Profile',
        disabled: true
    },
    {
        title: 'Contact Mentor',
        icon: <MessageCircle className="w-4 h-4 text-muted-foreground" />,
        description: 'Get help from your Horizon mentor.',
        href: '#',
        cta: 'Message Mentor',
        disabled: true
    }
];

const notifications = [
    {
        title: "New course just dropped: Sustainable Design",
        href: "/courses"
    },
    {
        title: "Your Horizon Studio application was received!",
        href: "#"
    },
    {
        title: "Community Challenge: Redesign a local landmark.",
        href: "/community"
    }
];

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState(enrolledCourses); // Will be replaced by real data fetch

  useEffect(() => {
    const auth = getAuth(app);
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1 flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin" />
            </main>
            <Footer />
        </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-secondary/40">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col space-y-4 mb-8">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">
                Hi {user?.email?.split('@')[0] || 'there'}, welcome back to Aether
              </h1>
              <p className="text-muted-foreground md:text-xl">
                This is your learning homebase. Start your journey here.
              </p>
            </div>
            
            <div className="grid gap-12 lg:grid-cols-2">
                <div className="space-y-12">
                     <div>
                        <h2 className="text-2xl font-bold tracking-tight mb-4 font-headline">My Courses</h2>
                        {courses.length > 0 ? (
                            <div className="grid gap-6">
                                {courses.map((course) => (
                                     <Card key={course.title}>
                                        <CardHeader>
                                            <CardTitle>{course.title}</CardTitle>
                                        </CardHeader>
                                        <CardContent className="flex flex-col gap-4">
                                           <div>
                                             <Progress value={course.progress} className="h-2 mb-2" />
                                             <span className="text-xs text-muted-foreground">{course.progress}% complete</span>
                                           </div>
                                            <Button asChild variant="outline" className="w-full">
                                                <Link href={course.href}>
                                                    Resume Course <ArrowRight className="ml-2 h-4 w-4" />
                                                </Link>
                                            </Button>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        ) : (
                             <Card>
                                <CardContent className="pt-6 flex flex-col items-center justify-center text-center gap-4">
                                    <BookOpen className="w-10 h-10 text-muted-foreground" />
                                    <p className="text-muted-foreground">You are not enrolled in any courses yet.</p>
                                    <Button asChild>
                                        <Link href="/courses">
                                            Explore Courses <ArrowRight className="ml-2 h-4 w-4" />
                                        </Link>
                                    </Button>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                     <div>
                         <h2 className="text-2xl font-bold tracking-tight mb-4 font-headline">Quick Links</h2>
                        <div className="grid gap-6 md:grid-cols-2">
                            {quickLinks.map(link => (
                                <Card key={link.title}>
                                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                                        <CardTitle className="text-sm font-medium">{link.title}</CardTitle>
                                        {link.icon}
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-xs text-muted-foreground mb-4">{link.description}</p>
                                        <Button asChild variant="outline" disabled={link.disabled} size="sm">
                                            <Link href={link.href}>
                                                {link.cta} <ArrowRight className="ml-2 h-4 w-4" />
                                            </Link>
                                        </Button>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </div>

                 <div>
                     <h2 className="text-2xl font-bold tracking-tight mb-4 font-headline">Notifications</h2>
                    <Card>
                        <CardContent className="pt-6">
                            <ul className="space-y-4">
                                {notifications.map(item => (
                                    <li key={item.title} className="flex items-start gap-4">
                                        <Bell className="w-5 h-5 mt-1 text-primary" />
                                        <div className="flex-1">
                                            <Link href={item.href} className="font-medium hover:underline">{item.title}</Link>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
