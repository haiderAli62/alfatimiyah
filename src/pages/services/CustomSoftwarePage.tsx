import { useState } from 'react';
import { Cog, Database, Layers, Lock, ServerCog, Workflow } from 'lucide-react';
import { CtaSection } from '../../components/CtaSection';
import { ServiceHero } from '../../components/ServiceHero';
import { usePageMeta } from '../../hooks/usePageMeta';

const SOFTWARE_SERVICES = [
  'Custom Business Software',
  'CRM Development',
  'ERP Solutions',
  'SaaS Application Development',
  'Business Process Automation',
  'API Development and Integration',
  'Web-Based Applications',
  'Database Design and Management',
  'System Integration',
  'Enterprise Software Solutions',
];

const SOFTWARE_BENEFITS = [
  {
    title: 'Customized business solutions',
    description: 'Built around your exact operational rules, permissions, and reporting requirements.',
    icon: Cog,
  },
  {
    title: 'Improved operational efficiency',
    description: 'Centralize scattered spreadsheets and disconnected tools into one cohesive system.',
    icon: Workflow,
  },
  {
    title: 'Reduced manual processes',
    description: 'Automate repetitive data entry, approvals, and cross-system synchronization.',
    icon: ServerCog,
  },
  {
    title: 'Scalable architecture',
    description: 'Modular backend services and structured schemas designed to handle growing teams and data.',
    icon: Layers,
  },
  {
    title: 'Secure and maintainable software',
    description: 'Role-based access controls, clean documentation, and maintainable code standards.',
    icon: Lock,
  },
];

const ARCHITECTURE_LAYERS = [
  {
    id: 'interface',
    title: 'Web Portal & Role Dashboards',
    description: 'Clean executive, operations, and client-facing interfaces tailored to each user role.',
    tech: 'React · TypeScript · Role-Based Access',
  },
  {
    id: 'api',
    title: 'API Gateway & System Integration',
    description: 'Secure REST/webhook pipelines connecting payment gateways, CRMs, ERPs, and third-party tools.',
    tech: 'REST APIs · Webhooks · Event Sync',
  },
  {
    id: 'automation',
    title: 'Workflow & Business Logic Engine',
    description: 'Automated approvals, notifications, scheduling, and custom rule processing.',
    tech: 'Process Automation · Queue Workers',
  },
  {
    id: 'database',
    title: 'Structured Database Layer',
    description: 'Normalized relational data models designed for integrity, auditability, and fast queries.',
    tech: 'Schema Design · Backups · Indexing',
  },
] as const;

function SystemArchitectureVisual() {
  const [selectedId, setSelectedId] = useState<string>('interface');
  const selected =
    ARCHITECTURE_LAYERS.find((l) => l.id === selectedId) ?? ARCHITECTURE_LAYERS[0];

  return (
    <div className="rounded-3xl bg-[#10162A] border border-white/12 p-6 sm:p-7 shadow-[0_24px_64px_rgba(0,0,0,0.5)]">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <Database className="w-5 h-5 text-[#22D3EE]" aria-hidden="true" />
          <span className="font-display text-sm font-semibold text-white">
            Connected Enterprise Architecture
          </span>
        </div>
        <span className="text-xs text-[#A1A1AA]">Select Layer</span>
      </div>

      <div className="space-y-2.5 mb-5">
        {ARCHITECTURE_LAYERS.map((layer, idx) => {
          const active = layer.id === selectedId;
          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => setSelectedId(layer.id)}
              className={`w-full text-left rounded-xl px-4 py-3 border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                active
                  ? 'bg-[#6366F1]/20 border-[#22D3EE]/60 text-white'
                  : 'bg-[#080B18] border-white/10 text-[#A1A1AA] hover:text-white hover:border-white/25'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs text-[#22D3EE] tabular-nums shrink-0">
                  0{idx + 1}
                </span>
                <span className="text-sm font-medium truncate">{layer.title}</span>
              </div>
              <span className="text-xs text-[#A1A1AA] shrink-0 hidden sm:inline">
                {active ? 'Inspecting' : 'View'}
              </span>
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl bg-[#080B18] border border-white/10 p-4">
        <p className="text-xs font-medium text-[#D4A843]">{selected.tech}</p>
        <p className="text-sm text-[#D4D4D8] mt-1.5 leading-relaxed">
          {selected.description}
        </p>
      </div>
    </div>
  );
}

export function CustomSoftwarePage() {
  usePageMeta({
    title: 'Custom Software Solutions – Al Fatimiyah International',
    description:
      'Bespoke business software, CRM and ERP systems, SaaS applications, API integrations, and process automation built by Al Fatimiyah International.',
    path: '/services/custom-software-solutions',
    schemaType: 'Service',
    serviceName: 'Custom Software Solutions',
  });

  return (
    <div>
      <ServiceHero
        categoryLabel="Custom Software Solutions"
        headline="Powerful Software. Designed Around Your Business."
        description="Every business has unique requirements. We develop customized software solutions designed to automate workflows, improve efficiency, and solve real operational challenges."
        ctaLabel="Discuss Your Software Requirements"
        visual={<SystemArchitectureVisual />}
      />

      {/* Our Services */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#22D3EE] mb-3">
              Tailored Engineering
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Our Custom Software Services
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {SOFTWARE_SERVICES.map((item, idx) => (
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
              Operational Impact
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Why Build Custom Software
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SOFTWARE_BENEFITS.map((benefit) => {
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
        headline="Have a Specific Operational Workflow to Automate?"
        description="Share your software requirements and system integration goals—we will help design a scalable architecture around your business."
        buttonLabel="Discuss Your Software Requirements"
      />
    </div>
  );
}
