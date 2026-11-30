import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import { createServer as createViteServer } from 'vite';

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const ALLOWED_SERVICES = new Set([
  'Design & Marketing',
  'Real Estate & Interiors',
  'Study Abroad',
  'Education Loans',
]);

const ROUTE_SEO_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'SHIVA GROUP Hyderabad | Digital Marketing, Real Estate, Study Abroad & Education Loans',
    description:
      'SHIVA GROUP in Hyderabad offers graphic design, digital marketing, residential real estate & interior sales, study abroad counselling, and education loan assistance across Telangana & Andhra Pradesh. Call +91 95814 25197.',
  },
  '/about': {
    title: 'About SHIVA GROUP | Multi-Sector Business in Hyderabad, Telangana',
    description:
      'Learn about SHIVA GROUP in Hyderabad—uniting Design & Marketing, Real Estate & Interiors, Study Abroad guidance, and Education Loan assistance.',
  },
  '/services': {
    title: 'Services & Business Verticals in Hyderabad | SHIVA GROUP',
    description:
      'Explore SHIVA GROUP services across graphic design, digital marketing, residential real estate, interior sales, study abroad counselling, and education loans.',
  },
  '/design-marketing': {
    title: 'Graphic Design & Digital Marketing Services in Hyderabad | SHIVA GROUP',
    description:
      'Top branding, graphic design, advertising creatives, social media marketing, and digital marketing services in Hyderabad by SHIVA GROUP. Contact +91 95814 25197.',
  },
  '/real-estate': {
    title: 'Real Estate, Residential Properties & Interior Sales in Hyderabad | SHIVA GROUP',
    description:
      'Explore residential property sales, apartments, villas, property consultation, and interior sales in Hyderabad with SHIVA GROUP. Call +91 95814 25197.',
  },
  '/interiors': {
    title: 'Interior Sales & Residential Interior Solutions in Hyderabad | SHIVA GROUP',
    description:
      'Explore modern apartment and villa interior sales and residential living solutions in Hyderabad with SHIVA GROUP. Contact +91 95814 25197.',
  },
  '/study-abroad': {
    title: 'Study Abroad Consultants Hyderabad | Overseas Education Guidance | SHIVA GROUP',
    description:
      'Trusted study abroad consultants in Hyderabad & Telangana for UK, USA, Canada, Australia, Ireland, France & Germany university admissions. Call +91 95814 25197.',
  },
  '/education-loans': {
    title: 'Education Loan Assistance for Study Abroad Hyderabad | SHIVA GROUP',
    description:
      'Explore overseas education loan options, documentation guidance, and student financing assistance in Hyderabad with SHIVA GROUP. Call +91 95814 25197.',
  },
  '/blog': {
    title: 'Insights & Guides | Branding, Real Estate, Study Abroad & Loans | SHIVA GROUP',
    description:
      'Read practical guides from SHIVA GROUP covering branding, digital marketing, Hyderabad real estate, interior living, overseas education, and education loans.',
  },
  '/contact': {
    title: 'Contact SHIVA GROUP Hyderabad | +91 95814 25197 | shivagroup5197@gmail.com',
    description:
      'Contact SHIVA GROUP in Hyderabad at +91 95814 25197 or shivagroup5197@gmail.com for graphic design, digital marketing, real estate, study abroad, and education loan guidance.',
  },
};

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

interface InquiryRecord {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  service: string;
  subTopic: string;
  requirement: string;
  consent: boolean;
  sourcePage: string;
  createdAt: string;
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const INQUIRIES_FILE = path.resolve(DATA_DIR, 'inquiries.json');

const memoryInquiries: InquiryRecord[] = [];
const rateLimitMap = new Map<string, number[]>();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 15;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateLimitMap.set(ip, timestamps);
    return false;
  }
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  return true;
}

function persistInquiry(record: InquiryRecord): void {
  memoryInquiries.unshift(record);
  if (memoryInquiries.length > 500) {
    memoryInquiries.length = 500;
  }

  try {
    if (!INQUIRIES_FILE.startsWith(DATA_DIR + path.sep)) {
      return;
    }
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    let existing: InquiryRecord[] = [];
    if (fs.existsSync(INQUIRIES_FILE)) {
      const raw = fs.readFileSync(INQUIRIES_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed;
      }
    }
    existing.unshift(record);
    fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(existing.slice(0, 500), null, 2), 'utf8');
  } catch {
    // Graceful fallback to in-memory storage if filesystem is read-only
  }
}

