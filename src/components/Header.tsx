import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  activeView: 'exhibition' | 'artist';
  onNavigateSection: (sectionId: string) => void;
  onOpenArtistView: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeView,
  onNavigateSection,
  onOpenArtistView,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigateSection(sectionId);
  };

  const handleArtistClick = () => {
    setMobileOpen(false);
    onOpenArtistView();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#121513]/95 backdrop-blur-md border-b border-[#C8A25A]/25 text-[#F8F5EE]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-18 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="font-headline text-lg sm:text-xl tracking-wide uppercase text-[#F8F5EE] hover:text-[#C8A25A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          THE ART SANCTUARY
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-xs font-medium uppercase tracking-widest text-[#F8F5EE]/75"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className={`hover:text-[#C8A25A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'exhibition' ? 'text-[#F8F5EE]' : ''
            }`}
          >
            Exhibition
          </button>
          <button
            type="button"
            onClick={handleArtistClick}
            className={`hover:text-[#C8A25A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'artist' ? 'text-[#C8A25A] underline' : ''
            }`}
          >
            The Artist
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('gallery')}
            className="hover:text-[#C8A25A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Gallery
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('tickets')}
            className="hover:text-[#C8A25A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Tickets
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="hover:text-[#C8A25A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: 1 Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('tickets')}
            className="hidden sm:inline-flex items-center justify-center bg-[#C8A25A] text-[#121513] px-5 py-2.5 rounded-[2px] text-xs font-semibold uppercase tracking-widest hover:bg-[#F8F5EE] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A25A]"
          >
            Buy Tickets
          </button>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 border border-[#C8A25A]/40 rounded-[2px] text-[#F8F5EE] hover:bg-[#182921] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#C8A25A]/20 bg-[#121513] px-5 py-6 flex flex-col gap-4">
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="text-left py-2 text-xs font-medium uppercase tracking-widest text-[#F8F5EE] hover:text-[#C8A25A]"
          >
            Exhibition
          </button>
          <button
            type="button"
            onClick={handleArtistClick}
            className="text-left py-2 text-xs font-medium uppercase tracking-widest text-[#F8F5EE] hover:text-[#C8A25A]"
          >
            The Artist
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('gallery')}
            className="text-left py-2 text-xs font-medium uppercase tracking-widest text-[#F8F5EE] hover:text-[#C8A25A]"
          >
            Gallery
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('tickets')}
            className="text-left py-2 text-xs font-medium uppercase tracking-widest text-[#F8F5EE] hover:text-[#C8A25A]"
          >
            Tickets
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="text-left py-2 text-xs font-medium uppercase tracking-widest text-[#F8F5EE] hover:text-[#C8A25A]"
          >
            Contact
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('tickets')}
            className="mt-2 w-full bg-[#C8A25A] text-[#121513] py-3 px-4 rounded-[2px] text-xs font-semibold uppercase tracking-widest"
          >
            Buy Tickets
          </button>
        </div>
      )}
    </header>
  );
};
