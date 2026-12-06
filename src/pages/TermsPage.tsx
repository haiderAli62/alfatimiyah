import { usePageMeta } from '../hooks/usePageMeta';
import { COMPANY_INFO } from '../utilities/servicesData';

export function TermsPage() {
  usePageMeta({
    title: 'Terms & Conditions – Al Fatimiyah International',
    description:
      'Terms and Conditions governing use of the Al Fatimiyah International website and digital technology services.',
    path: '/terms-and-conditions',
    schemaType: 'WebPage',
  });

  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 pb-8 border-b border-white/10">
          <p className="text-sm font-medium text-[#22D3EE] mb-3">Legal</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Terms &amp; Conditions
          </h1>
          <p className="mt-4 text-sm text-[#A1A1AA]">
            Effective Date: 2026 · {COMPANY_INFO.name}
          </p>
        </div>

        <div className="space-y-8 text-base text-[#D4D4D8] leading-relaxed">
          <section>
            <h2 className="font-display text-2xl font-semibold text-white mb-3">
              1. Acceptance of Terms
            </h2>
            <p className="text-[#A1A1AA]">
              By accessing {COMPANY_INFO.domain}, you agree to comply with these Terms &amp; Conditions and applicable laws. If you do not agree with any part of these terms, please discontinue use of this website.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-white mb-3">
              2. Services &amp; Project Agreements
            </h2>
            <p className="text-[#A1A1AA]">
              Descriptions of Website Development, Search Engine Optimization (SEO), Answer Engine Optimization (AEO), Social Media Management, Custom Software Solutions, and AI Services on this website are provided for informational purposes. Specific deliverables, timelines, fees, and intellectual property terms are governed by written client proposals or service agreements executed between {COMPANY_INFO.name} and the client.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-white mb-3">
              3. Search &amp; AI Platform Disclaimers
            </h2>
            <p className="text-[#A1A1AA]">
              While {COMPANY_INFO.name} applies established technical, content, and structured-data best practices for SEO and AEO, search engines and third-party AI platforms operate independent algorithms. Accordingly, we do not guarantee specific search engine rankings, AI platform recommendations, or third-party citations.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-white mb-3">
              4. Intellectual Property
            </h2>
            <p className="text-[#A1A1AA]">
              All branding, visual assets, original copy, and software code presented on {COMPANY_INFO.domain} remain the intellectual property of {COMPANY_INFO.name} unless otherwise licensed or stated. Unauthorized reproduction or redistribution of our corporate brand marks or website materials is prohibited.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-white mb-3">
              5. Limitation of Liability &amp; Contact
            </h2>
            <p className="text-[#A1A1AA]">
              To the extent permitted by law, {COMPANY_INFO.name} shall not be liable for indirect or consequential damages arising from use of this informational website. For questions regarding these terms, please email{' '}
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="text-[#22D3EE] underline hover:text-white"
              >
                {COMPANY_INFO.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
