import React from 'react';
import { ArrowUpRight, ShoppingCart } from 'lucide-react';
import { ESHOP_URL } from './RfqButton';

interface EshopCtaProps {
  className?: string;
  /** Smaller version for tight spaces */
  compact?: boolean;
}

/**
 * Call to action for the complete product range:
 * copy "Please explore our Eshop" with a clear, high-contrast "Visit our Eshop" button.
 * Light cream panel (same look as the rest of the site) with a solid orange button.
 */
export const EshopCta: React.FC<EshopCtaProps> = ({ className = '', compact = false }) => (
  <div
    className={`relative overflow-hidden rounded-2xl border border-[#F1D9CA] border-l-[6px] border-l-[#D2430F] bg-gradient-to-r from-[#FFF1E8] via-white to-[#FFE6D3] shadow-sm text-[#231815] flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-8 ${
      compact ? 'px-5 py-4' : 'px-6 sm:px-10 py-6 sm:py-8'
    } ${className}`}
  >
    <span aria-hidden="true" className="absolute -right-10 -top-10 w-40 h-40 rounded-full border-[18px] border-[#D2430F]/10 pointer-events-none" />
    <div className="relative flex items-center gap-4 min-w-0">
      <span className="w-12 h-12 shrink-0 rounded-full bg-[#D2430F] flex items-center justify-center">
        <ShoppingCart className="w-6 h-6 text-white" />
      </span>
      <div className="min-w-0">
        <p className="text-lg sm:text-2xl font-semibold leading-tight text-[#231815]">Please explore our Eshop</p>
        <p className="mt-1 text-sm text-[#111111] leading-snug">
          See the complete LAPP, Eaton, Partex and MENNEKES product range and send your requirement online.
        </p>
      </div>
    </div>
    <a
      href={ESHOP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="relative shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-[#D2430F] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-md hover:bg-[#A8340A] transition-colors"
    >
      Visit our Eshop
      <ArrowUpRight className="w-4 h-4" />
    </a>
  </div>
);