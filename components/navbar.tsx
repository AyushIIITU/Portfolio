"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

export const RESUME_URL =
  "https://drive.google.com/file/d/1NAtVKFQdl_TaHJB3HwQca1QukV-NtAUC/view?usp=sharing";

const links = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <header className="relative z-40">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
      >
        Skip to content
      </a>
      <nav aria-label="Main" className="wrap flex h-20 items-center justify-between">
        <Link href="#top" className="display text-2xl font-semibold">
          Ayush
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[15px] text-muted-foreground transition-colors duration-150 hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[15px] font-medium underline decoration-foreground decoration-2 underline-offset-[6px] transition-opacity hover:opacity-70"
          >
            Resume ↗
          </a>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            className="h-11 rounded-full px-4 text-[15px] font-medium"
          >
            Menu
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-50 flex flex-col bg-foreground text-background md:hidden"
        >
          <div className="wrap flex h-20 items-center justify-between">
            <span className="display text-2xl font-semibold">Ayush</span>
            <button
              type="button"
              onClick={closeMenu}
              className="h-11 rounded-full px-4 text-[15px] font-medium"
            >
              Close
            </button>
          </div>
          <div className="wrap flex flex-1 flex-col justify-center gap-2 pb-16">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="display py-1 text-5xl font-semibold"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="display py-1 text-5xl font-semibold text-background/60"
            >
              Resume ↗
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
