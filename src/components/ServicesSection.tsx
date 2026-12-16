import { ArrowUpRight } from 'lucide-react';
import { SERVICES, type ServiceId } from '../data/landscapingData';

interface ServicesSectionProps {
  onSelectService: (serviceId: ServiceId) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="border-b border-[#1A3E24]/10 bg-[#FAFBF9] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#432818]/75">
              Residential &amp; Estate Services
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#1A3E24] sm:text-4xl text-balance">
              Everything your Island property needs across every season.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#432818]/80">
            Select any trade below to include it in your on-site estimate quote request.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const isFeatured = Boolean(service.featured);
            return (
              <article
                key={service.id}
                className={`flex flex-col justify-between rounded-xl border border-[#432818]/14 bg-white p-6 transition-colors hover:border-[#1A3E24]/40 sm:p-7 ${
                  isFeatured ? 'md:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#432818]/10 pb-4">
                    <span className="font-mono text-sm font-medium text-[#432818]/75 tabular-nums">
                      {service.index}
                    </span>
                    <span className="text-xs font-medium text-[#432818]/70">
                      {service.typicalTimeline}
                    </span>
                  </div>

                  <div className={`mt-5 ${isFeatured ? 'grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center' : ''}`}>
                    <div className={isFeatured ? 'lg:col-span-7' : ''}>
                      <h3 className="font-display text-xl font-bold text-[#1A3E24]">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#432818]/80">
                        {service.summary}
                      </p>

                      <ul className="mt-5 space-y-2 border-t border-[#432818]/10 pt-4 text-sm text-[#1A261D]">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#498E41]" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Custom Layered Cross-Section Illustration for Featured Rock & Gravel Card */}
                    {isFeatured && (
                      <div className="rounded-lg border border-[#432818]/12 bg-[#FAFBF9] p-4 lg:col-span-5">
                        <p className="text-xs font-semibold text-[#1A3E24]">
                          3-Layer Pathway Cross-Section
                        </p>
                        <svg
                          viewBox="0 0 320 175"
                          className="mt-3 w-full h-auto"
                          role="img"
                          aria-label="Diagram showing three layers of rock pathway construction: washed river rock top coat, compacted three-quarter inch crush core, and geo-textile fabric base"
                        >
                          {/* Top Layer: River Rock & Slate */}
                          <rect x="16" y="18" width="288" height="36" rx="4" fill="#432818" />
                          <ellipse cx="48" cy="36" rx="14" ry="7" fill="#9CA3AF" />
                          <ellipse cx="82" cy="34" rx="11" ry="6" fill="#D1D5DB" />
                          <ellipse cx="118" cy="37" rx="15" ry="7" fill="#6B7280" />
                          <ellipse cx="156" cy="35" rx="13" ry="6" fill="#E5E7EB" />
                          <ellipse cx="195" cy="36" rx="14" ry="7" fill="#9CA3AF" />
                          <ellipse cx="235" cy="34" rx="12" ry="6" fill="#D1D5DB" />
                          <ellipse cx="270" cy="36" rx="13" ry="7" fill="#6B7280" />
                          <text x="26" y="12" fill="#1A3E24" fontSize="10" fontWeight="600" fontFamily="Outfit, sans-serif">
                            TOP COAT · Washed River Rock &amp; Slate Pavers
                          </text>

                          {/* Middle Layer: Custard Gold Crush / Bedding Sand */}
                          <rect x="16" y="62" width="288" height="38" rx="4" fill="#F5CE3E" />
                          <text x="26" y="85" fill="#432818" fontSize="11" fontWeight="700" fontFamily="Outfit, sans-serif">
                            CORE · 3&quot; Compacted ¾&quot; Road Crush Base
                          </text>

                          {/* Bottom Layer: Geo-textile + Subgrade */}
                          <rect x="16" y="108" width="288" height="6" fill="#1A3E24" />
                          <rect x="16" y="114" width="288" height="38" rx="4" fill="#432818" fillOpacity="0.88" />
                          <text x="26" y="137" fill="#FAFBF9" fontSize="11" fontWeight="600" fontFamily="Outfit, sans-serif">
                            SUB-BASE · Woven Weed Fabric &amp; Graded Soil
                          </text>
                        </svg>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#1A3E24]/20 bg-[#FAFBF9] px-4 py-2 text-xs font-semibold text-[#1A3E24] transition-colors hover:bg-[#1A3E24] hover:text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A3E24]"
                  >
                    <span>Quote {service.shortLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
