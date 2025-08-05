import Link from 'next/link';

export function Footer() {
  return (
    <footer className="w-full px-4 py-6 border-t md:px-8 md:py-12 bg-secondary">
      <div className="container flex flex-col items-center justify-between gap-4 md:flex-row">
        <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Aether Studio. All rights reserved.</p>
        <nav className="flex gap-4 sm:gap-6">
          <Link href="/waitlist" className="text-sm hover:underline underline-offset-4 text-muted-foreground">
            Waitlist Data
          </Link>
          <Link href="#" className="text-sm hover:underline underline-offset-4 text-muted-foreground">
            Terms of Service
          </Link>
          <Link href="#" className="text-sm hover:underline underline-offset-4 text-muted-foreground">
            Privacy Policy
          </Link>
        </nav>
      </div>
    </footer>
  );
}
