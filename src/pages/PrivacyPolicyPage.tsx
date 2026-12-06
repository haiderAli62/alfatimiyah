import { usePageMeta } from '../hooks/usePageMeta';
import { COMPANY_INFO } from '../utilities/servicesData';

export function PrivacyPolicyPage() {
  usePageMeta({
    title: 'Privacy Policy – Al Fatimiyah International',
    description:
      'Privacy Policy explaining how Al Fatimiyah International collects, uses, and protects inquiry and website information.',
    path: '/privacy-policy',
    schemaType: 'WebPage',
  });

  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 pb-8 border-b border-white/10">
          <p className="text-sm font-medium text-[#22D3EE] mb-3">Legal</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-[#A1A1AA]">
            Effective Date: 2026 · {COMPANY_INFO.name}
          </p>
        </div>

        <div className="space-y-8 text-base text-[#D4D4D8] leading-relaxed">
          <section>
            <h2 className="font-display text-2xl font-semibold text-white mb-3">
              1. Overview
            </h2>
            <p className="text-[#A1A1AA]">
              {COMPANY_INFO.name} (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) respects your privacy and is committed to protecting personal and business information shared through {COMPANY_INFO.domain}. This Privacy Policy explains how information submitted through our website or direct email communications is handled.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-white mb-3">
              2. Information We Collect
            </h2>
            <p className="text-[#A1A1AA]">
              When you submit a project inquiry or contact us via email, we may collect the details you voluntarily provide, including your full name, business email address, phone number, company name, service interest, optional project budget, and project details. Standard technical server logs (such as browser type and request timestamps) may also be processed by hosting infrastructure to maintain security and uptime.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-white mb-3">
              3. How We Use Information
            </h2>
            <p className="text-[#A1A1AA]">
              We use submitted inquiry details strictly to respond to your consultation requests, prepare project proposals, deliver requested IT, digital marketing, software, or AI services, and improve our website experience. We do not sell or rent client contact information to third parties.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-white mb-3">
              4. Data Security &amp; Retention
            </h2>
            <p className="text-[#A1A1AA]">
              We apply reasonable administrative and technical safeguards to protect inquiry records against unauthorized access or disclosure. Information is retained only as long as necessary to fulfill business communication, contractual, or legal obligations.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-white mb-3">
              5. Your Rights &amp; Contact
            </h2>
            <p className="text-[#A1A1AA]">
              You may request access to, correction of, or deletion of personal information you have shared with us by writing to{' '}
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
