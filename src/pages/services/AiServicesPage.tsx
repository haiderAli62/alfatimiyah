import { useState } from 'react';
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  Cpu,
  FileText,
  Gauge,
  LineChart,
  MessageSquareText,
  Repeat,
  Users,
  Workflow,
} from 'lucide-react';
import { Button } from '../../components/Button';
import { CtaSection } from '../../components/CtaSection';
import { NeuralCanvasVisual } from '../../components/NeuralCanvasVisual';
import { usePageMeta } from '../../hooks/usePageMeta';

const AI_SERVICES = [
  {
    title: 'AI Chatbot Development',
    description: 'Context-aware conversational assistants tailored to your knowledge base, services, and inquiry workflows.',
    icon: Bot,
  },
  {
    title: 'AI-Powered Customer Support',
    description: 'Instant, accurate first-line responses and smart ticket routing with seamless handoff to human teams.',
    icon: MessageSquareText,
  },
  {
    title: 'Business Process Automation',
    description: 'Intelligent automation pipelines that coordinate approvals, notifications, and multi-step operational tasks.',
    icon: Workflow,
  },
  {
    title: 'AI Workflow Integration',
    description: 'Embed AI capabilities directly into your existing CRM, ERP, email, and internal software tools.',
    icon: Cpu,
  },
  {
    title: 'Intelligent Document Processing',
    description: 'Extract, classify, and structure information from invoices, forms, PDFs, and operational records.',
    icon: FileText,
  },
  {
    title: 'AI-Powered Data Analysis',
    description: 'Turn complex datasets and operational logs into clear, structured summaries for faster leadership decisions.',
    icon: LineChart,
  },
  {
    title: 'Generative AI Applications',
    description: 'Custom internal and customer-facing generative tools built with clear guardrails and brand alignment.',
    icon: BrainCircuit,
  },
  {
    title: 'AI Agents and Assistants',
    description: 'Task-oriented assistants capable of summarizing, drafting, researching, and triggering approved API actions.',
    icon: Bot,
  },
  {
    title: 'AI API Integration',
    description: 'Reliable, secure server-side integration with leading foundation models and cloud AI services.',
    icon: Cpu,
  },
  {
    title: 'Custom AI Solutions',
    description: 'Bespoke AI architectures designed specifically around your industry constraints and privacy requirements.',
    icon: Workflow,
  },
];

const AI_BENEFITS = [
  {
    title: 'Automate repetitive tasks',
    description: 'Free team members from routine sorting, drafting, and manual data transfer.',
    icon: Repeat,
  },
  {
    title: 'Improve operational efficiency',
    description: 'Accelerate response cycles and internal handoffs across departments.',
    icon: Gauge,
  },
  {
    title: 'Enhance customer experiences',
    description: 'Deliver timely, helpful answers and guided onboarding around the clock.',
    icon: Users,
  },
  {
    title: 'Make data-driven decisions',
    description: 'Synthesize fragmented reports and text records into structured insights.',
    icon: LineChart,
  },
  {
    title: 'Reduce manual workloads',
    description: 'Streamline document review, summarization, and cross-system updates.',
    icon: FileText,
  },
  {
    title: 'Build smarter business processes',
    description: 'Combine deterministic business rules with adaptable AI reasoning.',
    icon: BrainCircuit,
  },
];

const AI_PIPELINES = [
  {
    id: 'support',
    label: 'Customer Assistant',
    input: 'Visitor asks about services, timelines, or onboarding requirements.',
    processing: 'Retrieves verified company documentation and applies brand-safe response rules.',
    output: 'Provides clear answer and routes qualified project inquiries to your team.',
  },
  {
    id: 'documents',
    label: 'Document Processing',
    input: 'Incoming PDFs, invoices, forms, or structured operational reports.',
    processing: 'Extracts key fields, validates schemas, and flags exceptions for review.',
    output: 'Populates structured database records and eliminates manual re-typing.',
  },
  {
    id: 'automation',
    label: 'Workflow Automation',
    input: 'New lead, support ticket, or internal operational trigger arrives.',
    processing: 'Classifies priority, drafts summary brief, and selects connected API route.',
    output: 'Updates CRM, notifies assigned specialist, and logs structured action.',
  },
  {
    id: 'analytics',
    label: 'Data Analysis',
    input: 'Multi-source operational spreadsheets and service performance logs.',
    processing: 'Identifies recurring patterns, anomalies, and category summaries.',
    output: 'Generates clear executive briefs ready for human decision-making.',
  },
] as const;

