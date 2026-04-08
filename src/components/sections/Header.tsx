"use client";

import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-lg bg-primary/80 border-b-4 border-ink">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <a href="#" className="font-heading font-bold text-2xl tracking-tight text-ink">
          ASTRO-BITE
        </a>

        {/* Desktop nav */}
        <nav className="hidden sm:flex gap-6 font-heading font-semibold text-sm uppercase tracking-wide items-center">
          <a href="#features" className="hover:text-tertiary transition-colors">
            Features
          </a>
          <a href="#about" className="hover:text-tertiary transition-colors">
            About
          </a>
          <a
            href="#subscribe"
            className="bg-ink text-surface px-4 py-2 border-2 border-ink hover:bg-tertiary transition-colors"
          >
            Subscribe
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="sm:hidden font-heading font-bold text-sm uppercase border-4 border-ink px-3 py-1.5 bg-surface shadow-[3px_3px_0_0_#000] active:shadow-none active:translate-x-0.5 active:translate-y-0.5 transition-all"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? "CLOSE" : "MENU"}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="sm:hidden bg-primary border-t-4 border-ink px-4 py-4 flex flex-col gap-3 font-heading font-semibold text-sm uppercase tracking-wide">
          <a href="#features" onClick={() => setMenuOpen(false)} className="py-2 hover:text-tertiary transition-colors">
            Features
          </a>
          <a href="#about" onClick={() => setMenuOpen(false)} className="py-2 hover:text-tertiary transition-colors">
            About
          </a>
          <a
            href="#subscribe"
            onClick={() => setMenuOpen(false)}
            className="bg-ink text-surface px-4 py-2 border-2 border-ink text-center hover:bg-tertiary transition-colors"
          >
            Subscribe
          </a>
        </nav>
      )}
    </header>
  );
}
