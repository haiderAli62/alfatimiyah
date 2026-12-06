import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ServiceItem } from '../utilities/servicesData';
import { ServiceIcon } from './ServiceIcon';

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
  featured?: boolean;
}

export function ServiceCard({ service, index, featured = false }: ServiceCardProps) {
  const indexLabel = String(index + 1).padStart(2, '0');

  return (
    <Link
      to={service.path}
      className={`group futuristic-border rounded-2xl p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
        featured ? 'lg:col-span-2' : ''
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#6366F1]/20 via-[#3B82F6]/15 to-[#22D3EE]/15 border border-[#6366F1]/30 flex items-center justify-center text-[#22D3EE] group-hover:text-white group-hover:border-[#22D3EE]/60 transition-colors">
            <ServiceIcon serviceId={service.id} className="w-6 h-6" />
          </div>
          <span className="font-mono text-xs text-[#A1A1AA] tabular-nums">
            {indexLabel}
          </span>
        </div>

        <h3 className="font-display text-xl font-semibold text-white group-hover:text-[#22D3EE] transition-colors mb-3">
          {service.title}
        </h3>

        <p className="text-sm text-[#A1A1AA] leading-relaxed">
          {service.shortDescription}
        </p>
      </div>

      <div className="mt-7 pt-5 border-t border-white/8 flex items-center justify-between text-sm font-medium text-white group-hover:text-[#22D3EE] transition-colors">
        <span>Learn More</span>
        <ArrowRight
          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
