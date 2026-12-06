import { useState } from 'react';
import { Check, Code2, Laptop, Lock, MonitorSmartphone, Rocket, Smartphone, Zap } from 'lucide-react';
import { CtaSection } from '../../components/CtaSection';
import { ServiceHero } from '../../components/ServiceHero';
import { usePageMeta } from '../../hooks/usePageMeta';

const WEB_SERVICES = [
  'Corporate Website Development',
  'Business Websites',
  'E-commerce Development',
  'Custom Web Applications',
  'Landing Page Development',
  'Responsive Website Design',
  'Website Redesign',
  'Website Maintenance and Support',
  'Website Performance Optimization',
];

const WEB_BENEFITS = [
  {
    title: 'Mobile-friendly experiences',
    description: 'Fluid layouts engineered to look and perform cleanly across desktop monitors, tablets, and smartphones.',
    icon: Smartphone,
  },
  {
    title: 'Fast-loading websites',
    description: 'Lean asset delivery, optimized media, and clean markup focused on responsive Core Web Vitals.',
    icon: Zap,
  },
  {
    title: 'SEO-friendly architecture',
    description: 'Semantic HTML hierarchy, clean URLs, and crawlable page structures built into the foundation.',
    icon: Code2,
  },
  {
    title: 'Secure and scalable development',
    description: 'Hardened configurations, modern frameworks, and maintainable codebases built to grow with your business.',
    icon: Lock,
  },
  {
    title: 'Modern UI/UX',
    description: 'Intentional visual hierarchy, accessible contrast, and clear navigation that guides visitors effortlessly.',
    icon: MonitorSmartphone,
  },
  {
    title: 'Conversion-focused design',
    description: 'Purposeful page flows and clear calls to action structured around business inquiries and customer trust.',
    icon: Rocket,
  },
];

type PreviewMode = 'corporate' | 'ecommerce' | 'webapp';

const PREVIEW_CONTENT: Record<
  PreviewMode,
  { label: string; title: string; subtitle: string; blocks: string[] }
> = {
  corporate: {
    label: 'Corporate',
    title: 'Enterprise Digital Presence',
    subtitle: 'Structured leadership, services, and inquiry funnels built for international trust.',
    blocks: ['Executive Overview', 'Service Architecture', 'Direct Consultation'],
  },
  ecommerce: {
    label: 'E-Commerce',
    title: 'Modern Storefront Experience',
    subtitle: 'Fast product discovery, responsive catalogs, and streamlined checkout flows.',
    blocks: ['Curated Catalog', 'Responsive Cart', 'Secure Checkout'],
  },
  webapp: {
    label: 'Web App',
    title: 'Custom Portal Interface',
    subtitle: 'Role-based dashboards and interactive workflows accessible from any browser.',
    blocks: ['Client Workspace', 'API Data Sync', 'Access Controls'],
  },
};

function ResponsiveDeviceShowcase() {
  const [mode, setMode] = useState<PreviewMode>('corporate');
  const active = PREVIEW_CONTENT[mode];

  return (
    <div className="rounded-3xl bg-[#10162A] border border-white/12 p-5 sm:p-7 shadow-[0_24px_64px_rgba(0,0,0,0.5)]">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <span className="text-xs font-medium text-[#A1A1AA]">
          Desktop &amp; Mobile Responsive Preview
        </span>
        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#080B18] border border-white/10">
          {(['corporate', 'ecommerce', 'webapp'] as PreviewMode[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setMode(key)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                mode === key
                  ? 'bg-[#6366F1] text-white'
                  : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              {PREVIEW_CONTENT[key].label}
            </button>
          ))}
        </div>
      </div>

      {/* Desktop + Mobile Overlapping Frame */}
      <div className="relative pt-2 pb-4">
        {/* Desktop Browser Frame */}
        <div className="rounded-2xl bg-[#080B18] border border-white/12 overflow-hidden">
          <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between bg-[#0B1021]">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            </div>
            <span className="font-mono text-[11px] text-[#A1A1AA]">
              alfatimiyahinternational.com
            </span>
            <Laptop className="w-3.5 h-3.5 text-[#22D3EE]" aria-hidden="true" />
          </div>

          <div className="p-5 sm:p-6 pr-20 sm:pr-32">
            <p className="text-xs font-medium text-[#22D3EE] mb-1.5">
              {active.label} Architecture
            </p>
            <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
              {active.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#A1A1AA] mt-2 leading-relaxed">
              {active.subtitle}
            </p>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {active.blocks.map((block, i) => (
                <div
                  key={block}
                  className="rounded-xl bg-[#10162A] border border-white/10 p-3"
                >
                  <span className="font-mono text-[10px] text-[#6366F1] block mb-1">
                    0{i + 1}
                  </span>
                  <span className="text-xs font-medium text-white block">
                    {block}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Device Frame */}
        <div className="hidden sm:flex flex-col w-36 rounded-2xl bg-[#0C1226] border border-[#22D3EE]/35 shadow-[0_16px_40px_rgba(0,0,0,0.65)] p-3 absolute right-3 -bottom-1">
          <div className="w-8 h-1 rounded-full bg-white/20 mx-auto mb-3" />
          <div className="rounded-lg bg-gradient-to-br from-[#6366F1]/25 to-[#22D3EE]/15 border border-white/10 p-2.5 mb-2">
            <div className="text-[10px] font-semibold text-white leading-tight">
              {active.label} Mobile
            </div>
            <div className="text-[9px] text-[#A1A1AA] mt-1">
              Adaptive UI
            </div>
          </div>
          <div className="space-y-1.5">
            {active.blocks.map((b) => (
              <div
                key={b}
                className="h-5 rounded bg-[#151D36] border border-white/8 px-2 flex items-center text-[9px] text-[#D4D4D8] truncate"
              >
                {b}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function WebsiteDevelopmentPage() {
  usePageMeta({
    title: 'Website Development Services – Al Fatimiyah International',
    description:
      'Modern, responsive corporate websites, e-commerce platforms, and custom web applications designed and built by Al Fatimiyah International.',
    path: '/services/website-development',
    schemaType: 'Service',
    serviceName: 'Website Development',
  });

  return (
    <div>
      <ServiceHero
        categoryLabel="Website Development"
        headline="Digital Experiences That Bring Your Vision to Life."
        description="We design and develop modern, responsive, high-performance websites that help businesses establish credibility, attract customers, and grow online."
        ctaLabel="Let's Build Your Website"
        visual={<ResponsiveDeviceShowcase />}
      />

      {/* Capabilities List */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[#22D3EE] mb-3">
                What We Build
              </p>
              <h2 className="font-display text-3xl font-bold text-white tracking-tight">
                Our Website Development Services
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                From flagship corporate sites to full-featured web applications, every build is engineered for visual clarity, speed, and long-term maintainability.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {WEB_SERVICES.map((item, idx) => (
                <div
                  key={item}
                  className="futuristic-border rounded-2xl p-5 flex flex-col justify-between gap-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#22D3EE] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <Check className="w-4 h-4 text-[#6366F1]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-white">
                    {item}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-16 lg:py-24 bg-[#0B0F20]/70 border-y border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#D4A843] mb-3">
              Engineering Standards
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Key Benefits
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WEB_BENEFITS.map((benefit) => {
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
        headline="Ready for a Website That Represents Your Brand?"
        description="Tell us about your business goals, target audience, and timeline—we will prepare a tailored development plan."
        buttonLabel="Let's Build Your Website"
      />
    </div>
  );
}
