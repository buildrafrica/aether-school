import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className="h-6 w-6">
              <rect width="256" height="256" fill="none" />
              <path d="M128,24a104,104,0,1,0,104,104A104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Z" />
              <path d="M176,80H144a48,48,0,0,0-96,0" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="16" />
            </svg>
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
