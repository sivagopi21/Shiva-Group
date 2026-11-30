import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const STATIC_ROUTES: Array<{
  route: string;
  title: string;
  description: string;
  priority: string;
  changefreq: string;
}> = [
  {
    route: '/',
    title: 'SHIVA GROUP Hyderabad | Digital Marketing, Real Estate, Study Abroad & Education Loans',
    description:
      'SHIVA GROUP in Hyderabad offers graphic design, digital marketing, residential real estate & interior sales, study abroad counselling, and education loan assistance across Telangana & Andhra Pradesh. Call +91 95814 25197.',
    priority: '1.0',
    changefreq: 'weekly',
  },
  {
    route: '/design-marketing',
    title: 'Graphic Design & Digital Marketing Services in Hyderabad | SHIVA GROUP',
    description:
      'Top branding, graphic design, advertising creatives, social media marketing, and digital marketing services in Hyderabad by SHIVA GROUP. Contact +91 95814 25197.',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    route: '/real-estate',
    title: 'Real Estate, Residential Properties & Interior Sales in Hyderabad | SHIVA GROUP',
    description:
      'Explore residential property sales, apartments, villas, property consultation, and interior sales in Hyderabad with SHIVA GROUP. Call +91 95814 25197.',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    route: '/interiors',
    title: 'Interior Sales & Residential Interior Solutions in Hyderabad | SHIVA GROUP',
    description:
      'Explore modern apartment and villa interior sales and residential living solutions in Hyderabad with SHIVA GROUP. Contact +91 95814 25197.',
    priority: '0.85',
    changefreq: 'weekly',
  },
  {
    route: '/study-abroad',
    title: 'Study Abroad Consultants Hyderabad | Overseas Education Guidance | SHIVA GROUP',
    description:
      'Trusted study abroad consultants in Hyderabad & Telangana for UK, USA, Canada, Australia, Ireland, France & Germany university admissions. Call +91 95814 25197.',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    route: '/education-loans',
    title: 'Education Loan Assistance for Study Abroad Hyderabad | SHIVA GROUP',
    description:
      'Explore overseas education loan options, documentation guidance, and student financing assistance in Hyderabad with SHIVA GROUP. Call +91 95814 25197.',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    route: '/services',
    title: 'Services & Business Verticals in Hyderabad | SHIVA GROUP',
    description:
      'Explore SHIVA GROUP services across graphic design, digital marketing, residential real estate, interior sales, study abroad counselling, and education loans.',
    priority: '0.85',
    changefreq: 'weekly',
  },
  {
    route: '/about',
    title: 'About SHIVA GROUP | Multi-Sector Business in Hyderabad, Telangana',
    description:
      'Learn about SHIVA GROUP in Hyderabad—uniting Design & Marketing, Real Estate & Interiors, Study Abroad guidance, and Education Loan assistance.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    route: '/blog',
    title: 'Insights & Guides | Branding, Real Estate, Study Abroad & Loans | SHIVA GROUP',
    description:
      'Read practical guides from SHIVA GROUP covering branding, digital marketing, Hyderabad real estate, interior living, overseas education, and education loans.',
    priority: '0.85',
    changefreq: 'weekly',
  },
  {
    route: '/contact',
    title: 'Contact SHIVA GROUP Hyderabad | +91 95814 25197 | shivagroup5197@gmail.com',
    description:
      'Contact SHIVA GROUP in Hyderabad at +91 95814 25197 or shivagroup5197@gmail.com for graphic design, digital marketing, real estate, study abroad, and education loan guidance.',
    priority: '0.85',
    changefreq: 'monthly',
  },
  {
    route: '/privacy-policy',
    title: 'Privacy Policy | SHIVA GROUP Hyderabad',
    description:
      'Read the SHIVA GROUP Privacy Policy covering inquiry data protection across Design & Marketing, Real Estate, Study Abroad, and Education Loans.',
    priority: '0.3',
    changefreq: 'yearly',
  },
  {
    route: '/terms',
    title: 'Terms & Conditions | SHIVA GROUP Hyderabad',
    description:
      'Read the SHIVA GROUP Terms & Conditions for consultation and advisory services across Hyderabad, Telangana & Andhra Pradesh.',
    priority: '0.3',
    changefreq: 'yearly',
  },
];

