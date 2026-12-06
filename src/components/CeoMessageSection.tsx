import { ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../utilities/servicesData';
import { Button } from './Button';
import { CeoPortrait } from './CeoPortrait';

interface CeoMessageSectionProps {
  variant?: 'preview' | 'full';
}

export function CeoMessageSection({ variant = 'preview' }: CeoMessageSectionProps) {
  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#10162A]/90 border border-white/10 p-6 sm:p-10 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* CEO Photograph */}
            <div className="lg:col-span-5 flex">
              <CeoPortrait
                className="w-full min-h-[380px] lg:min-h-full aspect-[4/5] lg:aspect-auto"
                priority={variant === 'full'}
              />
            </div>

            {/* CEO Message Content */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-sm font-medium text-[#D4A843] mb-3">
                Leadership Perspective
              </p>

              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
                {variant === 'preview'
                  ? 'A Vision for Innovation. A Commitment to Excellence.'
                  : 'A Message from Our CEO'}
              </h2>

              {variant === 'preview' ? (
                <div className="mt-6 space-y-4 text-base text-[#A1A1AA] leading-relaxed">
                  <p>
                    At Al Fatimiyah International, we believe technology is more than just a tool; it is a powerful driver of business transformation and long-term growth.
                  </p>
                  <p>
                    Our focus is helping organizations navigate the evolving digital landscape with confidence—combining modern web engineering, search intelligence, custom software, and practical artificial intelligence built around measurable client goals.
                  </p>
                </div>
              ) : (
                <blockquote className="mt-6 space-y-4 text-base text-[#D4D4D8] leading-relaxed">
                  <p>
                    “At Al Fatimiyah International, we believe technology is more than just a tool; it is a powerful driver of business transformation and growth.
                  </p>
                  <p>
                    Our vision is to help businesses navigate the evolving digital landscape with confidence by providing innovative, reliable, and customized technology solutions.
                  </p>
                  <p>
                    Whether it is building a strong digital presence, improving online visibility, developing intelligent software, or leveraging artificial intelligence, our commitment remains the same: understanding our clients’ goals and delivering solutions that create real value.
                  </p>
                  <p>
                    We believe in building lasting partnerships through trust, innovation, and excellence. Together, we can turn ideas into opportunities and challenges into possibilities.
                  </p>
                  <p>
                    Thank you for considering Al Fatimiyah International as your technology partner.
                  </p>
                  <p className="text-white font-medium">
                    Let’s innovate, grow, and build the future together.”
                  </p>
                </blockquote>
              )}

              <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <p className="font-display text-lg font-semibold text-white">
                    {COMPANY_INFO.ceoName}
                  </p>
                  <p className="text-sm text-[#A1A1AA]">
                    {COMPANY_INFO.ceoDesignation} · {COMPANY_INFO.name}
                  </p>
                </div>

                {variant === 'preview' && (
                  <Button to="/about" variant="outline" size="md">
                    <span>Read Full Message</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
