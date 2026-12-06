import { useState } from 'react';
import { Calendar, Megaphone, MessageCircle, Palette, TrendingUp, Video } from 'lucide-react';
import { CtaSection } from '../../components/CtaSection';
import { ServiceHero } from '../../components/ServiceHero';
import { usePageMeta } from '../../hooks/usePageMeta';

const SOCIAL_SERVICES = [
  'Social Media Strategy',
  'Social Media Account Management',
  'Content Creation',
  'Graphic Design',
  'Reels and Short-Form Video Strategy',
  'Content Calendar Development',
  'Community Management',
  'Audience Engagement',
  'Social Media Advertising',
  'Performance Reporting',
];

const PLATFORMS = [
  {
    id: 'facebook',
    name: 'Facebook',
    focus: 'Community building, brand updates, and targeted reach campaigns.',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    focus: 'Visual brand storytelling, carousels, Stories, and short-form Reels.',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    focus: 'Executive thought leadership, B2B credibility, and company updates.',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    focus: 'Fast-paced short-form video concepts built for audience discovery.',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    focus: 'Long-form explainers, product walkthroughs, and YouTube Shorts.',
  },
  {
    id: 'x',
    name: 'X',
    focus: 'Real-time industry commentary, announcements, and conversation.',
  },
];

function PlatformGlyph({ id }: { id: string }) {
  switch (id) {
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
          <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.7v3h2.6v8h3.2z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-[1.8]" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
          <path d="M6.9 8.5a1.9 1.9 0 1 1 0-3.8 1.9 1.9 0 0 1 0 3.8zM5.2 19.5h3.4V10H5.2v9.5zm5.6 0h3.4v-5.1c0-1.4.3-2.7 2-2.7 1.7 0 1.7 1.6 1.7 2.8v5h3.4v-5.6c0-2.8-.6-4.9-3.9-4.9-1.6 0-2.6.9-3 1.7h-.1V10h-3.5v9.5z" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
          <path d="M19.5 6.8a4.7 4.7 0 0 1-3.3-1.4 4.6 4.6 0 0 1-1.3-2.9h-3.1v12.8a2.7 2.7 0 0 1-2.7 2.6 2.7 2.7 0 0 1-2.7-2.7 2.7 2.7 0 0 1 2.7-2.7c.3 0 .6 0 .8.1V9.4a5.9 5.9 0 0 0-.8-.1 5.8 5.8 0 0 0-5.8 5.8A5.8 5.8 0 0 0 9.1 21a5.8 5.8 0 0 0 5.8-5.8V9.1a7.8 7.8 0 0 0 4.6 1.5V6.8z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
          <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.1V8.9l5.2 3.1-5.2 3.1z" />
        </svg>
      );
    case 'x':
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
          <path d="M18.2 3.5h2.9l-6.4 7.3 7.5 9.7h-5.9l-4.6-6-5.3 6H3.5l6.8-7.8L3.1 3.5h6l4.2 5.5 4.9-5.5zm-1 15.2h1.6L8.2 5.2H6.5l10.7 13.5z" />
        </svg>
      );
  }
}

const STUDIO_TABS = [
  {
    id: 'calendar',
    label: 'Content Calendar',
    icon: Calendar,
    items: [
      { day: 'Monday', format: 'Industry Insight Carousel', channel: 'LinkedIn & Instagram' },
      { day: 'Wednesday', format: 'Short-Form Explainer Reel', channel: 'Instagram, TikTok & YouTube' },
      { day: 'Friday', format: 'Brand Story & Community Prompt', channel: 'Facebook & X' },
    ],
  },
  {
    id: 'creative',
    label: 'Creative & Video',
    icon: Video,
    items: [
      { day: 'Visual Identity', format: 'Consistent grid templates and custom graphics', channel: 'Design System' },
      { day: 'Short-Form Video', format: 'Hook scripting, pacing, and captions for Reels & Shorts', channel: 'Video Strategy' },
      { day: 'Copywriting', format: 'Clear brand voice tailored to each social channel', channel: 'Editorial' },
    ],
  },
  {
    id: 'engagement',
    label: 'Growth & Reporting',
    icon: TrendingUp,
    items: [
      { day: 'Community', format: 'Timely responses to comments, messages, and mentions', channel: 'Audience Care' },
      { day: 'Paid Campaigns', format: 'Audience targeting and creative testing for ad campaigns', channel: 'Social Ads' },
      { day: 'Reporting', format: 'Clear periodic summaries of reach, engagement, and learnings', channel: 'Analytics' },
    ],
  },
] as const;

