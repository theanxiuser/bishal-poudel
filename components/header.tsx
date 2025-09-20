"use client"

import { usePathname } from "next/navigation";

export function Header() {

  const pathname = usePathname();

  const linkClass = (path: string): string => 
    `neon-underline transition-colors ${pathname === path ? "text-primary": "hover:text-primary"}` 

  return (
    <header className="border-b border-secondary">
      <div className="max-w-3xl mx-auto px-6 py-4">
        <nav className="flex justify-between items-center">
          <a href="/" className="text-primary font-bold text-xl neon-glow">
            theanxiuser
          </a>
          <div className="flex gap-6">
            <a href="/about" className={linkClass("/about")}>
              About
            </a>
            <a href="/portfolio" className={linkClass("/portfolio")}>
              Portfolio
            </a>
            <a href="/contact" className={linkClass("/contact")}>
              Contact
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
