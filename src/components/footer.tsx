"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getAuth, onAuthStateChanged, signOut, User } from 'firebase/auth';
import { app } from '@/lib/firebase';
import { useEffect, useState } from 'react';
import { Button } from './ui/button';

export function Footer() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();
  const auth = getAuth(app);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, [auth]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push('/login');
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };

  return (
    <footer className="w-full px-4 py-8 border-t md:px-8 bg-secondary">
      <div className="container mx-auto">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-2">
            <h3 className="text-lg font-bold">Aether</h3>
            <p className="text-sm text-muted-foreground">
              Part of the Buildr Africa ecosystem.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-bold">Quick Links</h3>
            <nav className="flex flex-col space-y-1">
              <Link href="/about" className="text-sm hover:underline underline-offset-4 text-muted-foreground">About</Link>
              <Link href="/courses" className="text-sm hover:underline underline-offset-4 text-muted-foreground">Courses</Link>
              <Link href="/horizon-studio" className="text-sm hover:underline underline-offset-4 text-muted-foreground">Horizon Studio</Link>
              <Link href="/community" className="text-sm hover:underline underline-offset-4 text-muted-foreground">Aether Community</Link>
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
            <div className="flex flex-col items-center gap-4 md:flex-row">
                 <p className="text-sm text-muted-foreground">&copy; 2025 Aether / Buildr Africa. All rights reserved.</p>
                 {user && (
                    <Button variant="ghost" size="sm" onClick={handleLogout}>Logout</Button>
                )}
            </div>
          <nav className="flex gap-4 sm:gap-6">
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
