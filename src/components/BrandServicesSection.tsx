import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ZoomIn, X, Sparkles, ChevronRight } from 'lucide-react';
import { BRANDS_DATA, PRODUCTS_CATALOG } from '../data/siddhiData';
import { brandPath } from '../data/paths';
import { useFitHeight } from '../hooks/useFitHeight';
import { EshopCta } from './EshopCta';

interface BrandCategory {
  label: string;
  /** id of the product card on the brand's listing page (/products/<brand>#<productId>) */
  productId: string;
  /** optional small tags shown under the label */
  tags?: string[];
}

interface BrandBlock {
  brandId: string;
  /** Heading shown beside the logo, e.g. "LAPP" */
  title: string;
  /** Sub heading shown beside the logo, e.g. "Cables & Wiring Solutions" */
  subtitle: string;
  categories: BrandCategory[];
}

// Content for each brand section (client brief). Description, logo and photo come from BRANDS_DATA.
const BLOCKS: BrandBlock[] = [
  {
    brandId: 'lapp',
    title: 'LAPP',
    subtitle: 'Cables & Wiring Solutions',
    categories: [
      { label: 'Power & Control Cables', productId: 'lapp-power-control' },
      { label: 'Data and Communication Cables', productId: 'lapp-data-communication' },
      { label: 'Control Cabinet Single Core', productId: 'lapp-control-cabinet' },
      { label: 'Cable Glands & Counter Nuts', productId: 'lapp-glands' },
      { label: 'Rill, Conduit & Klick', productId: 'lapp-conduit' },
      { label: 'Domestic / House Wiring', productId: 'lapp-domestic' },
    ],
  },
  {
    brandId: 'eaton',
    title: 'EATON',
    subtitle: 'Switchgear & Control',
    categories: [
      { label: 'Contacts and Relays', productId: 'eaton-contactors' },
      { label: 'MCCB', productId: 'eaton-mccb' },
      { label: 'MCB', productId: 'eaton-mcb' },
      { label: 'MPCB', productId: 'eaton-pkz' },
      { label: 'ACB', productId: 'eaton-acb' },
      { label: 'VCB', productId: 'eaton-vcb' },
      { label: 'Bussmann Fuses', productId: 'eaton-bussmann' },
      { label: 'UPS – Single Phase / Three Phase', productId: 'eaton-ups' },
    ],
  },
  {
    brandId: 'partex',
    title: 'PARTEX',
    subtitle: 'Identification & Marking Systems',
    categories: [
      { label: 'Marking Machines', productId: 'partex-machines' },
      { label: 'Labels', productId: 'partex-labels' },
      { label: 'Cable Ties and Tools', productId: 'partex-ties' },
      { label: 'Accessories', productId: 'partex-profile', tags: ['CAS', 'MD / MDH', 'PLD'] },
    ],
  },
  {
    brandId: 'mennekes',
    title: 'MENNEKES',
    subtitle: 'Industrial Power Connections',
    categories: [
      { label: 'CEE Panel Mounted Receptacles', productId: 'mennekes-receptacles' },
      { label: 'CEE Plugs', productId: 'mennekes-plugs' },
      { label: 'CEE Plugs and Connectors', productId: 'mennekes-connectors' },
      { label: 'CEE Receptacles – Fused, Switched and Interlocked', productId: 'mennekes-interlocked' },
      { label: 'CEE Panel Mounted Inlets', productId: 'mennekes-inlets' },
    ],
  },
];

