"use client";

import Link from "next/link";
import { useState } from "react";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="glass sticky top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-primary">
              <svg
                className="h-5 w-5 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
            <span className="text-lg font-bold text-white">
              Audit<span className="text-primary-light">CEO</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-sm text-muted hover:text-foreground transition-colors"
            >
              Accueil
            </Link>
            <Link
              href="/#features"
              className="text-sm text-muted hover:text-foreground transition-colors"
            >
              Fonctionnalités
            </Link>
            <Link
              href="/#pricing"
              className="text-sm text-muted hover:text-foreground transition-colors"
            >
              Tarifs
            </Link>
            <Link
              href="/audit"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-primary-light hover:shadow-lg hover:shadow-primary/25"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              Lancer un Audit
            </Link>
          </div>

          <button
            className="md:hidden p-2 text-muted hover:text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link
              href="/"
              className="block px-3 py-2 text-sm text-muted hover:text-foreground rounded-lg hover:bg-surface-light"
              onClick={() => setMobileOpen(false)}
            >
              Accueil
            </Link>
            <Link
              href="/#features"
              className="block px-3 py-2 text-sm text-muted hover:text-foreground rounded-lg hover:bg-surface-light"
              onClick={() => setMobileOpen(false)}
            >
              Fonctionnalités
            </Link>
            <Link
              href="/#pricing"
              className="block px-3 py-2 text-sm text-muted hover:text-foreground rounded-lg hover:bg-surface-light"
              onClick={() => setMobileOpen(false)}
            >
              Tarifs
            </Link>
            <Link
              href="/audit"
              className="block px-3 py-2 text-sm font-semibold text-primary-light hover:text-primary rounded-lg hover:bg-surface-light"
              onClick={() => setMobileOpen(false)}
            >
              Lancer un Audit
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
