import { useEffect } from 'react';
import { COMPANY_INFO } from '../utilities/servicesData';

export interface PageMetaOptions {
  title: string;
  description: string;
  path: string;
  schemaType?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'Service';
  serviceName?: string;
}

function setMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let element = document.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export function usePageMeta({
  title,
  description,
  path,
  schemaType = 'WebPage',
  serviceName,
}: PageMetaOptions) {
  useEffect(() => {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = `${COMPANY_INFO.domain}${normalizedPath}`;

    document.title = title;

    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    const existingRouteSchema = document.getElementById('route-jsonld');
    if (existingRouteSchema) {
      existingRouteSchema.remove();
    }

    const schemaPayload =
      schemaType === 'Service' && serviceName
        ? {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: serviceName,
            description,
            url: canonicalUrl,
            provider: {
              '@type': 'Organization',
              name: COMPANY_INFO.name,
              url: COMPANY_INFO.domain,
              email: COMPANY_INFO.email,
            },
          }
        : {
            '@context': 'https://schema.org',
            '@type': schemaType,
            name: title,
            description,
            url: canonicalUrl,
            isPartOf: {
              '@type': 'WebSite',
              name: COMPANY_INFO.name,
              url: COMPANY_INFO.domain,
            },
          };

    const script = document.createElement('script');
    script.id = 'route-jsonld';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schemaPayload);
    document.head.appendChild(script);
  }, [title, description, path, schemaType, serviceName]);
}
