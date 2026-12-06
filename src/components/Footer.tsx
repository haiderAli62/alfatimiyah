import { Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO, SERVICES_LIST, SOCIAL_LINKS } from '../utilities/servicesData';
import { BrandLogo } from './BrandLogo';

function SocialGlyph({ id }: { id: string }) {
  switch (id) {
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.7v3h2.6v8h3.2z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current stroke-[1.8]" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M6.9 8.5a1.9 1.9 0 1 1 0-3.8 1.9 1.9 0 0 1 0 3.8zM5.2 19.5h3.4V10H5.2v9.5zm5.6 0h3.4v-5.1c0-1.4.3-2.7 2-2.7 1.7 0 1.7 1.6 1.7 2.8v5h3.4v-5.6c0-2.8-.6-4.9-3.9-4.9-1.6 0-2.6.9-3 1.7h-.1V10h-3.5v9.5z" />
        </svg>
      );
    case 'x':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M18.2 3.5h2.9l-6.4 7.3 7.5 9.7h-5.9l-4.6-6-5.3 6H3.5l6.8-7.8L3.1 3.5h6l4.2 5.5 4.9-5.5zm-1 15.2h1.6L8.2 5.2H6.5l10.7 13.5z" />
        </svg>
      );
    case 'youtube':
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.1V8.9l5.2 3.1-5.2 3.1z" />
        </svg>
      );
  }
}

export function Footer() {
  return (
    <footer className="relative bg-[#060813] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Company Info */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <BrandLogo size="md" />
              <span className="font-display text-lg font-semibold text-white">
                {COMPANY_INFO.name}
              </span>
            </Link>
            <p className="text-sm text-[#A1A1AA] leading-relaxed max-w-sm">
              Your technology partner for digital innovation, software development, and AI-powered business solutions.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-semibold text-white mb-4">
              Quick Links
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-[#A1A1AA] hover:text-[#22D3EE] transition-colors inline-flex items-center min-h-[32px]"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-[#A1A1AA] hover:text-[#22D3EE] transition-colors inline-flex items-center min-h-[32px]"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-[#A1A1AA] hover:text-[#22D3EE] transition-colors inline-flex items-center min-h-[32px]"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold text-white mb-4">
              Our Services
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SERVICES_LIST.map((service) => (
                <li key={service.id}>
                  <Link
                    to={service.path}
                    className="text-[#A1A1AA] hover:text-[#22D3EE] transition-colors inline-flex items-center min-h-[32px]"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Social Placeholders */}
          <div className="lg:col-span-3 space-y-5">
            <div>
              <h2 className="font-display text-sm font-semibold text-white mb-4">
                Contact
              </h2>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="inline-flex items-center gap-2.5 text-sm text-[#A1A1AA] hover:text-[#22D3EE] transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#22D3EE] shrink-0" aria-hidden="true" />
                <span>{COMPANY_INFO.email}</span>
              </a>
            </div>

            <div>
              <h3 className="font-display text-sm font-semibold text-white mb-3">
                Connect
              </h3>
              <div className="flex flex-wrap items-center gap-2.5">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    aria-label={`${COMPANY_INFO.name} on ${social.name} (editable link placeholder)`}
                    title={`${social.name} profile placeholder`}
                    onClick={(e) => {
                      if (social.url === '#') e.preventDefault();
                    }}
                    className="w-10 h-10 rounded-xl bg-[#10162A] border border-white/10 flex items-center justify-center text-[#A1A1AA] hover:text-white hover:border-[#22D3EE]/50 transition-colors"
                  >
                    <SocialGlyph id={social.id} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A1A1AA]">
          <p>© 2026 {COMPANY_INFO.name}. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
