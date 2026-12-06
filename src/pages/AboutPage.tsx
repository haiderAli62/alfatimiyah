import { Award, Compass, Eye, HeartHandshake, Lightbulb, RefreshCw, Shield, Users } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { CeoMessageSection } from '../components/CeoMessageSection';
import { CtaSection } from '../components/CtaSection';
import { usePageMeta } from '../hooks/usePageMeta';

const CORE_VALUES = [
  {
    title: 'Innovation',
    description:
      'Exploring emerging web, software, search, and AI technologies to build forward-looking solutions.',
    icon: Lightbulb,
  },
  {
    title: 'Integrity',
    description:
      'Communicating transparently, setting realistic expectations, and honoring every commitment.',
    icon: Shield,
  },
  {
    title: 'Excellence',
    description:
      'Maintaining high standards across interface design, code architecture, security, and usability.',
    icon: Award,
  },
  {
    title: 'Customer Success',
    description:
      'Aligning every deliverable with tangible operational efficiency and business growth objectives.',
    icon: HeartHandshake,
  },
  {
    title: 'Collaboration',
    description:
      'Partnering closely with founders, marketing teams, and leadership throughout every milestone.',
    icon: Users,
  },
  {
    title: 'Continuous Improvement',
    description:
      'Refining systems, workflows, and digital performance continuously as markets and tools evolve.',
    icon: RefreshCw,
  },
];

const AUDIENCE_SEGMENTS = [
  'Startups',
  'Small and medium-sized businesses',
  'Enterprises',
  'E-commerce businesses',
  'International organizations',
  'Businesses looking for digital transformation',
  'Companies interested in AI-powered automation',
];

export function AboutPage() {
  usePageMeta({
    title: 'About Us – Al Fatimiyah International',
    description:
      'Learn about Al Fatimiyah International, our mission, vision, core values, and leadership message from CEO Syed Hasnain Haider Shah.',
    path: '/about',
    schemaType: 'AboutPage',
  });

  return (
    <div>
      {/* Introduction Hero */}
      <section className="relative overflow-hidden bg-neural-grid border-b border-white/8 py-16 sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[#080B18]/50 to-[#080B18]"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5 text-sm text-[#A1A1AA] mb-5">
                <span className="text-[#22D3EE] font-medium">About Us</span>
                <span aria-hidden="true">·</span>
                <span>Al Fatimiyah International</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.1] max-w-3xl">
                Building the Future Through Digital Innovation.
              </h1>

              <div className="mt-6 space-y-4 text-base sm:text-lg text-[#A1A1AA] leading-relaxed max-w-2xl">
                <p>
                  At Al Fatimiyah International, we believe technology has the power to transform businesses and create new opportunities.
                </p>
                <p>
                  We help organizations navigate the evolving digital landscape through innovative websites, intelligent software, strategic digital marketing, and AI-powered solutions.
                </p>
                <p>
                  Our focus is on understanding business challenges and delivering practical, scalable solutions that create lasting value.
                </p>
              </div>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="rounded-3xl bg-[#10162A] border border-white/12 p-8 flex flex-col items-center text-center w-full max-w-sm">
                <BrandLogo size="lg" className="mb-5" />
                <p className="font-display text-lg font-semibold text-white">
                  Al Fatimiyah International
                </p>
                <p className="text-sm text-[#A1A1AA] mt-2 leading-relaxed">
                  IT Services, Software Development, Digital Marketing &amp; Artificial Intelligence
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="futuristic-border rounded-3xl p-8 sm:p-10">
              <div className="w-12 h-12 rounded-xl bg-[#6366F1]/18 border border-[#6366F1]/35 flex items-center justify-center text-[#22D3EE] mb-6">
                <Compass className="w-6 h-6" aria-hidden="true" />
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-4">
                Our Mission
              </h2>
              <p className="text-base text-[#A1A1AA] leading-relaxed">
                To empower businesses with innovative, reliable, and scalable technology solutions that simplify operations, strengthen digital presence, and create meaningful growth opportunities.
              </p>
            </div>

            <div className="futuristic-border rounded-3xl p-8 sm:p-10">
              <div className="w-12 h-12 rounded-xl bg-[#D4A843]/15 border border-[#D4A843]/35 flex items-center justify-center text-[#D4A843] mb-6">
                <Eye className="w-6 h-6" aria-hidden="true" />
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-4">
                Our Vision
              </h2>
              <p className="text-base text-[#A1A1AA] leading-relaxed">
                To become a trusted international technology partner, recognized for delivering innovative digital experiences and intelligent business solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 lg:py-24 bg-[#0B0F20]/70 border-y border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#22D3EE] mb-3">
              Guiding Principles
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Our Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_VALUES.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="rounded-2xl bg-[#10162A] border border-white/10 p-7"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#6366F1]/15 border border-[#6366F1]/30 flex items-center justify-center text-[#22D3EE] mb-5">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-[#A1A1AA] leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full CEO Message */}
      <CeoMessageSection variant="full" />

      {/* Who We Serve */}
      <section className="py-16 lg:py-20 border-t border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-medium text-[#D4A843] mb-3">
              Who We Work With
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white">
              Built for Modern Organizations
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {AUDIENCE_SEGMENTS.map((segment, index) => (
              <div
                key={segment}
                className="rounded-xl bg-[#10162A]/80 border border-white/10 px-5 py-4 flex items-center gap-3"
              >
                <span className="font-mono text-xs text-[#22D3EE] tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="text-sm font-medium text-white">{segment}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaSection
        headline="Partner With Al Fatimiyah International."
        description="Share your technology, marketing, or AI goals with our team and let's map out the right solution for your organization."
        buttonLabel="Start a Conversation"
      />
    </div>
  );
}
