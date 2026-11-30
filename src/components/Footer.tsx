import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="shiva-navy-surface border-t border-white/10 text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" aria-label="SHIVA GROUP Home" className="inline-block">
              <BrandLogo variant="light" size="lg" />
            </Link>
            <p className="mt-4 font-display text-lg font-medium text-[#EAF3FF]">
              {SITE_CONFIG.heroTagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#CBD5E1]">
              A multi-sector corporate platform in Hyderabad connecting brands, families, homebuyers and students
              across Design &amp; Marketing, Real Estate &amp; Interiors, Study Abroad, and Education Loans.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-5 text-sm font-medium text-[#CBD5E1]">
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-[#16B9ED]"
              >
                <span>Instagram</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-[#16B9ED]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-[#16B9ED]"
              >
                <span>Facebook</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Explore Column */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold tracking-wide text-[#16B9ED]">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-white">
                  All Services
                </Link>
              </li>
              <li>
                <Link to="/blog" className="transition-colors hover:text-white">
                  Insights &amp; Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Verticals Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold tracking-wide text-[#16B9ED]">Our Verticals</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
              <li>
                <Link to="/design-marketing" className="transition-colors hover:text-white">
                  Design &amp; Marketing
                </Link>
              </li>
              <li>
                <Link to="/real-estate" className="transition-colors hover:text-white">
                  Real Estate &amp; Interiors
                </Link>
              </li>
              <li>
                <Link to="/interiors" className="transition-colors hover:text-white">
                  Interior Sales &amp; Solutions
                </Link>
              </li>
              <li>
                <Link to="/study-abroad" className="transition-colors hover:text-white">
                  Study Abroad
                </Link>
              </li>
              <li>
                <Link to="/education-loans" className="transition-colors hover:text-white">
                  Education Loans
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold tracking-wide text-[#16B9ED]">Connect</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#CBD5E1]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#16B9ED]" aria-hidden="true" />
                <span>{SITE_CONFIG.address}</span>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#16B9ED]" aria-hidden="true" />
                  <span className="tabular-nums">{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.emailHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#16B9ED]" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#EAF3FF] transition-colors hover:text-[#16B9ED]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#16B9ED]" aria-hidden="true" />
                  <span>WhatsApp Consultation</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#94A3B8] sm:flex-row sm:items-center">
          <p className="tabular-nums">&copy; {year} {SITE_CONFIG.brandName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-white">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
