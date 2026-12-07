"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";

const navigation = [
  ["Projects", "#work"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-line bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:px-8">
        <a
          href="#top"
          className="flex items-center gap-3"
          onClick={closeMenu}
          aria-label="Damilola Ayoola home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy font-serif text-sm font-semibold text-white">
            DA
          </span>
          <span className="text-[15px] font-semibold text-foreground">
            Damilola Ayoola
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {navigation.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-sm text-body transition hover:text-navy"
            >
              {label}
            </a>
          ))}
          <a
            href="/Damilola-Ayoola-CV.pdf"
            download
            className="rounded-md bg-navy px-4 py-2 text-sm font-medium text-white transition hover:bg-navy-deep"
          >
            Download CV
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-line text-foreground md:hidden"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {menuOpen && (
        <div id="mobile-navigation" className="border-t border-line bg-white px-6 py-5 md:hidden">
          <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
            {navigation.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={closeMenu}
                className="text-base text-body hover:text-navy"
              >
                {label}
              </a>
            ))}
            <a
              href="/Damilola-Ayoola-CV.pdf"
              download
              onClick={closeMenu}
              className="mt-1 inline-flex w-fit rounded-md bg-navy px-4 py-2 text-sm font-medium text-white"
            >
              Download CV
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