function SocialStudioVisual() {
  const [tab, setTab] = useState<'calendar' | 'creative' | 'engagement'>('calendar');
  const active = STUDIO_TABS.find((t) => t.id === tab) ?? STUDIO_TABS[0];

  return (
    <div className="rounded-3xl bg-[#10162A] border border-white/12 p-6 sm:p-7 shadow-[0_24px_64px_rgba(0,0,0,0.5)]">
      <div className="flex items-center justify-between gap-3 mb-5">
        <span className="font-display text-sm font-semibold text-white">
          Social Content &amp; Engagement Workflow
        </span>
        <span className="text-xs text-[#22D3EE]">Multi-Platform</span>
      </div>

      <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#080B18] border border-white/10 mb-5">
        {STUDIO_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-2.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer truncate ${
              tab === t.id ? 'bg-[#6366F1] text-white' : 'text-[#A1A1AA] hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {active.items.map((item) => (
          <div
            key={item.day}
            className="rounded-xl bg-[#080B18] border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
          >
            <div>
              <p className="text-xs font-medium text-[#22D3EE]">{item.day}</p>
              <p className="text-sm font-medium text-white mt-0.5">{item.format}</p>
            </div>
            <span className="text-xs text-[#A1A1AA] shrink-0">{item.channel}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SocialMediaPage() {
  usePageMeta({
    title: 'Social Media Management – Al Fatimiyah International',
    description:
      'Strategic social media management, content creation, graphic design, short-form video, and social advertising across major platforms.',
    path: '/services/social-media-management',
    schemaType: 'Service',
    serviceName: 'Social Media Management',
  });

  return (
    <div>
      <ServiceHero
        categoryLabel="Social Media Management"
        headline="Build Your Brand. Engage Your Audience. Grow Your Business."
        description="We help businesses build a strong and consistent social media presence through strategic content planning, creative execution, and performance-driven management."
        ctaLabel="Grow Your Social Presence"
        visual={<SocialStudioVisual />}
      />

      {/* Platforms */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#22D3EE] mb-3">
              Platform Coverage
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Channels We Manage
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PLATFORMS.map((platform) => (
              <div
                key={platform.id}
                className="futuristic-border rounded-2xl p-6 flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-[#6366F1]/18 border border-[#6366F1]/35 flex items-center justify-center text-[#22D3EE] shrink-0">
                  <PlatformGlyph id={platform.id} />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {platform.name}
                  </h3>
                  <p className="text-sm text-[#A1A1AA] mt-1.5 leading-relaxed">
                    {platform.focus}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section className="py-16 lg:py-24 bg-[#0B0F20]/70 border-y border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-5">
              <p className="text-sm font-medium text-[#D4A843]">
                End-to-End Execution
              </p>
              <h2 className="font-display text-3xl font-bold text-white tracking-tight">
                Our Social Media Services
              </h2>
              <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                From strategic calendars and visual design to community engagement and paid amplification, we handle day-to-day social execution with brand consistency.
              </p>
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="rounded-xl bg-[#10162A] border border-white/10 p-3.5 text-center">
                  <Palette className="w-5 h-5 text-[#22D3EE] mx-auto mb-1.5" aria-hidden="true" />
                  <span className="text-xs text-white font-medium">Design</span>
                </div>
                <div className="rounded-xl bg-[#10162A] border border-white/10 p-3.5 text-center">
                  <MessageCircle className="w-5 h-5 text-[#22D3EE] mx-auto mb-1.5" aria-hidden="true" />
                  <span className="text-xs text-white font-medium">Engage</span>
                </div>
                <div className="rounded-xl bg-[#10162A] border border-white/10 p-3.5 text-center">
                  <Megaphone className="w-5 h-5 text-[#22D3EE] mx-auto mb-1.5" aria-hidden="true" />
                  <span className="text-xs text-white font-medium">Amplify</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SOCIAL_SERVICES.map((item, idx) => (
                <div
                  key={item}
                  className="rounded-2xl bg-[#10162A] border border-white/10 p-5 flex items-center gap-4"
                >
                  <span className="font-mono text-xs text-[#22D3EE] tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display text-base font-semibold text-white">
                    {item}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaSection
        headline="Turn Social Channels Into Consistent Brand Assets."
        description="Let's discuss your target audience, preferred platforms, and monthly content objectives."
        buttonLabel="Grow Your Social Presence"
      />
    </div>
  );
}
