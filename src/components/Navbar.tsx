import React, { useState, useEffect } from 'react';
import { ArrowRight, Menu, X, Languages } from 'lucide-react';
import type { Language, LocalizedContent } from '../data/clinicContent';
import { ClinicLogo } from './ClinicLogo';

interface NavbarProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  content: LocalizedContent;
  onOpenBot: (preselectProblem?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  content,
  onOpenBot,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: content.nav.home },
    { href: '#about', label: content.nav.about },
    { href: '#services', label: content.nav.services },
    { href: '#booking', label: content.nav.booking },
    { href: '#address', label: content.nav.address },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#0D4A3E]/10'
          : 'bg-white/85 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-6 sm:py-3 lg:px-8">
        <a
          href="#home"
          className="min-w-0 flex-1 lg:flex-initial focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D4A3E] rounded-xl"
        >
          <ClinicLogo
            title={content.clinicName}
            subtitle={content.locationLine}
          />
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#4F5D58] hover:text-[#0D4A3E] transition-colors py-2 relative after:absolute after:bottom-0.5 after:left-0 after:h-0.5 after:w-0 after:bg-[#0D4A3E] after:transition-all hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D4A3E] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Bilingual Switcher Pill */}
          <div
            role="group"
            aria-label="Language selection"
            className="inline-flex items-center rounded-full bg-[#EFF5F0] p-1 border border-[#0D4A3E]/10"
          >
            <span className="sr-only">Language</span>
            <Languages
              className="ml-1.5 mr-1 hidden sm:block h-3.5 w-3.5 text-[#0D4A3E]"
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              aria-pressed={lang === 'en'}
              className={`min-h-[34px] px-2.5 sm:px-3 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#0D4A3E] text-white shadow-xs'
                  : 'text-[#4F5D58] hover:text-[#0D4A3E]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('hi')}
              aria-pressed={lang === 'hi'}
              className={`min-h-[34px] px-2.5 sm:px-3 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                lang === 'hi'
                  ? 'bg-[#0D4A3E] text-white shadow-xs'
                  : 'text-[#4F5D58] hover:text-[#0D4A3E]'
              }`}
            >
              हिंदी
            </button>
          </div>

          {/* Primary Desktop CTA */}
          <button
            type="button"
            onClick={() => onOpenBot()}
            className="hidden sm:inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0D4A3E] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#0D4A3E]/20 transition-all hover:bg-[#09372E] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D4A3E] focus-visible:ring-offset-2"
          >
            <span>{content.nav.bookCta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? content.nav.closeMenu : content.nav.openMenu}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-full bg-[#EFF5F0] text-[#0D4A3E] hover:bg-[#DCE8E0] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D4A3E]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#0D4A3E]/10 bg-white px-4 pb-5 pt-3 shadow-lg animate-fade-in-up">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[46px] items-center justify-between rounded-xl px-4 text-base font-medium text-[#141C1A] hover:bg-[#EFF5F0] hover:text-[#0D4A3E] transition-colors"
              >
                <span>{link.label}</span>
                <ArrowRight className="h-4 w-4 text-[#75847E]" aria-hidden="true" />
              </a>
            ))}
          </nav>
          <div className="mt-4 pt-3 border-t border-[#0D4A3E]/10">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBot();
              }}
              className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#0D4A3E] px-6 py-3 text-base font-semibold text-white shadow-md shadow-[#0D4A3E]/20 hover:bg-[#09372E] active:scale-[0.99] cursor-pointer"
            >
              <span>{content.nav.bookCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
