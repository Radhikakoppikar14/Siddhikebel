import React from 'react';

/**
 * "Visit our Eshop" button (used in the top navbar, the mobile menu and the footer).
 * Opens the Eshop in a new tab. It is a real link (not a script call), so it also works
 * with pop-up blockers and on phones, and the address can be tested by simply clicking it.
 * The file keeps its old name so existing imports keep working.
 */
export const ESHOP_URL = 'https://siddhikabelcorp-hdhr.vercel.app/';
/** Old name kept so nothing else breaks */
export const RFQ_SITE_URL = ESHOP_URL;

interface RfqButtonProps {
  className?: string;
  onAfterClick?: () => void;
  /** Button text; defaults to the approved copy */
  label?: string;
}

export const RfqButton: React.FC<RfqButtonProps> = ({ className = '', onAfterClick, label = 'Visit our Eshop' }) => (
  <a
    href={ESHOP_URL}
    target="_blank"
    rel="noopener noreferrer"
    onClick={() => onAfterClick?.()}
    className={`inline-flex items-center justify-center whitespace-nowrap font-semibold cursor-pointer bg-[#D2430F] hover:bg-[#A8340A] text-white transition-colors ${className}`}
  >
    {label}
  </a>
);