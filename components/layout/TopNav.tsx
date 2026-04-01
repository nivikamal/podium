"use client";

import { useAuth } from "@/lib/hooks/useAuth";

export function TopNav() {
  const { user } = useAuth();
  const initial = user?.displayName?.[0] || user?.email?.[0]?.toUpperCase() || "?";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 frosted-glass flex items-center justify-between px-6 h-16">
      <div className="flex items-center gap-2">
        <span className="material-symbols-outlined text-primary text-2xl">
          trophy
        </span>
        <span className="font-headline text-2xl font-bold tracking-tighter text-primary">
          Podium
        </span>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-[11px] font-semibold tracking-[0.1em] uppercase text-outline hidden md:block">
          BFS — Business Finance Series
        </span>
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary-container flex items-center justify-center text-on-primary font-headline font-bold text-sm">
          {initial}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-outline-variant/15 to-transparent" />
    </header>
  );
}
