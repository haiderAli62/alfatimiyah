import { BrainCircuit, CheckCircle2, Code, FileQuestion, Layers, MessageSquare, Network, SearchCheck } from 'lucide-react';
import { CtaSection } from '../../components/CtaSection';
import { ServiceHero } from '../../components/ServiceHero';
import { usePageMeta } from '../../hooks/usePageMeta';

const AEO_SERVICES = [
  {
    title: 'AI Search Optimization',
    description: 'Align your brand pages and factual signals with how modern conversational engines retrieve and synthesize information.',
    icon: BrainCircuit,
  },
  {
    title: 'Answer-Focused Content Strategy',
    description: 'Craft clear, direct explanations addressing the real questions buyers ask during research and evaluation.',
    icon: MessageSquare,
  },
  {
    title: 'Structured Data and Schema Markup',
    description: 'Implement clean JSON-LD Organization, Service, FAQ, and Article schemas so machines parse entities accurately.',
    icon: Code,
  },
  {
    title: 'FAQ Optimization',
    description: 'Structure concise, unambiguous question-and-answer sections tailored to natural-language queries.',
    icon: FileQuestion,
  },
  {
    title: 'Entity and Brand Optimization',
    description: 'Establish consistent brand, leadership, and service entity definitions across your web presence.',
    icon: Network,
  },
  {
    title: 'Conversational Search Optimization',
    description: 'Adapt content beyond short keywords to support multi-part, context-rich conversational questions.',
    icon: SearchCheck,
  },
  {
    title: 'Content Structuring',
    description: 'Organize headings, definitions, and comparative tables so both human readers and automated parsers extract clarity.',
    icon: Layers,
  },
  {
    title: 'AI Search Visibility Analysis',
    description: 'Evaluate how your brand and offerings are represented across conversational discovery workflows.',
    icon: CheckCircle2,
  },
];

const AI_PLATFORMS = [
  {
    name: 'ChatGPT',
    role: 'Conversational Discovery & Research',
    detail: 'Users ask complex, multi-step questions to compare services and evaluate solution providers.',
  },
  {
    name: 'Google AI Overviews',
    role: 'Synthesized Search Summaries',
    detail: 'Combines traditional web indexing with structured synthesis directly above standard search links.',
  },
  {
    name: 'Google Gemini',
    role: 'Multimodal Assistant Ecosystem',
    detail: 'Connects natural-language queries with verified web entities, structured schemas, and business context.',
  },
  {
    name: 'Perplexity',
    role: 'Citation-Oriented Answer Engine',
    detail: 'Retrieves clear, well-structured primary sources to summarize technical and commercial topics.',
  },
];

function AeoSchemaVisual() {
  return (
    <div className="rounded-3xl bg-[#10162A] border border-white/12 p-6 sm:p-7 shadow-[0_24px_64px_rgba(0,0,0,0.5)]">
      <div className="flex items-center justify-between mb-5">
        <span className="font-display text-sm font-semibold text-white">
          Answer Engine Readiness Blueprint
        </span>
        <span className="text-xs text-[#22D3EE]">Structured Clarity</span>
      </div>

      <div className="space-y-4">
        <div className="rounded-2xl bg-[#080B18] border border-white/10 p-4">
          <p className="text-xs text-[#A1A1AA] mb-1">Natural-Language Query</p>
          <p className="text-sm font-medium text-white">
            &ldquo;Which IT partner builds custom business software and practical AI workflows?&rdquo;
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-xl bg-[#080B18] border border-[#6366F1]/35 p-4">
            <p className="font-mono text-[11px] text-[#22D3EE] mb-1.5">JSON-LD Entity Layer</p>
            <p className="text-xs text-[#A1A1AA] leading-relaxed">
              Organization, Service, and FAQ schema clearly define capabilities, domain, and official contact points.
            </p>
          </div>
          <div className="rounded-xl bg-[#080B18] border border-[#A855F7]/35 p-4">
            <p className="font-mono text-[11px] text-[#A855F7] mb-1.5">Answer-Ready Prose</p>
            <p className="text-xs text-[#A1A1AA] leading-relaxed">
              Direct headings, unambiguous service definitions, and transparent factual positioning.
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-[#0C1226] border border-white/10 p-4">
          <p className="text-xs font-medium text-white mb-2.5">
            AI Discovery Surfaces Addressed
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            {AI_PLATFORMS.map((p) => (
              <div
                key={p.name}
                className="rounded-lg bg-[#10162A] border border-white/10 px-3 py-2 text-xs font-medium text-[#D4D4D8]"
              >
                {p.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function AeoPage() {
  usePageMeta({
    title: 'Answer Engine Optimization (AEO) – Al Fatimiyah International',
    description:
      'Prepare your brand for conversational AI search across ChatGPT, Google AI Overviews, Google Gemini, and Perplexity with structured AEO services.',
    path: '/services/aeo',
    schemaType: 'Service',
    serviceName: 'Answer Engine Optimization (AEO)',
  });

  return (
    <div>
      <ServiceHero
        categoryLabel="Answer Engine Optimization"
        headline="Be the Answer Your Customers Are Looking For."
        description="Search behavior is evolving. Customers increasingly use AI-powered platforms and conversational search engines to discover businesses and find answers. Our Answer Engine Optimization services help businesses structure their digital presence and content to improve discoverability across modern AI-powered search experiences."
        ctaLabel="Make Your Brand More Discoverable"
        visual={<AeoSchemaVisual />}
      />

      {/* Platforms Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-sm font-medium text-[#22D3EE] mb-3">
              The Evolving Search Landscape
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Adapting to AI-Powered Discovery Platforms
            </h2>
            <p className="mt-4 text-base text-[#A1A1AA] leading-relaxed">
              Modern buyers no longer rely solely on ten blue links. Answer engines interpret structured entities, direct explanations, and authoritative site architecture. While no agency can guarantee specific AI outputs, rankings, recommendations, or citations, strong AEO ensures your brand information is accurate, machine-readable, and easy for these systems to understand.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {AI_PLATFORMS.map((platform, idx) => (
              <div
                key={platform.name}
                className="futuristic-border rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs text-[#22D3EE] block mb-4 tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-white mb-1.5">
                    {platform.name}
                  </h3>
                  <p className="text-xs font-medium text-[#D4A843] mb-3">
                    {platform.role}
                  </p>
                  <p className="text-sm text-[#A1A1AA] leading-relaxed">
                    {platform.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our AEO Services */}
      <section className="py-16 lg:py-24 bg-[#0B0F20]/70 border-y border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#D4A843] mb-3">
              Structured Content &amp; Schema Engineering
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Our AEO Services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {AEO_SERVICES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-[#10162A] border border-white/10 p-6"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#6366F1]/15 border border-[#6366F1]/30 flex items-center justify-center text-[#22D3EE] mb-4">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white mb-2">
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

      <CtaSection
        headline="Prepare Your Brand for Conversational Search."
        description="Let's audit your website structure, schema markup, and answer readiness for today's AI-assisted discovery journeys."
        buttonLabel="Make Your Brand More Discoverable"
      />
    </div>
  );
}
