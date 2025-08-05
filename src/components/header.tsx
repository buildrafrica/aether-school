"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { DraftingCompass, Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const navLinks = [
    { href: '/courses', label: 'Courses' },
    { href: '/horizon-studio', label: 'Horizon Studio' },
    { href: '/community', label: 'Community' },
    { href: '/about', label: 'About' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex items-center h-14">
        <div className="flex mr-4">
          <Link href="/" className="flex items-center mr-6 space-x-2">
            <DraftingCompass className="w-6 h-6" />
            <span className="font-bold">Aether</span>
          </Link>
          <nav className="items-center hidden space-x-6 text-sm font-medium md:flex">
            {navLinks.map(link => (
                 <Link key={link.href} href={link.href} className="transition-colors hover:text-foreground/80 text-foreground/60">{link.label}</Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center justify-end flex-1 space-x-4">
           <Button asChild variant="ghost">
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Join Waitlist</Link>
          </Button>
        </div>
         <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="w-5 h-5" />
                    <span className="sr-only">Toggle Menu</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="left">
                <div className="flex flex-col p-6">
                    <Link href="/" className="flex items-center mb-8 space-x-2">
                         <DraftingCompass className="w-6 h-6" />
                        <span className="font-bold">Aether</span>
                    </Link>
                    <nav className="flex flex-col space-y-4">
                         {navLinks.map(link => (
                            <Link key={link.href} href={link.href} className="text-lg font-medium transition-colors hover:text-foreground/80 text-foreground/60">{link.label}</Link>
                        ))}
                    </nav>
                </div>
            </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
