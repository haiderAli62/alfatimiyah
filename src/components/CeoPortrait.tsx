import { useState } from 'react';
import { User } from 'lucide-react';
import { COMPANY_INFO } from '../utilities/servicesData';

interface CeoPortraitProps {
  className?: string;
  priority?: boolean;
}

export function CeoPortrait({ className = '', priority = false }: CeoPortraitProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-[#10162A] border border-white/12 shadow-[0_20px_60px_rgba(8,11,24,0.75)] ${className}`}
    >
      {/* Subtle perimeter accent glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-[#D4A843]/25 z-10"
      />

      {!hasError ? (
        <img
          src={COMPANY_INFO.ceoImagePath}
          alt={`${COMPANY_INFO.ceoName}, ${COMPANY_INFO.ceoDesignation} of ${COMPANY_INFO.name}`}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setHasError(true)}
          className="w-full h-full object-cover object-top block"
        />
      ) : (
        <div className="w-full h-full min-h-[320px] flex flex-col items-center justify-center bg-gradient-to-br from-[#10162A] to-[#080B18] p-8 text-center">
          <User className="w-12 h-12 text-[#D4A843] mb-3" />
          <p className="font-display font-semibold text-white">{COMPANY_INFO.ceoName}</p>
          <p className="text-sm text-[#A1A1AA]">{COMPANY_INFO.ceoDesignation}</p>
        </div>
      )}

      {/* Measured contrast scrim at bottom for overlaid caption */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080B18]/95 via-[#080B18]/50 to-transparent z-10"
      />

      <div className="absolute inset-x-0 bottom-0 p-5 z-20">
        <p className="font-display text-lg font-semibold text-white leading-tight">
          {COMPANY_INFO.ceoName}
        </p>
        <p className="text-xs text-[#D4A843] font-medium mt-0.5 tracking-wide">
          {COMPANY_INFO.ceoDesignation} · {COMPANY_INFO.name}
        </p>
      </div>
    </div>
  );
}
