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

// Simple in-memory sliding-window rate limiter per IP for form protection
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
    // Enforce confined path strictly inside DATA_DIR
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

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', brand: 'SHIVA GROUP' });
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
    app.use(express.static(distDir));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      res.sendFile(path.resolve(distDir, 'index.html'));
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
