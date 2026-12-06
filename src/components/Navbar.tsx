import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { COMPANY_INFO, SERVICES_LIST } from '../utilities/servicesData';
import { BrandLogo } from './BrandLogo';
import { Button } from './Button';
import { ServiceIcon } from './ServiceIcon';

export function Navbar() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();

  const isServiceRoute = location.pathname.startsWith('/services');

  // Close menus on route change
  useEffect(() => {
    setServicesOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Close dropdown on outside click or Escape
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
      isActive ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
    }`;

  return (
    <header className="sticky top-0 z-50 w-full bg-[#080B18]/85 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo & Single-Line Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:rounded-lg"
        >
          <BrandLogo size="sm" />
          <span className="font-display font-semibold text-base sm:text-lg tracking-tight text-white whitespace-nowrap shrink-0">
            {COMPANY_INFO.name}
          </span>
        </Link>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          <NavLink to="/" end className={navLinkClass}>
            {({ isActive }) => (
              <>
                <span>Home</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-gradient-to-r from-[#6366F1] to-[#22D3EE]"
                  />
                )}
              </>
            )}
          </NavLink>

          <NavLink to="/about" className={navLinkClass}>
            {({ isActive }) => (
              <>
                <span>About Us</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-gradient-to-r from-[#6366F1] to-[#22D3EE]"
                  />
                )}
              </>
            )}
          </NavLink>

          {/* Services Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="menu"
              onClick={() => setServicesOpen((prev) => !prev)}
              className={`relative py-2 inline-flex items-center gap-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                isServiceRoute || servicesOpen
                  ? 'text-white'
                  : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180 text-[#22D3EE]' : ''
                }`}
                aria-hidden="true"
              />
              {isServiceRoute && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-gradient-to-r from-[#6366F1] to-[#22D3EE]"
                />
              )}
            </button>

            {servicesOpen && (
              <div
                role="menu"
                aria-label="Services Menu"
                className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[560px]"
              >
                <div className="rounded-2xl bg-[#10162A]/98 backdrop-blur-2xl border border-white/12 shadow-[0_24px_64px_rgba(0,0,0,0.65)] p-3 grid grid-cols-2 gap-1.5">
                  {SERVICES_LIST.map((service) => {
                    const active = location.pathname === service.path;
                    return (
                      <Link
                        key={service.id}
                        to={service.path}
                        role="menuitem"
                        className={`flex items-start gap-3 p-3 rounded-xl transition-colors duration-150 ${
                          active
                            ? 'bg-[#6366F1]/18 text-white border border-[#6366F1]/40'
                            : 'hover:bg-white/5 text-white border border-transparent'
                        }`}
                      >
                        <div className="w-9 h-9 rounded-lg bg-[#080B18] border border-white/10 flex items-center justify-center text-[#22D3EE] shrink-0 mt-0.5">
                          <ServiceIcon serviceId={service.id} className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-white truncate">
                            {service.shortTitle}
                          </div>
                          <p className="text-xs text-[#A1A1AA] line-clamp-2 mt-0.5 leading-snug">
                            {service.tagline}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <NavLink to="/contact" className={navLinkClass}>
            {({ isActive }) => (
              <>
                <span>Contact Us</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-gradient-to-r from-[#6366F1] to-[#22D3EE]"
                  />
                )}
              </>
            )}
          </NavLink>
        </nav>

        {/* Zone 3: Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden lg:block">
            <Button to="/contact" variant="primary" size="sm">
              Get a Quote
            </Button>
          </div>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#10162A] border border-white/12 text-white hover:border-[#22D3EE]/50 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#080B18]/98 backdrop-blur-2xl max-h-[82vh] overflow-y-auto">
          <nav aria-label="Mobile Navigation" className="px-4 py-5 space-y-1.5">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `flex items-center min-h-[44px] px-4 rounded-xl text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-[#6366F1]/20 text-white border border-[#6366F1]/40'
                    : 'text-[#A1A1AA] hover:text-white hover:bg-white/5'
                }`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                `flex items-center min-h-[44px] px-4 rounded-xl text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-[#6366F1]/20 text-white border border-[#6366F1]/40'
                    : 'text-[#A1A1AA] hover:text-white hover:bg-white/5'
                }`
              }
            >
              About Us
            </NavLink>

            <div>
              <button
                type="button"
                aria-expanded={mobileServicesOpen}
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className={`w-full flex items-center justify-between min-h-[44px] px-4 rounded-xl text-base font-medium transition-colors cursor-pointer ${
                  isServiceRoute
                    ? 'bg-[#6366F1]/15 text-white'
                    : 'text-[#A1A1AA] hover:text-white hover:bg-white/5'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    mobileServicesOpen ? 'rotate-180 text-[#22D3EE]' : ''
                  }`}
                />
              </button>

              {mobileServicesOpen && (
                <div className="mt-1 ml-3 pl-3 border-l border-white/10 space-y-1">
                  {SERVICES_LIST.map((service) => (
                    <NavLink
                      key={service.id}
                      to={service.path}
                      className={({ isActive }) =>
                        `flex items-center gap-3 min-h-[44px] px-3 rounded-xl text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-[#6366F1]/20 text-white'
                            : 'text-[#A1A1AA] hover:text-white hover:bg-white/5'
                        }`
                      }
                    >
                      <ServiceIcon
                        serviceId={service.id}
                        className="w-4 h-4 text-[#22D3EE] shrink-0"
                      />
                      <span>{service.title}</span>
                    </NavLink>
                  ))}
                </div>
              )}
            </div>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `flex items-center min-h-[44px] px-4 rounded-xl text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-[#6366F1]/20 text-white border border-[#6366F1]/40'
                    : 'text-[#A1A1AA] hover:text-white hover:bg-white/5'
                }`
              }
            >
              Contact Us
            </NavLink>

            <div className="pt-3">
              <Button to="/contact" variant="primary" size="md" className="w-full">
                Get a Quote
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
