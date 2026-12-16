import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onBookClick: () => void;
}

export function Navbar({ onBookClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#1A3E24]/10 bg-[#FAFBF9]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-5 py-3.5 sm:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-[#1A3E24] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1A3E24]"
        >
          Nanaimo Bar Landscaping
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#432818]/80"
        >
          <a
            href="#services"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#1A3E24] hover:underline hover:underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1A3E24]"
          >
            Services
          </a>
          <a
            href="#projects"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#1A3E24] hover:underline hover:underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1A3E24]"
          >
            Projects
          </a>
          <a
            href="#craft"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#1A3E24] hover:underline hover:underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1A3E24]"
          >
            Our Craft
          </a>
          <a
            href="#booking"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#1A3E24] hover:underline hover:underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1A3E24]"
          >
            Estimate Quote
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#1A3E24] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#132E1B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A3E24]"
          >
            Book Estimate Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1A3E24]/15 text-[#1A3E24] md:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A3E24]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-[#1A3E24]/10 bg-[#FAFBF9] px-5 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            <a
              href="#services"
              onClick={handleLinkClick}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#1A3E24] hover:bg-[#1A3E24]/5"
            >
              Services
            </a>
            <a
              href="#projects"
              onClick={handleLinkClick}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#1A3E24] hover:bg-[#1A3E24]/5"
            >
              Projects
            </a>
            <a
              href="#craft"
              onClick={handleLinkClick}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#1A3E24] hover:bg-[#1A3E24]/5"
            >
              Our Craft
            </a>
            <a
              href="#booking"
              onClick={handleLinkClick}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#1A3E24] hover:bg-[#1A3E24]/5"
            >
              Estimate Quote
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="mt-2 w-full rounded-lg bg-[#1A3E24] px-4 py-3 text-sm font-semibold text-white cursor-pointer"
            >
              Book Estimate Quote
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
