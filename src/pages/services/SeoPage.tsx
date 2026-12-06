import { useState } from 'react';
import { BarChart3, Check, Compass, FileSearch, Globe2, Search, ShieldCheck } from 'lucide-react';
import { CtaSection } from '../../components/CtaSection';
import { ServiceHero } from '../../components/ServiceHero';
import { usePageMeta } from '../../hooks/usePageMeta';

const SEO_SERVICES = [
  'Technical SEO',
  'On-Page SEO',
  'Off-Page SEO',
  'Keyword Research',
  'Competitor Analysis',
  'Content Optimization',
  'Website SEO Audits',
  'Local SEO',
  'Link Building Strategy',
  'SEO Performance Monitoring',
];

const SEO_BENEFITS = [
  {
    title: 'Better search visibility',
    description: 'Strengthen how search engines crawl, index, and understand your core pages and service offerings.',
    icon: Search,
  },
  {
    title: 'Relevant organic traffic',
    description: 'Attract visitors actively searching for solutions aligned with your business capabilities.',
    icon: Globe2,
  },
  {
    title: 'Improved website performance',
    description: 'Resolve technical bottlenecks, broken links, slow templates, and structural friction.',
    icon: ShieldCheck,
  },
  {
    title: 'Higher-quality leads',
    description: 'Capture commercial and high-intent search queries with dedicated, clearly structured landing pages.',
    icon: Compass,
  },
  {
    title: 'Sustainable online growth',
    description: 'Build compounding search equity through clean technical foundations and authoritative content.',
    icon: BarChart3,
  },
];

const AUDIT_PILLARS = [
  {
    id: 'technical',
    label: 'Technical Foundation',
    focus: 'Crawlability, XML sitemaps, canonical hygiene, mobile indexing, and page speed optimization.',
    checkpoints: ['Clean URL & canonical structure', 'Core Web Vitals diagnostics', 'Indexation & robots audit'],
  },
  {
    id: 'onpage',
    label: 'Content & On-Page',
    focus: 'Search intent mapping, heading hierarchy, metadata precision, and internal linking.',
    checkpoints: ['Semantic heading architecture', 'Intent-aligned keyword targeting', 'Title & meta optimization'],
  },
  {
    id: 'authority',
    label: 'Local & Authority',
    focus: 'Competitor gap analysis, local search consistency, and ethical authority building.',
    checkpoints: ['Competitor landscape mapping', 'Local business signal alignment', 'Sustainable link strategy'],
  },
] as const;

function SeoBlueprintVisual() {
  const [activePillar, setActivePillar] = useState<'technical' | 'onpage' | 'authority'>('technical');
  const current = AUDIT_PILLARS.find((p) => p.id === activePillar) ?? AUDIT_PILLARS[0];

  return (
    <div className="rounded-3xl bg-[#10162A] border border-white/12 p-6 sm:p-7 shadow-[0_24px_64px_rgba(0,0,0,0.5)]">
      <div className="flex items-center justify-between gap-4 mb-5">
        <div className="flex items-center gap-2.5">
          <FileSearch className="w-5 h-5 text-[#22D3EE]" aria-hidden="true" />
          <span className="font-display text-sm font-semibold text-white">
            Search Optimization Architecture
          </span>
        </div>
        <span className="text-xs text-[#A1A1AA]">Interactive Pillars</span>
      </div>

      {/* Interactive Pillar Tabs */}
      <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#080B18] border border-white/10 mb-5">
        {AUDIT_PILLARS.map((pillar) => (
          <button
            key={pillar.id}
            type="button"
            onClick={() => setActivePillar(pillar.id)}
            className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer truncate ${
              activePillar === pillar.id
                ? 'bg-[#6366F1] text-white'
                : 'text-[#A1A1AA] hover:text-white'
            }`}
          >
            {pillar.label}
          </button>
        ))}
      </div>

      {/* Selected Pillar Details */}
      <div className="rounded-2xl bg-[#080B18] border border-white/10 p-5">
        <h3 className="font-display text-lg font-semibold text-white">
          {current.label}
        </h3>
        <p className="text-sm text-[#A1A1AA] mt-2 leading-relaxed">
          {current.focus}
        </p>

        <div className="mt-5 space-y-2.5">
          {current.checkpoints.map((point) => (
            <div
              key={point}
              className="flex items-center gap-3 rounded-xl bg-[#10162A] border border-white/8 px-4 py-3"
            >
              <Check className="w-4 h-4 text-[#22D3EE] shrink-0" aria-hidden="true" />
              <span className="text-xs sm:text-sm text-white">{point}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SeoPage() {
  usePageMeta({
    title: 'Search Engine Optimization (SEO) – Al Fatimiyah International',
    description:
      'Technical SEO, on-page optimization, keyword research, local SEO, and sustainable organic search strategies by Al Fatimiyah International.',
    path: '/services/seo',
    schemaType: 'Service',
    serviceName: 'Search Engine Optimization (SEO)',
  });

  return (
    <div>
      <ServiceHero
        categoryLabel="Search Engine Optimization"
        headline="Get Found. Get Noticed. Grow Organically."
        description="Our SEO services help businesses improve their search engine visibility, attract relevant organic traffic, and generate sustainable online growth."
        ctaLabel="Improve Your Search Visibility"
        visual={<SeoBlueprintVisual />}
      />

      {/* Our SEO Services */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#22D3EE] mb-3">
              Comprehensive Search Strategy
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Our SEO Services
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {SEO_SERVICES.map((item, idx) => (
              <div
                key={item}
                className="futuristic-border rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <span className="font-mono text-xs text-[#22D3EE] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-base font-semibold text-white">
                  {item}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 lg:py-24 bg-[#0B0F20]/70 border-y border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#D4A843] mb-3">
              Organic Growth Outcomes
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Benefits of Strategic SEO
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SEO_BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={benefit.title}
                  className="rounded-2xl bg-[#10162A] border border-white/10 p-7"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#6366F1]/15 border border-[#6366F1]/30 flex items-center justify-center text-[#22D3EE] mb-5">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-[#A1A1AA] leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaSection
        headline="Ready to Strengthen Your Organic Search Presence?"
        description="Request a technical SEO review and roadmap tailored to your industry, website structure, and growth goals."
        buttonLabel="Improve Your Search Visibility"
      />
    </div>
  );
}