// Thumbnail strip under each brand photo (revision manual 3.2 and 4.1).
// LAPP shows all six core lines; EATON shows MCCB, Bussmann fuses and UPS.
const THUMB_IDS: Record<string, string[]> = {
  lapp: ['lapp-power-control', 'lapp-data-communication', 'lapp-control-cabinet', 'lapp-glands', 'lapp-conduit', 'lapp-domestic'],
  eaton: ['eaton-mccb', 'eaton-bussmann', 'eaton-ups'],
};
// Dedicated thumbnail photos (public/images/lapp/gallery and public/images/eaton/gallery).
const THUMB_IMG: Record<string, string> = {
  'lapp-power-control': '/images/lapp/gallery/oelflex.jpg',
  'lapp-data-communication': '/images/lapp/gallery/unitronic.jpg',
  'lapp-control-cabinet': '/images/lapp/gallery/uniplus.jpg',
  'lapp-glands': '/images/lapp/gallery/skintop.jpg',
  'lapp-conduit': '/images/lapp/gallery/silvyn.jpg',
  'lapp-domestic': '/images/lapp/gallery/infra.jpg',
  'eaton-mccb': '/images/eaton/gallery/mccb.png',
  'eaton-bussmann': '/images/eaton/gallery/bussmann.png',
  'eaton-ups': '/images/eaton/gallery/ups.png',
};
const THUMB_CONTAIN = new Set<string>();

// Product line names shown as tooltips on the LAPP thumbnails
const THUMB_TITLES: Record<string, string> = {
  'lapp-power-control': 'ÖLFLEX®',
  'lapp-data-communication': 'UNITRONIC®',
  'lapp-control-cabinet': 'UNIPLUS',
  'lapp-glands': 'SKINTOP®',
  'lapp-conduit': 'SILVYN®',
  'lapp-domestic': 'ÖLFLEX® / UNIPLUS INFRA',
};

// Brand colour themes: LAPP orange, EATON blue, PARTEX green, MENNEKES red
const THEME: Record<string, { bar: string; dark: string; tint: string }> = {
  lapp: { bar: '#EA580C', dark: '#9A3412', tint: '#FFF3EA' },
  eaton: { bar: '#1D5FD0', dark: '#1740A0', tint: '#EAF2FF' },
  partex: { bar: '#16A34A', dark: '#166534', tint: '#ECFDF3' },
  mennekes: { bar: '#DC2626', dark: '#991B1B', tint: '#FEECEC' },
};

/** Logo on a white chip; falls back to the brand name if the file is missing. */
const LogoChip: React.FC<{ src: string; name: string }> = ({ src, name }) => {
  const [failed, setFailed] = useState(false);
  return (
    <div className="shrink-0 flex items-center justify-center bg-white rounded-md shadow-md w-28 sm:w-36 h-12 sm:h-14 px-3 py-1.5">
      {failed ? (
        <span className="text-sm font-bold text-[#231815]">{name}</span>
      ) : (
        <img
          src={src}
          alt={`${name} logo`}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="no-zoom max-h-full max-w-full w-auto h-auto object-contain"
        />
      )}
    </div>
  );
};

/** Small product photo; hidden if the file is missing so no broken image shows. */
const Thumb: React.FC<{ src: string; alt: string; to: string; contain?: boolean }> = ({ src, alt, to, contain }) => {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <Link
      to={to}
      aria-label={alt}
      title={alt}
      className="block w-full aspect-[4/3] rounded-lg overflow-hidden bg-white border border-white/70 shadow-md hover:scale-[1.04] transition-transform"
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className={`no-zoom w-full h-full ${contain ? 'object-contain p-1' : 'object-cover'}`}
      />
    </Link>
  );
};

interface Props {
  onOpenRfq: (productName?: string) => void;
  /** Optional content that follows the brands (e.g. 'Why LAPP, Eaton and Partex'). It slides over Mennekes together with the Eshop strip. */
  children?: React.ReactNode;
}

