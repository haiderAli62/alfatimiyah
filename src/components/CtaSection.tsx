import { ArrowRight } from 'lucide-react';
import { Button } from './Button';

interface CtaSectionProps {
  headline: string;
  description: string;
  buttonLabel: string;
  to?: string;
}

export function CtaSection({
  headline,
  description,
  buttonLabel,
  to = '/contact',
}: CtaSectionProps) {
  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#10162A] border border-[#6366F1]/25 px-6 py-14 sm:px-12 sm:py-16 lg:px-16 text-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] h-[240px] rounded-full bg-gradient-to-r from-[#6366F1]/25 via-[#3B82F6]/20 to-[#22D3EE]/20 blur-3xl"
          />
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
              {headline}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
              {description}
            </p>
            <div className="mt-8 flex justify-center">
              <Button to={to} variant="primary" size="lg">
                <span>{buttonLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
