"use client";

import { useState } from "react";
import Link from "next/link";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const navigation = [
  { name: "Home", href: "#hero" },
  { name: "Services", href: "#services" },
  { name: "About", href: "#about" },
  { name: "Our Office", href: "#office" },
  { name: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-bg-white/95 backdrop-blur-sm border-b border-neutral-200">
      <nav className="mx-auto max-w-7xl px-6 lg:px-8" aria-label="Primary navigation">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <div className="shrink-0">
            <Link href="/" className="flex items-center gap-2">
              <span className="font-heading text-2xl font-semibold text-primary tracking-tight">
                Dr. Maya Reynolds
              </span>
              <span className="hidden sm:inline-block text-xs font-body text-text-light tracking-widest uppercase border-l border-neutral-300 pl-2 ml-1">
                PsyD
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:gap-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-body font-medium text-text-secondary hover:text-primary transition-colors duration-200 tracking-wide"
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="/clone"
              className="ml-2 rounded-full bg-linear-to-r from-purple-500 to-pink-500 px-5 py-2.5 text-sm font-body font-semibold text-white shadow-md hover:from-purple-600 hover:to-pink-600 hover:shadow-lg transition-all duration-300 tracking-wide"
            >
              Clone
            </Link>
            <Link
              href="#contact"
              className="ml-2 rounded-sm bg-primary px-6 py-2.5 text-sm font-body font-medium text-text-on-dark hover:bg-primary-dark transition-colors duration-200 tracking-wide"
            >
              Book a Consultation
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-md p-2.5 text-text-secondary hover:text-primary"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <XMarkIcon className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Bars3Icon className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-6 border-t border-neutral-200 mt-2">
            <div className="flex flex-col space-y-4 pt-6">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-base font-body font-medium text-text-secondary hover:text-primary transition-colors duration-200"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                href="/clone"
                className="mt-2 inline-block rounded-full bg-linear-to-r from-purple-500 to-pink-500 px-6 py-3 text-center text-sm font-body font-semibold text-white shadow-md hover:from-purple-600 hover:to-pink-600 transition-all duration-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                Clone
              </Link>
              <Link
                href="#contact"
                className="mt-2 inline-block rounded-sm bg-primary px-6 py-3 text-center text-sm font-body font-medium text-text-on-dark hover:bg-primary-dark transition-colors duration-200"
                onClick={() => setMobileMenuOpen(false)}
              >
                Book a Consultation
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
