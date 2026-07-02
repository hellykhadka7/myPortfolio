"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

interface NavigationProps {
  scrolled: boolean;
}

export default function Navigation({ scrolled }: NavigationProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Project", href: "#portfolio" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/40 backdrop-blur-md border-b border-white/10"
          : "bg-black/20 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 bg-gradient-to-br from-primary via-accent-pink to-accent-cyan rounded-lg flex items-center justify-center text-white text-xs animate-float-rotate shadow-theme glitch-badge">
              <span className="glitch-text glitch-flicker" data-text="G">
                G
              </span>
            </div>
            <span className="text-lg font-bold font-display uppercase tracking-[0.28em] text-white">
              Gaurab
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-xs font-medium uppercase tracking-[0.3em] text-white/70 transition-colors relative group theme-text-hover"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 theme-underline group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <Link
            href="#contact"
            className="hidden md:block px-6 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.3em] text-white transition cta-primary"
          >
            Get in Touch
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-foreground"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden pb-4 space-y-3 animate-float-up">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="block text-xs font-medium uppercase tracking-[0.3em] text-white/70 transition-colors py-2 theme-text-hover"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="#contact"
              className="block w-full text-center px-6 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.3em] text-white transition cta-primary"
              onClick={() => setMobileOpen(false)}
            >
              Get in Touch
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
