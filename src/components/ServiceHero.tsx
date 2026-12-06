import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from './Button';

interface ServiceHeroProps {
  categoryLabel: string;
  headline: string;
  description: string;
  ctaLabel: string;
  visual: ReactNode;
}

export function ServiceHero({
  categoryLabel,
  headline,
  description,
  ctaLabel,
  visual,
}: ServiceHeroProps) {
  return (
    <section className="relative overflow-hidden bg-neural-grid border-b border-white/8 py-14 sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[#080B18]/45 to-[#080B18]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-[#A1A1AA] mb-5">
              <Link to="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#22D3EE] font-medium">{categoryLabel}</span>
            </nav>

            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.09] max-w-xl">
              {headline}
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#A1A1AA] leading-relaxed max-w-xl">
              {description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button to="/contact" variant="primary" size="lg">
                <span>{ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              <Button to="/about" variant="secondary" size="lg">
                About Our Approach
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">{visual}</div>
        </div>
      </div>
    </section>
  );
}
