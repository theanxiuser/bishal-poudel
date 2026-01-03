"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const linkClass = (path: string) =>
    `neon-underline transition-colors ${
      pathname === path ? "text-primary" : "hover:text-primary"
    }`;

  return (
    <header className="border-b border-secondary relative z-50">
      <div className="max-w-3xl mx-auto px-6 py-4 flex justify-between items-center relative z-50">
        {/* Logo */}
        <a href="/" className="text-primary font-bold text-xl neon-glow z-50">
          theanxiuser
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 z-50">
          <a href="/about" className={linkClass("/about")}>About</a>
          <a href="/portfolio" className={linkClass("/portfolio")}>Portfolio</a>
          <a href="/contact" className={linkClass("/contact")}>Contact</a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-primary z-50"
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Sliding Menu */}
      <div
        className={`
          fixed top-0 right-0 h-full w-2/3 bg-background p-6 z-40
          transform transition-transform duration-300 ease-in-out
          ${open ? "translate-x-0" : "translate-x-full"}
          shadow-lg
        `}
      >
        <nav className="flex flex-col gap-6 mt-10">
          <a
            href="/about"
            className={linkClass("/about")}
            onClick={() => setOpen(false)}
          >
            About
          </a>
          <a
            href="/portfolio"
            className={linkClass("/portfolio")}
            onClick={() => setOpen(false)}
          >
            Portfolio
          </a>
          <a
            href="/contact"
            className={linkClass("/contact")}
            onClick={() => setOpen(false)}
          >
            Contact
          </a>
        </nav>
      </div>

      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 bg-black/30 md:hidden z-30"
          onClick={() => setOpen(false)}
        ></div>
      )}
    </header>
  );
}
