import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SiteCopy } from '../data/bilingualContent';

interface NavbarProps {
  copy: SiteCopy;
  onRequestEvaluation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ copy, onRequestEvaluation }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#albatross', label: copy.nav.albatross },
    { href: '#software', label: copy.nav.software },
    { href: '#services', label: copy.nav.services },
    { href: '#roadmap', label: copy.nav.roadmap },
    { href: '#news', label: copy.nav.news },
  ];

  const handleMobileNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E5E0] bg-[#FAFAF8]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-[#141715] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2410C]"
        >
          {copy.brand.headerWordmark}
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-4 lg:gap-6 text-sm font-medium text-[#4A4F4B]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#C2410C] hover:text-[#141715] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2410C]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onRequestEvaluation}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#C2410C] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#9A3412] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
          >
            {copy.nav.cta}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-md border border-[#E5E5E0] bg-white text-[#141715] hover:bg-[#F3F3EE] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E5E5E0] bg-[#FAFAF8] px-6 py-4">
          <nav className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleMobileNavClick}
                className="py-2 text-sm font-medium text-[#141715] border-b border-[#E5E5E0]/60 last:border-b-0"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onRequestEvaluation();
              }}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#C2410C] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#9A3412] cursor-pointer"
            >
              {copy.nav.cta}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