function sanitizeString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function resolveOrigin(req: express.Request): string {
  const envUrl = process.env.APP_URL;
  if (envUrl && /^https?:\/\//i.test(envUrl)) {
    return envUrl.replace(/\/$/, '');
  }
  const proto = req.protocol || 'https';
  const host = req.get('host') || `localhost:${PORT}`;
  return `${proto}://${host}`;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', brand: 'SHIVA GROUP' });
  });

  // Search Engine Crawlability: robots.txt
  app.get('/robots.txt', (req, res) => {
    const origin = resolveOrigin(req);
    res.type('text/plain').send(
      [
        'User-agent: *',
        'Allow: /',
        'Disallow: /api/',
        '',
        `Sitemap: ${origin}/sitemap.xml`,
      ].join('\n')
    );
  });

  // Search Engine Indexing: dynamic XML Sitemap covering every page & blog article
  app.get('/sitemap.xml', (req, res) => {
    const origin = resolveOrigin(req);
    const today = new Date().toISOString().split('T')[0];

    const staticPages = [
      { path: '/', priority: '1.0', changefreq: 'weekly' },
      { path: '/design-marketing', priority: '0.9', changefreq: 'weekly' },
      { path: '/real-estate', priority: '0.9', changefreq: 'weekly' },
      { path: '/interiors', priority: '0.85', changefreq: 'weekly' },
      { path: '/study-abroad', priority: '0.9', changefreq: 'weekly' },
      { path: '/education-loans', priority: '0.9', changefreq: 'weekly' },
      { path: '/services', priority: '0.85', changefreq: 'weekly' },
      { path: '/about', priority: '0.8', changefreq: 'monthly' },
      { path: '/blog', priority: '0.85', changefreq: 'weekly' },
      { path: '/contact', priority: '0.85', changefreq: 'monthly' },
      { path: '/privacy-policy', priority: '0.3', changefreq: 'yearly' },
      { path: '/terms', priority: '0.3', changefreq: 'yearly' },
    ];

    const blogPages = BLOG_SLUGS.map((slug) => ({
      path: `/blog/${slug}`,
      priority: '0.75',
      changefreq: 'monthly',
    }));

    const urls = [...staticPages, ...blogPages]
      .map(
        (u) =>
          `  <url>\n    <loc>${escapeXml(`${origin}${u.path}`)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
      )
      .join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
    res.type('application/xml').send(xml);
  });

  app.post('/api/inquiries', (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        error: 'Too many inquiries submitted recently. Please wait a few minutes or connect with us on WhatsApp.',
      });
      return;
    }

    const body = req.body ?? {};
    const fullName = sanitizeString(body.fullName, 100);
    const phone = sanitizeString(body.phone, 24);
    const email = sanitizeString(body.email, 160);
    const service = sanitizeString(body.service, 60);
    const subTopic = sanitizeString(body.subTopic, 120);
    const requirement = sanitizeString(body.requirement, 2000);
    const sourcePage = sanitizeString(body.sourcePage, 120) || '/';
    const consent = body.consent === true;

    const fieldErrors: Record<string, string> = {};

    if (fullName.length < 2) {
      fieldErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[+\d][\d\s()-]{6,20}$/.test(phone)) {
      fieldErrors.phone = 'Please enter a valid phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      fieldErrors.email = 'Please enter a valid email address.';
    }
    if (!ALLOWED_SERVICES.has(service)) {
      fieldErrors.service = 'Please select one of our four service verticals.';
    }
    if (requirement.length < 10) {
      fieldErrors.requirement = 'Please share a brief note about your requirement (at least 10 characters).';
    }
    if (!consent) {
      fieldErrors.consent = 'Please confirm that SHIVA GROUP may contact you regarding this inquiry.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        error: 'Please review the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    const referenceId = `SG-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const record: InquiryRecord = {
      id: referenceId,
      fullName,
      phone,
      email,
      service,
      subTopic,
      requirement,
      consent,
      sourcePage,
      createdAt: new Date().toISOString(),
    };

    persistInquiry(record);

    res.status(201).json({
      referenceId,
      service,
      receivedAt: record.createdAt,
      message: 'Thank you for reaching out to SHIVA GROUP. Our specialist team will connect with you shortly.',
    });
  });

  if (!IS_PROD) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    const indexPath = path.resolve(distDir, 'index.html');
    const baseHtml = fs.existsSync(indexPath) ? fs.readFileSync(indexPath, 'utf8') : '';

    app.use(express.static(distDir, { index: false }));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      if (baseHtml) {
        const origin = resolveOrigin(req);
        const canonicalUrl = `${origin}${req.path === '/' ? '' : req.path}`;
        const absoluteLogo = `${origin}/assets/aistudio/shiva-logo-transparent.png`;
        const seo = ROUTE_SEO_META[req.path];
        let html = baseHtml
          .replace(
            /<meta property="og:image" content="[^"]*" \/>/,
            `<meta property="og:image" content="${escapeXml(absoluteLogo)}" />`
          )
          .replace(
            /<meta name="twitter:image" content="[^"]*" \/>/,
            `<meta name="twitter:image" content="${escapeXml(absoluteLogo)}" />`
          )
          .replace(
            '</head>',
            `    <link rel="canonical" href="${escapeXml(canonicalUrl)}" />\n    <meta property="og:url" content="${escapeXml(canonicalUrl)}" />\n  </head>`
          );
        if (seo) {
          html = html
            .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeXml(seo.title)}</title>`)
            .replace(
              /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
              `<meta name="description" content="${escapeXml(seo.description)}" />`
            )
            .replace(
              /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
              `<meta property="og:title" content="${escapeXml(seo.title)}" />`
            )
            .replace(
              /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
              `<meta property="og:description" content="${escapeXml(seo.description)}" />`
            );
        }
        res.type('text/html').send(html);
        return;
      }
      res.sendFile(indexPath);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SHIVA GROUP server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
