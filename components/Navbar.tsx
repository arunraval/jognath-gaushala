'use client';

import Link from 'next/link';
import { useLanguage } from '@/hooks/useLanguage';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-card to-primary/5 border-b-2 border-primary shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">🐄</span>
            </div>
            <span className="text-lg font-bold text-primary hidden sm:inline">Jognath</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-foreground hover:text-primary hover:font-semibold transition">
              {t.nav.home}
            </Link>
            <Link href="/about" className="text-foreground hover:text-secondary hover:font-semibold transition">
              {t.nav.about}
            </Link>
            <Link href="/services" className="text-foreground hover:text-accent hover:font-semibold transition">
              {t.nav.services}
            </Link>
            <Link href="/gallery" className="text-foreground hover:text-primary hover:font-semibold transition">
              {t.nav.gallery}
            </Link>
            <Link href="/contact" className="text-foreground hover:text-secondary hover:font-semibold transition">
              {t.nav.contact}
            </Link>
          </div>

          {/* Right side - Language Toggle & Donate Button */}
          <div className="flex items-center gap-4">
            {/* Language Toggle */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'gu' : 'en')}
              className="px-3 py-1 rounded-full bg-muted text-foreground text-sm font-medium hover:bg-primary hover:text-primary-foreground transition"
              title={language === 'en' ? 'Switch to Gujarati' : 'Switch to English'}
            >
              {language === 'en' ? t.gujarati : t.english}
            </button>

            {/* Donate Button */}
            <Link
              href="/donate"
              className="hidden sm:inline-block px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-accent transition"
            >
              {t.nav.donate}
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-foreground"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-border">
            <div className="flex flex-col gap-3 pt-4">
              <Link
                href="/"
                className="text-foreground hover:text-primary transition px-4 py-2"
                onClick={() => setIsOpen(false)}
              >
                {t.nav.home}
              </Link>
              <Link
                href="/about"
                className="text-foreground hover:text-primary transition px-4 py-2"
                onClick={() => setIsOpen(false)}
              >
                {t.nav.about}
              </Link>
              <Link
                href="/services"
                className="text-foreground hover:text-primary transition px-4 py-2"
                onClick={() => setIsOpen(false)}
              >
                {t.nav.services}
              </Link>
              <Link
                href="/gallery"
                className="text-foreground hover:text-primary transition px-4 py-2"
                onClick={() => setIsOpen(false)}
              >
                {t.nav.gallery}
              </Link>
              <Link
                href="/contact"
                className="text-foreground hover:text-primary transition px-4 py-2"
                onClick={() => setIsOpen(false)}
              >
                {t.nav.contact}
              </Link>
              <Link
                href="/donate"
                className="bg-primary text-primary-foreground rounded-lg font-medium px-4 py-2 hover:bg-accent transition text-center"
                onClick={() => setIsOpen(false)}
              >
                {t.nav.donate}
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
