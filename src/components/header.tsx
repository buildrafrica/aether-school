import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { DraftingCompass } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <DraftingCompass className="h-6 w-6" />
            <span className="font-bold">Aether</span>
          </Link>
          <nav className="hidden items-center space-x-6 text-sm font-medium md:flex">
            <Link href="#about" className="transition-colors hover:text-foreground/80 text-foreground/60">About</Link>
            <Link href="#school" className="transition-colors hover:text-foreground/80 text-foreground/60">School</Link>
            <Link href="#community" className="transition-colors hover:text-foreground/80 text-foreground/60">Community</Link>
            <Link href="#plans" className="transition-colors hover:text-foreground/80 text-foreground/60">Plans</Link>
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <Button asChild>
            <Link href="#waitlist">Join Waitlist</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
