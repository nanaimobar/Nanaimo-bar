import { useState } from 'react';
import { Mail, MapPin, Trees } from 'lucide-react';
import { LOGO_PATH } from '../data/landscapingData';

export function Footer() {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="bg-[#1A3E24] text-white">
      <div className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          {/* Brand Crest & Mission */}
          <div className="flex items-start gap-4 md:col-span-5">
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border border-[#F5CE3E]/60 bg-white p-0.5">
              {!logoError ? (
                <img
                  src={LOGO_PATH}
                  alt="Nanaimo Bar Landscaping logo"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="h-full w-full rounded-full object-contain"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-[#1A3E24]">
                  <Trees className="h-7 w-7" />
                </div>
              )}
            </div>
            <div>
              <p className="font-display text-lg font-bold tracking-tight text-white">
                Nanaimo Bar Landscaping
              </p>
              <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-white/75">
                Lawn care, pruning &amp; trimming, garden beds, seasonal cleanups, cedar fencing, and rock &amp; gravel pathways built for coastal Vancouver Island properties.
              </p>
            </div>
          </div>

          {/* Service Areas & Contact */}
          <div className="space-y-2.5 text-xs text-white/80 md:col-span-4">
            <p className="font-display text-sm font-semibold text-[#F5CE3E]">
              Service Areas &amp; Contact
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#F5CE3E]" />
              <span>Nanaimo · Lantzville · Nanoose Bay · Cedar · Ladysmith</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 shrink-0 text-[#F5CE3E]" />
              <a
                href="mailto:nanaimobarlandscaping@gmail.com"
                className="hover:text-white hover:underline hover:underline-offset-4"
              >
                nanaimobarlandscaping@gmail.com
              </a>
            </p>
            <p className="text-white/65">Mon – Sat · 8:00 AM – 5:30 PM</p>
          </div>

          {/* Quick Links */}
          <div className="space-y-2.5 text-xs md:col-span-3">
            <p className="font-display text-sm font-semibold text-[#F5CE3E]">Navigation</p>
            <nav aria-label="Footer navigation" className="flex flex-col gap-2 text-white/80">
              <a href="#services" className="hover:text-white hover:underline hover:underline-offset-4 w-fit">
                Services
              </a>
              <a href="#projects" className="hover:text-white hover:underline hover:underline-offset-4 w-fit">
                Project Gallery
              </a>
              <a href="#craft" className="hover:text-white hover:underline hover:underline-offset-4 w-fit">
                Three-Layer Craft
              </a>
              <a href="#booking" className="hover:text-white hover:underline hover:underline-offset-4 w-fit">
                Book Estimate Quote
              </a>
            </nav>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-white/65 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Nanaimo Bar Landscaping. All rights reserved.</p>
          <p>Vancouver Island, British Columbia</p>
        </div>
      </div>
    </footer>
  );
}
