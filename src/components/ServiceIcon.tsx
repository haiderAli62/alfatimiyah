import { BrainCircuit, Cpu, Globe, Layers, Share2, TrendingUp } from 'lucide-react';

interface ServiceIconProps {
  serviceId: string;
  className?: string;
}

export function ServiceIcon({ serviceId, className = 'w-6 h-6' }: ServiceIconProps) {
  switch (serviceId) {
    case 'website-development':
      return <Globe className={className} aria-hidden="true" />;
    case 'seo':
      return <TrendingUp className={className} aria-hidden="true" />;
    case 'aeo':
      return <BrainCircuit className={className} aria-hidden="true" />;
    case 'social-media-management':
      return <Share2 className={className} aria-hidden="true" />;
    case 'custom-software-solutions':
      return <Layers className={className} aria-hidden="true" />;
    case 'ai-services':
    default:
      return <Cpu className={className} aria-hidden="true" />;
  }
}