export function AiServicesPage() {
  usePageMeta({
    title: 'AI Services & Intelligent Automation – Al Fatimiyah International',
    description:
      'Practical Artificial Intelligence solutions including AI chatbots, workflow automation, document processing, and custom AI integration by Al Fatimiyah International.',
    path: '/services/ai-services',
    schemaType: 'Service',
    serviceName: 'Artificial Intelligence (AI) Services',
  });

  const [activePipeline, setActivePipeline] = useState<'support' | 'documents' | 'automation' | 'analytics'>('support');
  const pipeline = AI_PIPELINES.find((p) => p.id === activePipeline) ?? AI_PIPELINES[0];

  return (
    <div>
      {/* Flagship AI Hero */}
      <section className="relative overflow-hidden bg-neural-grid border-b border-white/8 py-16 sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(168,85,247,0.16),transparent_48%),radial-gradient(circle_at_30%_60%,rgba(34,211,238,0.12),transparent_45%)]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 text-sm text-[#A1A1AA] mb-5">
                <span className="text-[#22D3EE] font-medium">Artificial Intelligence</span>
                <span aria-hidden="true">·</span>
                <span>Al Fatimiyah International</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight text-white leading-[1.08] max-w-xl">
                Transform Your Business with Artificial Intelligence.
              </h1>

              <p className="mt-6 text-base sm:text-lg text-[#A1A1AA] leading-relaxed max-w-xl">
                We help businesses explore and implement practical AI-powered solutions that automate processes, enhance customer experiences, improve productivity, and unlock new opportunities.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button to="/contact" variant="primary" size="lg">
                  <span>Let&apos;s Explore AI for Your Business</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
                <Button to="/services/custom-software-solutions" variant="secondary" size="lg">
                  Custom Software Integration
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <NeuralCanvasVisual />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Intelligent Automation Workflow */}
      <section className="py-16 lg:py-24 border-b border-white/8 bg-[#0B0F20]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-medium text-[#22D3EE] mb-3">
              Practical AI Adoption
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Intelligent Automation Architecture
            </h2>
            <p className="mt-3 text-base text-[#A1A1AA] leading-relaxed">
              Explore how practical AI workflows connect business inputs, structured reasoning, and operational outputs.
            </p>
          </div>

          <div className="rounded-3xl bg-[#10162A] border border-white/12 p-6 sm:p-8">
            <div className="flex flex-wrap gap-2 mb-7">
              {AI_PIPELINES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActivePipeline(item.id)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    activePipeline === item.id
                      ? 'bg-gradient-to-r from-[#6366F1] to-[#3B82F6] text-white'
                      : 'bg-[#080B18] border border-white/10 text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="rounded-2xl bg-[#080B18] border border-white/10 p-6">
                <p className="font-mono text-xs text-[#22D3EE] mb-2">01. Business Input</p>
                <h3 className="font-display text-lg font-semibold text-white mb-2">
                  Data &amp; Trigger
                </h3>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">
                  {pipeline.input}
                </p>
              </div>

              <div className="rounded-2xl bg-[#080B18] border border-[#6366F1]/40 p-6">
                <p className="font-mono text-xs text-[#A855F7] mb-2">02. AI Processing</p>
                <h3 className="font-display text-lg font-semibold text-white mb-2">
                  Contextual Reasoning
                </h3>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">
                  {pipeline.processing}
                </p>
              </div>

              <div className="rounded-2xl bg-[#080B18] border border-[#22D3EE]/35 p-6">
                <p className="font-mono text-xs text-[#D4A843] mb-2">03. Operational Output</p>
                <h3 className="font-display text-lg font-semibold text-white mb-2">
                  Verified Action
                </h3>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">
                  {pipeline.output}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our AI Services */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#22D3EE] mb-3">
              AI Capabilities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Our AI Services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {AI_SERVICES.map((service, idx) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="futuristic-border rounded-2xl p-6 sm:p-7 flex items-start gap-5"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#6366F1]/25 to-[#A855F7]/20 border border-[#6366F1]/35 flex items-center justify-center text-[#22D3EE] shrink-0">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="font-mono text-xs text-[#A1A1AA] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-display text-xl font-semibold text-white mt-0.5 mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Business Benefits */}
      <section className="py-16 lg:py-24 bg-[#0B0F20]/70 border-y border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#D4A843] mb-3">
              Enterprise Value
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Business Benefits
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {AI_BENEFITS.map((benefit) => {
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
        headline="Explore Practical AI Implementation for Your Team."
        description="Whether you want an AI customer assistant, document processing pipeline, or custom API integration, let's plan a solution built around real business needs."
        buttonLabel="Let's Explore AI for Your Business"
      />
    </div>
  );
}
