import React, { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ChevronRight, Package, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { BRANDS_DATA, PRODUCTS_CATALOG } from '../data/siddhiData';
import { getIndustriesForBrand } from '../data/industries';
import { brandPath, productPath } from '../data/paths';
import { ESHOP_URL } from '../components/RfqButton';
import { EshopCta } from '../components/EshopCta';
import { PRODUCT_POINTS } from '../data/productPoints';

interface ProductPageProps {
  /** Set by the /product_<id>.html routes */
  productId?: string;
  onGoToContact: (subject?: string) => void;
}

/** Splits a description into short sentences so they can be shown as a "key points" list. */
const toPoints = (text: string): string[] =>
  text
    .split(/(?<=[.!?])\s+(?=[A-Z0-9Ö])/)
    .map((t) => t.trim())
    .filter((t) => t.length > 0);

export const ProductPage: React.FC<ProductPageProps> = ({ productId: productIdProp, onGoToContact }) => {
  const params = useParams<{ productId: string }>();
  const productId = productIdProp ?? params.productId;
  const [imgFailed, setImgFailed] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  // The title band is frozen right under the site header while the page scrolls
  const [navH, setNavH] = useState(0);
  useEffect(() => {
    const measure = () => {
      const nav = document.querySelector('header') as HTMLElement | null;
      setNavH(nav ? nav.offsetHeight : 0);
    };
    measure();
    window.addEventListener('resize', measure);
    const t = window.setTimeout(measure, 400);
    return () => {
      window.removeEventListener('resize', measure);
      window.clearTimeout(t);
    };
  }, []);

  const product = PRODUCTS_CATALOG.find((p) => p.id === productId);
  if (!product) return <Navigate to="/products.html" replace />;
  const brand = BRANDS_DATA.find((b) => b.id === product.brandId);
  if (!brand) return <Navigate to="/products.html" replace />;

  const related = PRODUCTS_CATALOG.filter((p) => p.brandId === brand.id && p.id !== product.id);
  const applications = getIndustriesForBrand(brand.id).map((i) => i.name);
  const norm = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const shortNorm = norm(product.shortDesc ?? '');
  // Do not repeat the intro sentence as a bullet
  const points = PRODUCT_POINTS[product.id] ?? toPoints(product.details).filter((t) => {
    const n = norm(t);
    return n !== shortNorm && !(shortNorm && shortNorm.includes(n));
  });
  const overview: { label: string; value: string }[] = [
    { label: 'Brand', value: brand.name },
    { label: 'Product group', value: product.category },
    ...(product.code ? [{ label: 'Series / code', value: product.code }] : []),
    { label: 'Origin', value: brand.origin },
    { label: 'Supplied by', value: 'Siddhi Kabel Corporation Pvt. Ltd., authorised stockist' },
  ];

  return (
    <div className="bg-white text-[#231815]" data-no-section-scroll>
      {/* Breadcrumb + title band (original layout) */}
      <div className="sticky z-30 border-b-4 bg-[#FFF1E8] shadow-sm" style={{ borderColor: brand.color, top: navH }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3">
          <nav className="flex flex-wrap sm:flex-nowrap items-center gap-x-1.5 gap-y-0.5 text-[13px] sm:text-sm text-[#111111] sm:whitespace-nowrap sm:overflow-hidden" aria-label="Breadcrumb">
            <Link to="/index.html" className="hover:underline">Home</Link>
            <ChevronRight className="w-3 h-3 shrink-0" />
            <Link to="/products.html" className="hover:underline">Products</Link>
            <ChevronRight className="w-3 h-3 shrink-0" />
            <Link to={brandPath(brand.id)} className="hover:underline">{brand.name}</Link>
            <ChevronRight className="w-3 h-3 shrink-0" />
            <span className="font-semibold sm:truncate">{product.name}</span>
          </nav>
          <div className="mt-2 flex items-center gap-3 sm:gap-4">
            <Link to={brandPath(brand.id)} className="inline-flex items-center justify-center bg-white rounded-md shadow-sm border border-[#F1D9CA] shrink-0 w-24 h-9 sm:w-36 sm:h-12 px-3 py-1.5" aria-label={`${brand.name} products`}>
              {logoFailed ? (
                <span className="text-sm font-bold">{brand.name}</span>
              ) : (
                <img src={brand.logo} alt={`${brand.name} logo`} onError={() => setLogoFailed(true)} className="no-zoom max-h-full max-w-full object-contain" />
              )}
            </Link>
            <h1 className="product-title min-w-0 sm:truncate">{product.name}</h1>
          </div>
        </div>
      </div>

      {/* Image + summary + calls to action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-10 grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        <div
          className="rounded-2xl bg-white overflow-hidden flex items-center justify-center min-h-[220px] sm:min-h-[280px] lg:min-h-[300px]"
          style={{ border: `1px solid ${brand.color}55`, borderBottom: `5px solid ${brand.color}` }}
        >
          {!product.image || imgFailed ? (
            <div className="w-full h-full min-h-[220px] sm:min-h-[280px] lg:min-h-[300px] flex flex-col items-center justify-center gap-2 px-4 text-center" style={{ backgroundColor: brand.colorTint }}>
              <Package className="w-14 h-14" style={{ color: brand.color }} strokeWidth={1.5} />
              <span className="text-sm font-semibold tracking-wide uppercase" style={{ color: brand.colorDark }}>{product.category}</span>
            </div>
          ) : (
            <img
              src={product.image}
              alt={product.name}
              decoding="async"
              onError={() => setImgFailed(true)}
              style={product.imageZoom ? { transform: `scale(${product.imageZoom})` } : undefined}
              className="no-zoom w-full h-full max-h-[300px] sm:max-h-[320px] object-contain p-4"
            />
          )}
        </div>

        <div>
          <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full border" style={{ color: brand.colorDark, borderColor: `${brand.color}66`, background: brand.colorTint }}>
            {product.category}
          </span>
          <p className="mt-4 text-base sm:text-lg text-[#111111] leading-relaxed">{product.shortDesc}</p>

          {points.length > 0 && (
            <ul className="mt-5 space-y-2.5">
              {points.map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-sm sm:text-base text-[#111111] leading-relaxed">
                  <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0" style={{ color: brand.color }} />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => onGoToContact(product.name)}
              className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-md cursor-pointer transition-[filter] hover:brightness-110"
              style={{ background: brand.colorDark }}
            >
              Enquire for this product <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={ESHOP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[#A8340A] bg-white border-2 border-[#D2430F] hover:bg-[#FFF1E8] transition-colors"
            >
              Visit our Eshop <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Technical overview */}
      <section className="border-t border-[#F1D9CA] bg-[#FFFAF6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-10 grid lg:grid-cols-2 gap-8 lg:gap-12">
          <div>
            <h2 style={{ color: brand.colorDark }}>Technical overview</h2>
            <dl className="mt-4 rounded-xl border border-[#F1D9CA] bg-white divide-y divide-[#F1D9CA] overflow-hidden">
              {[...product.specifications, ...overview].map((row) => (
                <div key={row.label + row.value} className="grid grid-cols-[9rem_1fr] sm:grid-cols-[12rem_1fr] gap-3 px-4 py-3 text-sm">
                  <dt className="font-semibold text-[#111111]">{row.label}</dt>
                  <dd className="text-[#111111]">{row.value}</dd>
                </div>
              ))}
            </dl>
            {product.standards.length > 0 && (
              <div className="mt-4">
                <h3 className="text-sm uppercase tracking-wider text-[#111111]">Standards and approvals</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.standards.map((st) => (
                    <span key={st} className="px-3 py-1 text-xs font-semibold rounded-md bg-white border border-[#F1D9CA] text-[#111111]">{st}</span>
                  ))}
                </div>
              </div>
            )}
            <p className="mt-4 text-sm text-[#111111] leading-relaxed">
              Need the full datasheet, part numbers or a quotation? Send an enquiry and our team will share the exact specifications for your application.
            </p>
          </div>

          <div>
            {applications.length > 0 && (
              <>
                <h2 style={{ color: brand.colorDark }}>Typical applications</h2>
                <ul className="mt-4 grid sm:grid-cols-2 gap-2.5">
                  {applications.map((a) => (
                    <li key={a} className="flex items-center gap-2.5 rounded-lg border bg-white px-3.5 py-3 text-sm font-medium text-[#111111]" style={{ borderColor: `${brand.color}44` }}>
                      <span className="w-2 h-2 rounded-full shrink-0" style={{ background: brand.color }} />
                      {a}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Other products from the same brand */}
      {related.length > 0 && (
        <section className="border-t border-[#F1D9CA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-10">
            <h2>More from {brand.name}</h2>
            <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {related.map((p) => (
                <li key={p.id}>
                  <Link
                    to={productPath(p.id)}
                    className="group flex items-center justify-between gap-3 rounded-lg border border-[#F1D9CA] bg-white px-4 py-3 text-sm font-semibold hover:shadow-md transition-shadow"
                    style={{ borderLeft: `4px solid ${brand.color}` }}
                  >
                    <span>{p.name}</span>
                    <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" style={{ color: brand.colorDark }} />
                  </Link>
                </li>
              ))}
            </ul>
            <EshopCta className="mt-8" />
          </div>
        </section>
      )}
    </div>
  );
};