"use client";
import { useState } from "react";
import Link from "next/link";

const links = [
  ["Writing", "/the-correction"],
  ["Music", "/music"],
  ["Work", "/work"],
  ["Contact", "/contact"],
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-surface">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="font-display text-xl text-ink hover:text-gold transition-colors"
        >
          G Money
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex gap-8">
          {links.map(([label, href]) => (
            <li key={href}>
              <Link
                href={href}
                className="text-ink-muted hover:text-gold transition-colors uppercase tracking-wider text-xs"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        <button
          className="md:hidden text-ink-muted hover:text-gold p-2 transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-surface border-b border-surface px-6 py-5">
          <ul className="flex flex-col gap-5">
            {links.map(([label, href]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-ink-muted hover:text-gold transition-colors uppercase tracking-wider text-sm"
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
