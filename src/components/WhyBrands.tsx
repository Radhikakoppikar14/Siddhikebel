import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { BRANDS_DATA } from '../data/siddhiData';
import { brandPath } from '../data/paths';

interface WhyBlock {
  brandId: string;
  headline: string;
  points: string[];
}

// Product-focused points for each brand. Facts are taken from the brand text already on this site
// and from the LAPP India profile supplied by Siddhi; please have the brand teams confirm before publishing.
const BLOCKS: WhyBlock[] = [
  {
    brandId: 'lapp',
    headline: 'One cable and connection range for the whole plant',
    points: [
      'ÖLFLEX® power and control cables, UNITRONIC® data and bus cables and ÖLFLEX® UNIPLUS control-cabinet wires',
      'SKINTOP® cable glands and SILVYN® conduit and cable guiding systems for sealed, protected installations',
      'Flexible, oil-resistant cables for machines, control panels and power connections',
      'LAPP India since 1996, serving 12,000+ customers, with manufacturing at Bengaluru, Bhopal and Dharuhera',
    ],
  },
  {
    brandId: 'eaton',
    headline: 'Protect, control and isolate with one switchgear brand',
    points: [
      'Circuit protection from MCB and MPCB to MCCB up to 1600 A, ACB and medium-voltage VCB',
      'Contacts and Relays up to 1600 A AC-3 and 2600 A AC-1 for pump panels and motor control centres',
      'Bussmann fuses and single-phase and three-phase UPS systems alongside the switchgear',
      'A power management company active in more than 160 countries, with a history going back to 1911',
    ],
  },
  {
    brandId: 'partex',
    headline: 'Make every wire easy to identify',
    points: [
      'Marking machines and printers, heat-shrink and vinyl labels for wires, cables and components',
      'Cable ties, tools and profile accessories (CAS, MD / MDH, PLD) from the same source',
      'Clear identification from installation through maintenance in control panels and industrial systems',
      'Marking specialist founded in Sweden in 1948, with more than 75 years in industrial marking',
    ],
  },
];

const Logo: React.FC<{ src: string; name: string }> = ({ src, name }) => {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <span className="text-lg font-bold">{name}</span>
  ) : (
    <img src={src} alt={`${name} logo`} loading="lazy" decoding="async" onError={() => setFailed(true)} className="no-zoom max-h-full max-w-full object-contain" />
  );
};

/** "Why LAPP, Eaton and Partex": product-focused reasons to explore each range. */
export const WhyBrands: React.FC = () => (
  <section id="why-brands" className="py-10 sm:py-12 bg-[#FFFAF6] border-b border-[#F1D9CA]">
    <div className="max-w-7xl mx-auto px-4 sm:px-8">
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest uppercase text-[#111111] mb-3 px-3 py-1 rounded-full bg-[#FFF1E8] border border-[#F1D9CA]">
          <Sparkles className="w-3.5 h-3.5 text-[#D2430F]" />
          Product ranges
        </div>
        <h2 className="text-[#231815] font-editorial">Why LAPP, Eaton and Partex</h2>
        <p className="mt-3 text-sm sm:text-base text-[#111111] leading-relaxed">
          Three global brands, one authorised source. Here is what each range brings to your panels, machines and plants.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {BLOCKS.map((b) => {
          const brand = BRANDS_DATA.find((x) => x.id === b.brandId);
          if (!brand) return null;
          return (
            <article
              key={b.brandId}
              className="flex flex-col rounded-2xl bg-white overflow-hidden shadow-xs hover:shadow-lg transition-shadow"
              style={{ border: `1px solid ${brand.color}55`, borderTop: `5px solid ${brand.color}` }}
            >
              <div className="p-5 sm:p-6 flex flex-col flex-1">
                <div className="w-36 h-14 flex items-center">
                  <Logo src={brand.logo} name={brand.name} />
                </div>
                <h3 className="mt-3 text-lg leading-snug text-[#231815]">{b.headline}</h3>
                <ul className="mt-4 space-y-3">
                  {b.points.map((t) => (
                    <li key={t} className="flex items-start gap-2.5 text-sm text-[#111111] leading-relaxed">
                      <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0" style={{ color: brand.color }} />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to={brandPath(brand.id)}
                  className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider hover:underline"
                  style={{ color: brand.colorDark }}
                >
                  Explore {brand.name.split(' ')[0]} products <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);