export const BrandServicesSection: React.FC<Props> = ({ onOpenRfq, children }) => {
  const [photo, setPhoto] = useState<{ src: string; title: string } | null>(null);

  // Each brand is its own full-screen section on laptops/desktops (one view each): LAPP -> Eaton -> Partex -> Mennekes.
  // SectionScroll glides from one to the next on scroll; touch screens use CSS scroll-snap (see .brand-snap in index.css).
  const fitH = useFitHeight(false);

  // Stacked "pinned card" scrolling (laptops/desktops): each brand freezes under the header, and the next brand
  // slides up and covers it like a deck of cards. While it is being covered, the card underneath shrinks and dims a little.
  const stackRef = useRef<HTMLDivElement>(null);
  const [headerH, setHeaderH] = useState(0);
  const [vh, setVh] = useState(() => (typeof window === 'undefined' ? 800 : window.innerHeight));
  // Real height each card needs (so a card taller than the screen is never clipped)
  const [needH, setNeedH] = useState<number[]>([]);
  const stacked = fitH !== undefined;
  // With following content, the Eshop strip + that content slide over Mennekes like the other brand cards do.
  const hasCover = stacked && !!children;

  useEffect(() => {
    const measure = () => {
      const header = document.querySelector('header') as HTMLElement | null;
      setHeaderH(header ? header.offsetHeight : 0);
      setVh(window.innerHeight);
    };
    measure();
    window.addEventListener('resize', measure);
    const t = window.setTimeout(measure, 400);
    return () => {
      window.removeEventListener('resize', measure);
      window.clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack || !stacked) return;
    const cards = Array.from(stack.querySelectorAll<HTMLElement>('[data-stack-card]'));
    const measure = () => {
      setNeedH(
        cards.map((card) => {
          const body = card.querySelector<HTMLElement>('[data-stack-body]');
          const cs = getComputedStyle(card);
          return (body ? body.scrollHeight : 0) + parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
        }),
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    cards.forEach((c) => {
      const body = c.querySelector<HTMLElement>('[data-stack-body]');
      if (body) ro.observe(body);
      const art = c.querySelector<HTMLElement>('article');
      if (art) ro.observe(art);
    });
    return () => ro.disconnect();
  }, [stacked, fitH]);

  // Every card shares the height of the tallest one, capped to the space under the header so a brand always fits ONE view.
  // If a card's content is taller than that space (short laptop screens), the content is scaled down just enough to fit.
  const avail = Math.max(300, vh - headerH);
  const maxNeed = needH.length ? Math.max(...needH) : 0;
  // Each card fills the whole view under the header (its image and text stretch to fit), so no empty space is left around it.
  const cardHeight = (_i: number) => avail;
  const pinTop = (_i: number) => headerH;
  const fit = maxNeed > avail + 2 ? avail / maxNeed : 1;
  // Hold: each brand stays completely visible and frozen for this much extra scrolling (about 2-3 seconds of normal wheel
  // scrolling) before the next brand starts to slide over it.
  const HOLD_PX = Math.round(avail * 0.8);

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack || !stacked) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cards = Array.from(stack.querySelectorAll<HTMLElement>('[data-stack-card]'));
    const cover = stack.querySelector<HTMLElement>('[data-stack-cover]');
    const bodies = cards.map((c) => c.querySelector<HTMLElement>('[data-stack-body]'));
    let raf = 0;

    const update = () => {
      raf = 0;
      cards.forEach((card, i) => {
        const body = bodies[i];
        const next = cards[i + 1] ?? cover;
        if (!body) return;
        if (!next || reduce) {
          body.style.transform = fit < 1 ? `scale(${fit})` : '';
          body.style.filter = '';
          return;
        }
        // 0 while the next card is still below, 1 once it fully covers this one
        const dist = next.getBoundingClientRect().top - pinTop(i);
        const p = Math.min(1, Math.max(0, 1 - dist / cardHeight(i)));
        // the covered card clearly shrinks and darkens as the next brand slides over it
        const sc = fit * (1 - 0.1 * p);
        body.style.transform = sc < 1 ? `scale(${sc})` : '';
        body.style.filter = p > 0 ? `brightness(${1 - 0.45 * p})` : '';
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [stacked, hasCover, fitH, headerH, vh, needH, fit]);

  // Cards share ONE sticky containing block with the cover when there is following content; otherwise they get their own wrapper
  // so the compact Eshop strip never overlaps Mennekes.
  const PinsWrap: React.ElementType = hasCover ? React.Fragment : 'div';
  const pinsProps = hasCover ? {} : { 'data-card-pins': '', className: 'bg-white', style: { display: 'flow-root' } };

  return (
    <>
      <div ref={stackRef} data-card-stack className="bg-white" style={{ display: 'flow-root' }}>
      {/* Section heading: scrolls away normally, then the first brand card pins */}
      <div id="services" className="scroll-mt-20 bg-white px-4 sm:px-8 pt-6 sm:pt-8 pb-4">
        <div className="max-w-7xl mx-auto w-full">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-6 mb-4 lg:mb-[clamp(0.4rem,1.6vh,1.25rem)]">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest uppercase text-[#111111] mb-2 lg:mb-[clamp(0.2rem,0.8vh,0.5rem)] px-3 py-1 rounded-full bg-[#FFF1E8] border border-[#F1D9CA]">
                      <Sparkles className="w-3.5 h-3.5 text-[#D2430F]" />
                      Engineering Capabilities
                    </div>
                    <h2 className="text-3xl sm:text-5xl text-[#231815] font-editorial tracking-tight">
                      Services For Industries
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base text-[#111111] max-w-md leading-relaxed">
                    Get benefited with our unique industrial solutions specially designed for Indian
                    industries to enhance electrical performance and safety compliance.
                  </p>
                </div>
        </div>
      </div>
      {/* Pinned brand cards. This wrapper is the sticky containing block, so the cards un-pin right after Mennekes
          and the compact Eshop strip below it never gets overlapped. */}
      <PinsWrap {...pinsProps}>
          {BLOCKS.map((b, i) => {
            const brand = BRANDS_DATA.find((x) => x.id === b.brandId);
            if (!brand) return null;
            const theme = THEME[brand.id];
            const imageLeft = i % 2 === 1;
            const brandName = brand.name;
            const listingUrl = brandPath(brand.id);
            const thumbIds = THUMB_IDS[brand.id];
            const thumbs = thumbIds
              ? thumbIds.map((id) => PRODUCTS_CATALOG.find((p) => p.id === id)).filter((p): p is NonNullable<typeof p> => !!p && !!p.image)
              : PRODUCTS_CATALOG.filter((p) => p.brandId === brand.id && p.image).slice(0, 3);

            return (
              <section
                key={b.brandId}
                data-stack-card
                className={`brand-snap bg-white border-b border-[#F1D9CA] ${stacked ? 'flex flex-col justify-start pt-2 pb-2 rounded-t-2xl shadow-[0_-14px_30px_-10px_rgba(35,24,21,0.3)]' : 'py-5 sm:py-6 lg:py-[clamp(0.5rem,1.8vh,1.5rem)] lg:flex lg:flex-col lg:justify-center'}`}
                style={
                  stacked
                    ? {
                        position: 'sticky',
                        top: pinTop(i),
                        height: cardHeight(i),
                        // hold space after each brand; the Eshop card that follows Mennekes covers it, so no gap is left
                        marginBottom: i === BLOCKS.length - 1 && !hasCover ? 0 : HOLD_PX,
                        zIndex: i + 1,
                        overflow: 'hidden',
                      }
                    : undefined
                }
              >
              <div data-stack-body className={`max-w-7xl mx-auto px-4 sm:px-8 w-full will-change-transform ${stacked ? 'flex-1 min-h-0 flex flex-col' : ''}`} style={{ transformOrigin: 'center top' }}>
              <article
                id={`brand-${brand.id}`}
                className={`flex flex-col bg-white rounded-2xl border overflow-hidden shadow-xs hover:shadow-lg transition-shadow ${stacked ? 'flex-1' : ''}`}
                style={{ borderColor: `${theme.bar}55` }}
              >
                {/* Brand header: logo + name + tagline, in the brand colour */}
                <div
                  className="px-4 sm:px-10 py-4 lg:py-[clamp(0.4rem,1.5vh,1rem)] flex flex-wrap items-center gap-x-5 gap-y-3 text-white"
                  style={{ backgroundColor: theme.bar }}
                >
                  <LogoChip src={brand.logo} name={brand.name} />
                  <div className="min-w-0">
                    <div className="text-xl sm:text-3xl font-bold tracking-wide leading-tight">{b.title}</div>
                    <div className="text-sm sm:text-base font-medium text-white/95">{b.subtitle}</div>
                  </div>
                </div>

                <div className={`grid grid-cols-1 lg:grid-cols-2 ${stacked ? 'flex-1' : ''}`}>
                  {/* Text + categories */}
                  <div className={`p-4 sm:p-10 lg:p-[clamp(0.75rem,2.6vh,2.5rem)] flex flex-col gap-4 sm:gap-5 lg:gap-[clamp(0.5rem,1.8vh,1.25rem)] ${stacked ? 'lg:justify-center' : ''} ${imageLeft ? 'lg:order-2' : ''}`}>
                    <p className="text-sm sm:text-base lg:text-[clamp(0.8rem,1.9vh,1rem)] text-[#111111] leading-relaxed lg:leading-snug">{brand.shortDesc}</p>

                    <div>
                      <h3
                        className="text-[11px] font-semibold uppercase tracking-widest mb-3 lg:mb-[clamp(0.25rem,1vh,0.75rem)]"
                        style={{ color: theme.dark }}
                      >
                        Product categories
                      </h3>
                      <ul className="grid grid-cols-2 gap-2 sm:gap-2.5 lg:gap-[clamp(0.25rem,1vh,0.625rem)]">
                        {b.categories.map((c, n) => (
                          <li key={c.label}>
                            <Link
                              to={`${listingUrl}#${c.productId}`}
                              className="group flex items-start gap-2 sm:gap-3 h-full rounded-xl border px-2.5 sm:px-3.5 py-2 sm:py-3 lg:py-[clamp(0.3rem,1.2vh,0.75rem)] transition-all hover:-translate-y-0.5 hover:shadow-md"
                              style={{ borderColor: `${theme.bar}40`, background: theme.tint }}
                            >
                              <span
                                className="mt-0.5 w-5 h-5 sm:w-6 sm:h-6 shrink-0 rounded-full text-[10px] sm:text-[11px] font-bold text-white flex items-center justify-center"
                                style={{ background: theme.bar }}
                              >
                                {n + 1}
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block text-[13px] sm:text-sm lg:text-[clamp(0.72rem,1.75vh,0.875rem)] font-semibold text-[#231815] leading-snug">
                                  {c.label}
                                </span>
                                {c.tags && (
                                  <span className="mt-1.5 flex flex-wrap gap-1.5">
                                    {c.tags.map((t) => (
                                      <span
                                        key={t}
                                        className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white border"
                                        style={{ color: theme.dark, borderColor: `${theme.bar}55` }}
                                      >
                                        {t}
                                      </span>
                                    ))}
                                  </span>
                                )}
                              </span>
                              <ChevronRight
                                className="hidden sm:block w-4 h-4 mt-0.5 shrink-0 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition"
                                style={{ color: theme.dark }}
                              />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-1 flex items-stretch gap-2 sm:gap-3">
                      <Link
                        to={listingUrl}
                        className="inline-flex flex-1 sm:flex-none items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-6 py-3 lg:py-[clamp(0.45rem,1.5vh,0.75rem)] text-[11px] sm:text-xs font-semibold uppercase tracking-wide sm:tracking-wider text-white rounded-full shadow-sm transition-colors"
                        style={{ background: theme.bar }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = theme.dark; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = theme.bar; }}
                      >
                        Browse Products
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => onOpenRfq(brandName)}
                        className="inline-flex flex-1 sm:flex-none items-center justify-center gap-2 px-3 sm:px-6 py-3 lg:py-[clamp(0.45rem,1.5vh,0.75rem)] text-[11px] sm:text-xs font-semibold uppercase tracking-wide sm:tracking-wider rounded-full border-2 transition-colors cursor-pointer"
                        style={{ color: theme.dark, borderColor: theme.bar }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = theme.tint; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
                      >
                        Enquire for {brandName.split(/[\s-]/)[0]}
                      </button>
                    </div>
                  </div>

                  {/* Product images */}
                  <div
                    className={`relative min-h-[200px] sm:min-h-[260px] lg:min-h-0 ${imageLeft ? 'lg:order-1' : ''}`}
                    style={{ background: theme.tint }}
                  >
                    <Link to={listingUrl} aria-label={`Browse ${brandName} products`} className="absolute inset-0 block">
                      <img
                        src={brand.featuredImg}
                        alt={`${brandName} products`}
                        loading="lazy"
                        decoding="async"
                        className="no-zoom absolute inset-0 w-full h-full object-cover"
                      />
                    </Link>
                    {thumbs.length > 0 && (
                      <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-4 pt-12 bg-gradient-to-t from-black/60 to-transparent pointer-events-none">
                        <div className={`grid ${thumbs.length > 3 ? 'grid-cols-6 gap-1.5 sm:gap-2 max-w-lg' : 'grid-cols-3 gap-3 max-w-md'} pointer-events-auto pr-14`}>
                          {thumbs.map((p) => (
                            <Thumb key={p.id} contain={THUMB_CONTAIN.has(p.id)} src={THUMB_IMG[p.id] ?? (p.image as string)} alt={THUMB_TITLES[p.id] ?? p.name} to={`${listingUrl}#${p.id}`} />
                          ))}
                        </div>
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => setPhoto({ src: brand.featuredImg, title: brandName })}
                      aria-label="View larger photo"
                      title="View larger photo"
                      className="absolute top-4 right-4 z-10 w-11 h-11 flex items-center justify-center rounded-full bg-white/90 hover:bg-white text-[#111111] border border-[#F1D9CA] shadow-md transition-colors cursor-pointer"
                    >
                      <ZoomIn className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </article>
              </div>
              </section>
            );
          })}

      </PinsWrap>

      {/* Complete product-range call to action: 'Please explore our Eshop' + 'Visit our Eshop'.
          A compact strip right after Mennekes (not a full-screen card), so there is no big empty space around it. */}
      <div
        {...(hasCover ? { 'data-stack-cover': '' } : {})}
        className={`relative bg-[#FFFAF6] ${hasCover ? 'rounded-t-2xl shadow-[0_-14px_30px_-10px_rgba(35,24,21,0.3)]' : ''}`}
        style={{ zIndex: BLOCKS.length + 1 }}
      >
        <section className={`bg-[#FFFAF6] border-b border-[#F1D9CA] py-4 sm:py-5 ${hasCover ? 'rounded-t-2xl' : ''}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-8 w-full">
            <EshopCta />
          </div>
        </section>
        {children}
      </div>
      </div>

      {/* Photo lightbox */}
      {photo && (
        <div
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
          onClick={() => setPhoto(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setPhoto(null)}
              aria-label="Close"
              className="fixed top-4 right-4 z-[60] w-11 h-11 flex items-center justify-center rounded-full bg-[#231815] hover:bg-[#D2430F] text-white shadow-lg ring-2 ring-white cursor-pointer transition-colors"
            >
              <X className="w-6 h-6" strokeWidth={2.5} />
            </button>
            <img src={photo.src} alt={photo.title} className="w-full max-h-[80dvh] object-contain" />
          </div>
        </div>
      )}
    </>
  );
};