const BLOG_SLUGS = [
  'why-branding-matters-for-small-businesses-in-hyderabad',
  'graphic-design-vs-branding-what-does-your-business-actually-need',
  'how-digital-marketing-helps-local-businesses-generate-leads',
  'how-to-choose-the-right-property-in-hyderabad',
  'what-first-time-homebuyers-should-consider-before-buying-a-home',
  'location-budget-and-lifestyle-choosing-your-ideal-home',
  'how-to-study-abroad-from-india-a-complete-guide',
  'how-to-choose-the-right-country-for-your-masters-degree',
  'what-students-should-know-before-applying-to-international-universities',
  'education-loan-for-studying-abroad-a-complete-guide-for-indian-students',
  'what-documents-are-required-for-an-overseas-education-loan',
  'how-to-plan-your-study-abroad-budget',
];

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export default defineConfig(() => {
  const rawBase = (process.env.VITE_BASE_PATH || '/').replace(/\/+/g, '/');
  const normalizedBase = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
  const siteUrl = (
    process.env.SITE_URL ||
    process.env.APP_URL ||
    'https://ais-pre-747t7234rhqcg2v5j2b34o-440802832043.asia-east1.run.app'
  ).replace(/\/+$/, '');

  return {
    base: normalizedBase,
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Generates static SEO artifacts (robots.txt, sitemap.xml, .nojekyll, 404.html,
      // and per-route index.html files with tailored metadata) so GitHub Pages,
      // Vercel, Netlify, and Googlebot crawl every page with HTTP 200.
      {
        name: 'generate-static-seo-and-routes',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const indexPath = path.resolve(distDir, 'index.html');
          if (!fs.existsSync(indexPath)) {
            return;
          }

          const baseHtml = fs.readFileSync(indexPath, 'utf8');
          const today = new Date().toISOString().split('T')[0];

          // 1. .nojekyll so GitHub Pages serves all assets directly
          fs.writeFileSync(path.resolve(distDir, '.nojekyll'), '', 'utf8');

          // 2. robots.txt pointing directly to sitemap.xml
          const robotsTxt = [
            'User-agent: *',
            'Allow: /',
            'Disallow: /api/',
            '',
            `Sitemap: ${siteUrl}/sitemap.xml`,
            '',
          ].join('\n');
          fs.writeFileSync(path.resolve(distDir, 'robots.txt'), robotsTxt, 'utf8');

          // 3. sitemap.xml covering all 12 core routes + 12 blog articles
          const allRoutes = [
            ...STATIC_ROUTES,
            ...BLOG_SLUGS.map((slug) => ({
              route: `/blog/${slug}`,
              title: `${slug
                .split('-')
                .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                .join(' ')} | SHIVA GROUP Insights`,
              description:
                'Read expert guidance from SHIVA GROUP Hyderabad across branding, digital marketing, real estate, study abroad, and education loans.',
              priority: '0.75',
              changefreq: 'monthly',
            })),
          ];

          const urlEntries = allRoutes
            .map((entry) => {
              const loc = entry.route === '/' ? `${siteUrl}/` : `${siteUrl}${entry.route}`;
              return [
                '  <url>',
                `    <loc>${escapeHtml(loc)}</loc>`,
                `    <lastmod>${today}</lastmod>`,
                `    <changefreq>${entry.changefreq}</changefreq>`,
                `    <priority>${entry.priority}</priority>`,
                '  </url>',
              ].join('\n');
            })
            .join('\n');

          const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`;
          fs.writeFileSync(path.resolve(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

          // 4. Write tailored static HTML entry for each route + 404.html fallback
          const absoluteLogo = `${siteUrl}/assets/aistudio/shiva-logo-transparent.png`;
          const injectSeo = (html: string, route: string, title: string, description: string) => {
            const canonical = route === '/' ? `${siteUrl}/` : `${siteUrl}${route}`;
            const baseIconHref = `${normalizedBase}assets/aistudio/shiva-logo-transparent.png`;
            return html
              .replace(
                /href="\/?assets\/aistudio\/shiva-logo-transparent\.png"/g,
                `href="${escapeHtml(baseIconHref)}"`
              )
              .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
              .replace(
                /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
                `<meta name="description" content="${escapeHtml(description)}" />`
              )
              .replace(
                /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
                `<meta property="og:title" content="${escapeHtml(title)}" />`
              )
              .replace(
                /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
                `<meta property="og:description" content="${escapeHtml(description)}" />`
              )
              .replace(
                /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
                `<meta property="og:image" content="${escapeHtml(absoluteLogo)}" />`
              )
              .replace(
                /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/,
                `<meta name="twitter:title" content="${escapeHtml(title)}" />`
              )
              .replace(
                /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
                `<meta name="twitter:description" content="${escapeHtml(description)}" />`
              )
              .replace(
                /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
                `<meta name="twitter:image" content="${escapeHtml(absoluteLogo)}" />`
              )
              .replace(
                '</head>',
                `    <link rel="canonical" href="${escapeHtml(canonical)}" />\n    <meta property="og:url" content="${escapeHtml(canonical)}" />\n  </head>`
              );
          };

          const rootRoute = allRoutes[0];
          const enrichedRootHtml = injectSeo(baseHtml, '/', rootRoute.title, rootRoute.description);
          fs.writeFileSync(indexPath, enrichedRootHtml, 'utf8');
          fs.writeFileSync(path.resolve(distDir, '404.html'), enrichedRootHtml, 'utf8');

          for (const item of allRoutes.slice(1)) {
            const cleanRel = item.route.replace(/^\//, '');
            const routeDir = path.resolve(distDir, cleanRel);
            fs.mkdirSync(routeDir, {recursive: true});
            const routeHtml = injectSeo(baseHtml, item.route, item.title, item.description);
            fs.writeFileSync(path.resolve(routeDir, 'index.html'), routeHtml, 'utf8');
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
