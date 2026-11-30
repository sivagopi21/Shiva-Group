import { useEffect } from 'react';
import { CORE_VERTICALS, FAQ_ITEMS, SITE_CONFIG } from '../data/siteData';
import { LOGO_ASSET_PATH } from './BrandLogo';

interface BreadcrumbItem {
  name: string;
  path: string;
}

interface ServiceSchemaInput {
  name: string;
  description: string;
  services: string[];
}

interface SeoHeadProps {
  title: string;
  description: string;
  keywords?: readonly string[];
  includeFaqSchema?: boolean;
  breadcrumbs?: BreadcrumbItem[];
  serviceSchema?: ServiceSchemaInput;
  articleSchema?: {
    headline: string;
    description: string;
    author: string;
    datePublished: string;
  };
}

function setMetaTag(selector: string, attrName: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoHead({
  title,
  description,
  keywords,
  includeFaqSchema = false,
  breadcrumbs,
  serviceSchema,
  articleSchema,
}: SeoHeadProps) {
  useEffect(() => {
    document.title = title;
    const origin = window.location.origin;
    const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');
    const siteRoot = `${origin}${basePath}`;
    const canonicalUrl = `${origin}${window.location.pathname}`;
    const logoUrl = new URL(LOGO_ASSET_PATH, origin).toString();

    setMetaTag('meta[name="description"]', 'name', 'description', description);
    if (keywords && keywords.length > 0) {
      setMetaTag('meta[name="keywords"]', 'name', 'keywords', keywords.join(', '));
    }
    setMetaTag('meta[name="robots"]', 'name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1');
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', logoUrl);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', logoUrl);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    const orgId = `${siteRoot}/#organization`;
    const websiteId = `${siteRoot}/#website`;

    const graph: Array<Record<string, unknown>> = [
      {
        '@type': ['Organization', 'LocalBusiness', 'ProfessionalService'],
        '@id': orgId,
        name: SITE_CONFIG.brandName,
        alternateName: 'Shiva Group Hyderabad',
        url: `${siteRoot}/`,
        logo: {
          '@type': 'ImageObject',
          url: logoUrl,
        },
        image: logoUrl,
        description: SITE_CONFIG.seo.homeDescription,
        email: SITE_CONFIG.email,
        telephone: SITE_CONFIG.phoneRaw,
        priceRange: '$$',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Hyderabad',
          addressRegion: 'Telangana',
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 17.385,
          longitude: 78.4867,
        },
        areaServed: SITE_CONFIG.serviceAreas.map((area) => ({
          '@type': 'AdministrativeArea',
          name: area,
        })),
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: SITE_CONFIG.phoneRaw,
            email: SITE_CONFIG.email,
            contactType: 'customer service',
            areaServed: 'IN',
            availableLanguage: ['English', 'Telugu', 'Hindi'],
          },
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'SHIVA GROUP Multi-Sector Services',
          itemListElement: CORE_VERTICALS.map((v) => ({
            '@type': 'OfferCatalog',
            name: v.name,
            description: v.shortDescription,
            url: `${siteRoot}${v.route}`,
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: `${siteRoot}/`,
        name: SITE_CONFIG.brandName,
        description: SITE_CONFIG.seo.homeDescription,
        publisher: { '@id': orgId },
        inLanguage: 'en-IN',
      },
    ];

    if (breadcrumbs && breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: `${siteRoot}${crumb.path}`,
        })),
      });
    }

    if (serviceSchema) {
      graph.push({
        '@type': 'Service',
        name: serviceSchema.name,
        serviceType: serviceSchema.name,
        description: serviceSchema.description,
        provider: { '@id': orgId },
        areaServed: ['Hyderabad', 'Telangana', 'Andhra Pradesh', 'India'],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${serviceSchema.name} Deliverables`,
          itemListElement: serviceSchema.services.map((srv) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: srv,
            },
          })),
        },
      });
    }

    if (includeFaqSchema) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      });
    }

    if (articleSchema) {
      graph.push({
        '@type': 'Article',
        headline: articleSchema.headline,
        description: articleSchema.description,
        image: logoUrl,
        datePublished: articleSchema.datePublished,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
        author: {
          '@type': 'Organization',
          name: articleSchema.author,
        },
        publisher: {
          '@id': orgId,
        },
      });
    }

    let script = document.getElementById('shiva-jsonld') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = 'shiva-jsonld';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [title, description, keywords, includeFaqSchema, breadcrumbs, serviceSchema, articleSchema]);

  return null;
}
