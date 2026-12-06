import {
  ArrowRight,
  Handshake,
  Lightbulb,
  Server,
  ShieldCheck,
  Sliders,
  Target,
} from 'lucide-react';
import { Button } from '../components/Button';
import { CeoMessageSection } from '../components/CeoMessageSection';
import { CtaSection } from '../components/CtaSection';
import { NeuralCanvasVisual } from '../components/NeuralCanvasVisual';
import { ServiceCard } from '../components/ServiceCard';
import { usePageMeta } from '../hooks/usePageMeta';
import { SERVICES_LIST } from '../utilities/servicesData';

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Innovation-Driven Solutions',
    description:
      'We combine modern software engineering, digital marketing precision, and practical AI to keep your organization ahead of technological change.',
    icon: Lightbulb,
  },
  {
    title: 'Customized Technology',
    description:
      'Every architecture, interface, and automation workflow is tailored to your specific operational model rather than forced into rigid templates.',
    icon: Sliders,
  },
  {
    title: 'Business-Focused Approach',
    description:
      'Technical decisions are grounded in commercial clarity—designed to streamline workflows, elevate brand credibility, and support measurable growth.',
    icon: Target,
  },
  {
    title: 'Scalable Digital Infrastructure',
    description:
      'Clean codebases, modular APIs, and structured content foundations engineered to expand smoothly alongside your customer base and team.',
    icon: Server,
  },
  {
    title: 'Quality and Reliability',
    description:
      'Disciplined engineering standards, responsive design across every screen size, and dependable performance across web, software, and AI systems.',
    icon: ShieldCheck,
  },
  {
    title: 'Long-Term Partnership',
    description:
      'We work as an ongoing technology partner—guiding strategy, implementation, and continuous optimization as your priorities evolve.',
    icon: Handshake,
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover',
    description: 'Understand business objectives, challenges, and requirements.',
  },
  {
    step: '02',
    title: 'Strategize',
    description: 'Develop a customized strategy and implementation roadmap.',
  },
  {
    step: '03',
    title: 'Execute',
    description: 'Design, develop, and implement the proposed solution.',
  },
  {
    step: '04',
    title: 'Optimize',
    description: 'Monitor performance and continuously improve.',
  },
];

export function HomePage() {
  usePageMeta({
    title: 'Al Fatimiyah International – IT Services, Software & AI Solutions',
    description:
      'Al Fatimiyah International helps businesses grow with website development, SEO, AEO, social media management, custom software, and AI solutions.',
    path: '/',
    schemaType: 'WebPage',
  });

  const scrollToServices = () => {
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-neural-grid border-b border-white/8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[#080B18]/40 to-[#080B18]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5 text-sm text-[#A1A1AA] mb-6">
                <span className="text-[#22D3EE] font-medium">Al Fatimiyah International</span>
                <span aria-hidden="true">·</span>
                <span>IT Services, Software Engineering &amp; AI Solutions</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-white leading-[1.08] max-w-2xl">
                Empowering Businesses Through Technology &amp; AI Innovation.
              </h1>

              <p className="mt-6 text-base sm:text-lg text-[#A1A1AA] leading-relaxed max-w-xl">
                From powerful websites and intelligent software to digital marketing and AI-powered solutions, we help businesses transform ideas into measurable results.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Button to="/contact" variant="primary" size="lg">
                  <span>Let&apos;s Talk About Your Project</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  onClick={scrollToServices}
                  variant="secondary"
                  size="lg"
                >
                  Explore Our Services
                </Button>
              </div>
            </div>

            {/* Hero Visual: Interactive Neural Sphere */}
            <div className="lg:col-span-5">
              <NeuralCanvasVisual />
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section id="services" className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 lg:mb-14">
            <p className="text-sm font-medium text-[#22D3EE] mb-3">
              Our Core Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Innovative Solutions. Limitless Possibilities.
            </h2>
            <p className="mt-4 text-base text-[#A1A1AA] leading-relaxed">
              Integrated technology, digital growth, and artificial intelligence capabilities tailored for startups, enterprises, and international organizations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_LIST.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Al Fatimiyah International */}
      <section className="py-16 lg:py-24 bg-[#0B0F20]/70 border-y border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 lg:mb-14">
            <p className="text-sm font-medium text-[#D4A843] mb-3">
              Why Al Fatimiyah International
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Your Technology Partner for What&apos;s Next.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-[#10162A]/85 border border-white/10 p-7 hover:border-[#6366F1]/40 transition-colors duration-200"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#6366F1]/15 border border-[#6366F1]/30 flex items-center justify-center text-[#22D3EE] mb-5">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#A1A1AA] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Working Process */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 lg:mb-14">
            <p className="text-sm font-medium text-[#22D3EE] mb-3">
              Our Working Process
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Structured Execution from Strategy to Optimization.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((item, idx) => (
              <div
                key={item.step}
                className="relative rounded-2xl bg-[#10162A] border border-white/10 p-7"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#6366F1] to-[#22D3EE] tabular-nums">
                    {item.step}
                  </span>
                  {idx < PROCESS_STEPS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden lg:block w-12 h-[1px] bg-gradient-to-r from-[#6366F1]/60 to-transparent"
                    />
                  )}
                </div>
                <h3 className="font-display text-xl font-semibold text-white mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CEO Message Preview */}
      <CeoMessageSection variant="preview" />

      {/* Final CTA */}
      <CtaSection
        headline="Your Next Big Idea Deserves the Right Technology Partner."
        description="Let's turn your vision into reality with innovative digital solutions and intelligent technology."
        buttonLabel="Start a Conversation"
      />
    </div>
  );
}
