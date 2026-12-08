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
    className={`relative overflow-hidden rounded-2xl border border-[#F1D9CA] border-l-4 sm:border-l-[6px] border-l-[#D2430F] bg-gradient-to-r from-[#FFF1E8] via-white to-[#FFE6D3] shadow-sm text-[#231815] flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-8 ${
      compact ? 'px-4 sm:px-5 py-3 sm:py-4' : 'px-4 sm:px-10 py-4 sm:py-8'
    } ${className}`}
  >
    <span aria-hidden="true" className="absolute -right-10 -top-10 w-28 h-28 sm:w-40 sm:h-40 rounded-full border-[12px] sm:border-[18px] border-[#D2430F]/10 pointer-events-none" />
    <div className="relative flex items-center gap-3 sm:gap-4 min-w-0">
      <span className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-full bg-[#D2430F] flex items-center justify-center">
        <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
      </span>
      <div className="min-w-0">
        <p className="text-base sm:text-2xl font-semibold leading-tight text-[#231815]">Please explore our Eshop</p>
        <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm text-[#111111] leading-snug">
          See the complete LAPP, Eaton, Partex and MENNEKES product range and send your requirement online.
        </p>
      </div>
    </div>
    <a
      href={ESHOP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="relative shrink-0 w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#D2430F] px-5 sm:px-7 py-3 sm:py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white shadow-md hover:bg-[#A8340A] transition-colors"
    >
      Visit our Eshop
      <ArrowUpRight className="w-4 h-4" />
    </a>
  </div>
);