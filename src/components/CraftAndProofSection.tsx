import { CRAFT_LAYERS, TESTIMONIALS } from '../data/landscapingData';

export function CraftAndProofSection() {
  return (
    <section id="craft" className="border-b border-[#1A3E24]/10 bg-[#FAFBF9] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Top Row: The Nanaimo Bar 3-Layer Craft Story */}
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold tracking-wider text-[#432818]/75">
            The Three-Layer Standard
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#1A3E24] sm:text-4xl text-balance">
            Why we build every yard in three honest layers.
          </h2>
          <p className="text-base leading-relaxed text-[#432818]/80">
            Just like the emblem on our crest, lasting coastal landscaping depends on what sits underneath. Every pathway, fence line, and garden bed is layered from compacted drainage base up to the finished canopy.
          </p>
        </div>

        {/* 3-Layer Architectural Stack Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {CRAFT_LAYERS.map((layer) => (
            <div
              key={layer.layerNumber}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#432818]/14 bg-white"
            >
              {/* Clean Top Color Band echoing the logo cross-section (not a thick left border!) */}
              <div className="h-2.5 w-full" style={{ backgroundColor: layer.colorHex }} aria-hidden="true" />
              <div className="flex-1 p-6 sm:p-7">
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#432818]/70">
                  <span className="font-mono tabular-nums">{layer.layerNumber}</span>
                  <span>{layer.barAnalogy}</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-[#1A3E24]">
                  {layer.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#432818]/85">
                  {layer.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Adjacent Client Proof & Testimonials */}
        <div className="mt-14 border-t border-[#432818]/12 pt-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#432818]/75">
                Mid-Island Homeowner Feedback
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-[#1A3E24]">
                Tested by Vancouver Island winters.
              </h3>
            </div>
            <p className="text-xs font-medium text-[#432818]/70">
              Verified local residential installations
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.author}
                className="flex flex-col justify-between rounded-xl border border-[#432818]/14 bg-white p-6 sm:p-7"
              >
                <p className="text-sm leading-relaxed text-[#1A261D] sm:text-base">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#432818]/10 pt-4 text-xs">
                  <div>
                    <p className="font-semibold text-[#1A3E24]">{item.author}</p>
                    <p className="text-[#432818]/70">{item.location}</p>
                  </div>
                  <span className="font-medium text-[#432818]/80">{item.projectType}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
