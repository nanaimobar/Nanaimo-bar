import { useState } from 'react';
import { ArrowRight, Trees } from 'lucide-react';
import { HERO_IMAGE_PATH, LOGO_PATH } from '../data/landscapingData';

interface HeroSectionProps {
  onBookEstimate: () => void;
}

export function HeroSection({ onBookEstimate }: HeroSectionProps) {
  const [logoError, setLogoError] = useState(false);
  const [heroError, setHeroError] = useState(false);

  return (
    <section id="top" className="border-b border-[#1A3E24]/10 bg-[#FAFBF9]">
      <div className="mx-auto max-w-[1200px] px-5 pt-10 pb-12 sm:px-8 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Brand Emblem + Headline + Primary CTA */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-6">
            <div className="space-y-6">
              {/* Official Circular Crest Logo Showcase */}
              <div className="flex items-center gap-5">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-[#1A3E24] bg-white p-1 shadow-sm sm:h-28 sm:w-28">
                  <div className="h-full w-full overflow-hidden rounded-full border border-[#432818]/25 bg-white">
                    {!logoError ? (
                      <img
                        src={LOGO_PATH}
                        alt="Nanaimo Bar Landscaping official circular crest logo featuring coastal evergreens layered atop a Nanaimo Bar earth cross-section"
                        referrerPolicy="no-referrer"
                        onError={() => setLogoError(true)}
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#1A3E24]/5 text-[#1A3E24]">
                        <Trees className="h-10 w-10" />
                      </div>
                    )}
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-semibold tracking-wider text-[#432818]/75">
                    Nanaimo &amp; Mid-Vancouver Island
                  </p>
                  <p className="font-display text-lg font-bold text-[#1A3E24]">
                    Built from the base layer up.
                  </p>
                  <p className="text-xs text-[#432818]/70">
                    Licensed · Insured · Local Coastal Crew
                  </p>
                </div>
              </div>

              <h1
                className="font-display font-bold tracking-tight text-[#1A3E24] text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)', lineHeight: 1.08 }}
              >
                Layered Craft for Vancouver Island Yards.
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#432818]/85 sm:text-[17px]">
                From crisp lawn care, pruning, and seasonal cleanups to custom western red cedar fencing, sculpted garden beds, and multi-layer rock and gravel pathways—crafted cleanly across Nanaimo, Lantzville, and Nanoose Bay.
              </p>

              {/* Signature 3-Layer Nanaimo Bar Color Motif Divider */}
              <div className="flex h-2 w-40 overflow-hidden rounded-sm border border-[#432818]/20" aria-hidden="true">
                <div className="w-1/3 bg-[#1A3E24]" />
                <div className="w-1/3 bg-[#F5CE3E]" />
                <div className="w-1/3 bg-[#432818]" />
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={onBookEstimate}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1A3E24] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#132E1B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A3E24]"
                >
                  <span>Book an Estimate Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center rounded-lg border border-[#432818]/20 bg-white px-5 py-3.5 text-sm font-semibold text-[#432818] transition-colors hover:border-[#1A3E24]/40 hover:text-[#1A3E24] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A3E24]"
                >
                  Browse Past Projects
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Full-height Hero Landscape Photo */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-xl border border-[#432818]/15 bg-[#1A3E24]/5 lg:min-h-[440px]">
              {!heroError ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="Manicured Nanaimo residential backyard featuring a winding river-rock and charcoal gravel pathway, western red cedar fence, lush green lawn, and Douglas fir evergreens"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#1A3E24]/10 via-[#FAFBF9] to-[#432818]/10 p-8 text-center">
                  <Trees className="h-12 w-12 text-[#1A3E24]" />
                  <p className="font-display text-lg font-semibold text-[#1A3E24]">
                    Departure Bay Yard Transformation
                  </p>
                </div>
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5 pt-16">
                <p className="text-xs font-medium text-[#F5CE3E]">
                  Featured Transformation · Departure Bay, Nanaimo
                </p>
                <p className="mt-0.5 text-sm font-medium text-white">
                  Washed river-rock &amp; basalt pathway, horizontal cedar fencing, and turf renewal.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Spec Strip below Hero Split */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-[#432818]/12 rounded-xl border border-[#432818]/12 bg-white sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          <div className="px-6 py-5">
            <p className="font-mono text-xs font-medium text-[#432818]/70 tabular-nums">
              05 Core Trades
            </p>
            <p className="mt-1 font-display text-base font-semibold text-[#1A3E24]">
              Turf, Pruning, Beds &amp; Hardscape
            </p>
          </div>
          <div className="px-6 py-5">
            <p className="font-mono text-xs font-medium text-[#432818]/70 tabular-nums">
              48-Hour Quotes
            </p>
            <p className="mt-1 font-display text-base font-semibold text-[#1A3E24]">
              On-Site Walkthrough &amp; Written Scope
            </p>
          </div>
          <div className="px-6 py-5">
            <p className="font-mono text-xs font-medium text-[#432818]/70 tabular-nums">
              03-Layer Spec
            </p>
            <p className="mt-1 font-display text-base font-semibold text-[#1A3E24]">
              Geo-Fabric, Compacted Crush &amp; Rock
            </p>
          </div>
          <div className="px-6 py-5">
            <p className="font-mono text-xs font-medium text-[#432818]/70 tabular-nums">
              Mon – Sat Hours
            </p>
            <p className="mt-1 font-display text-base font-semibold text-[#1A3E24]">
              Nanaimo, Lantzville &amp; Nanoose Bay
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
