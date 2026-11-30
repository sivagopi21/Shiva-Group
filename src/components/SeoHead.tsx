import { useEffect } from 'react';
import { FAQ_ITEMS, SITE_CONFIG } from '../data/siteData';

interface SeoHeadProps {
  title: string;
  description: string;
  includeFaqSchema?: boolean;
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

export function SeoHead({ title, description, includeFaqSchema = false, articleSchema }: SeoHeadProps) {
  useEffect(() => {
    document.title = title;
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;

    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    // Structured JSON-LD payload
    const graph: Array<Record<string, unknown>> = [
      {
        '@type': 'Organization',
        name: SITE_CONFIG.brandName,
        url: window.location.origin,
        description: SITE_CONFIG.seo.homeDescription,
        email: SITE_CONFIG.email,
        telephone: SITE_CONFIG.phoneDisplay,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Hyderabad',
          addressRegion: 'Telangana',
          addressCountry: 'IN',
        },
        areaServed: ['Telangana', 'Andhra Pradesh', 'India'],
      },
    ];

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
        datePublished: articleSchema.datePublished,
        author: {
          '@type': 'Organization',
          name: articleSchema.author,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_CONFIG.brandName,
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
  }, [title, description, includeFaqSchema, articleSchema]);

  return null;
}
