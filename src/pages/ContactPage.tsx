import { Building2, Mail } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';
import { usePageMeta } from '../hooks/usePageMeta';
import { COMPANY_INFO } from '../utilities/servicesData';

export function ContactPage() {
  usePageMeta({
    title: 'Contact Us – Al Fatimiyah International',
    description:
      'Contact Al Fatimiyah International to discuss website development, SEO, AEO, social media management, custom software, or AI solutions.',
    path: '/contact',
    schemaType: 'ContactPage',
  });

  return (
    <div>
      {/* Futuristic Contact Header */}
      <section className="relative overflow-hidden bg-neural-grid border-b border-white/8 py-16 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[#080B18]/50 to-[#080B18]"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-sm text-[#A1A1AA] mb-5">
              <span className="text-[#22D3EE] font-medium">Contact Us</span>
              <span aria-hidden="true">·</span>
              <span>{COMPANY_INFO.name}</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.1]">
              Let&apos;s Build Something Extraordinary Together.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
              Have a project in mind? Looking for a technology partner? Whether you need a website, digital marketing, custom software, or AI-powered solutions, we would love to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Official Contact Info & Prefer Email */}
            <div className="lg:col-span-4 space-y-6">
              <div className="futuristic-border rounded-3xl p-7 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#6366F1]/18 border border-[#6366F1]/35 flex items-center justify-center text-[#22D3EE] shrink-0">
                    <Building2 className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#A1A1AA]">Company</p>
                    <h2 className="font-display text-lg font-semibold text-white mt-0.5">
                      {COMPANY_INFO.name}
                    </h2>
                  </div>
                </div>

                <div className="pt-5 border-t border-white/10 flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#6366F1]/18 border border-[#6366F1]/35 flex items-center justify-center text-[#22D3EE] shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#A1A1AA]">
                      Official Contact Email
                    </p>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-sm sm:text-base font-medium text-[#22D3EE] hover:text-white transition-colors break-all mt-1 inline-block"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Separate Prefer Email Section */}
              <div className="rounded-3xl bg-[#10162A] border border-[#D4A843]/30 p-7">
                <h2 className="font-display text-xl font-semibold text-white">
                  Prefer Email?
                </h2>
                <p className="text-sm text-[#A1A1AA] mt-2 leading-relaxed">
                  Contact our team directly:
                </p>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="mt-4 inline-flex items-center gap-2.5 text-sm font-semibold text-[#D4A843] hover:text-white transition-colors break-all"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </div>
            </div>

            {/* Project Inquiry Form */}
            <div className="lg:col-span-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
