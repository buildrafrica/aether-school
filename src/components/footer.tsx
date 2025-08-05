import Link from 'next/link';

export function Footer() {
  return (
    <footer className="w-full px-4 py-8 border-t md:px-8 bg-secondary">
      <div className="container mx-auto">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-2">
            <h3 className="text-lg font-bold">Aether Ecosystem</h3>
            <p className="text-sm text-muted-foreground">
              Part of the Buildr Africa network — building futures through education, design, and technology.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-bold">Quick Links</h3>
            <nav className="flex flex-col space-y-1">
              <Link href="#about" className="text-sm hover:underline underline-offset-4 text-muted-foreground">About</Link>
              <Link href="#school" className="text-sm hover:underline underline-offset-4 text-muted-foreground">Aether School</Link>
              <Link href="#community" className="text-sm hover:underline underline-offset-4 text-muted-foreground">Aether Community</Link>
              <Link href="#waitlist" className="text-sm hover:underline underline-offset-4 text-muted-foreground">Join Waitlist</Link>
              <Link href="#" className="text-sm hover:underline underline-offset-4 text-muted-foreground">Contact</Link>
            </nav>
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-bold">Social</h3>
            <nav className="flex space-x-4">
              <Link href="#" className="text-sm hover:underline underline-offset-4 text-muted-foreground">X/Twitter</Link>
              <Link href="#" className="text-sm hover:underline underline-offset-4 text-muted-foreground">Substack</Link>
              <Link href="#" className="text-sm hover:underline underline-offset-4 text-muted-foreground">LinkedIn</Link>
              <Link href="#" className="text-sm hover:underline underline-offset-4 text-muted-foreground">Discord</Link>
            </nav>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-4 pt-8 mt-8 border-t md:flex-row">
          <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Aether / Buildr Africa. All rights reserved.</p>
          <nav className="flex gap-4 sm:gap-6">
            <Link href="/waitlist" className="text-sm hover:underline underline-offset-4 text-muted-foreground">
              Waitlist Data
            </Link>
            <Link href="#" className="text-sm hover:underline underline-offset-4 text-muted-foreground">
              Privacy Policy
            </Link>
            <Link href="#" className="text-sm hover:underline underline-offset-4 text-muted-foreground">
              Terms of Use
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
