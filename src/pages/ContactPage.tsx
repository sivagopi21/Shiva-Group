import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteData';
import { SeoHead } from '../components/SeoHead';
import { InquiryForm } from '../components/InquiryForm';

export function ContactPage() {
  return (
    <>
      <SeoHead
        title="Contact SHIVA GROUP Hyderabad | +91 95814 25197 | shivagroup5197@gmail.com"
        description="Contact SHIVA GROUP in Hyderabad at +91 95814 25197 or shivagroup5197@gmail.com for graphic design, digital marketing, real estate, interior sales, study abroad counselling, and education loan assistance."
        keywords={SITE_CONFIG.seo.homeKeywords}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]}
      />

      <section className="shiva-hero-bg pt-28 pb-20 sm:pt-32 sm:pb-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#258BEE] uppercase">
              Contact SHIVA GROUP
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.2rem,4vw,3.4rem)] font-bold leading-[1.1] tracking-tight text-[#0B1F46]">
              Let&apos;s find the right opportunity for you.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              Whether you&apos;re building a brand, exploring residential property or interiors, planning to study
              abroad, or looking for education loan assistance, reach our Hyderabad team directly.
            </p>

            <div className="mt-8 space-y-3.5">
              <a
                href={SITE_CONFIG.phoneHref}
                className="flex items-center gap-4 rounded-xl border border-[#164A9C]/12 bg-white p-4 transition-colors hover:border-[#258BEE]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF3FF] text-[#164A9C]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs font-medium text-[#64748B]">Call Us</span>
                  <span className="font-display text-sm font-semibold tabular-nums text-[#0B1F46]">
                    {SITE_CONFIG.phoneDisplay}
                  </span>
                </div>
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-xl border border-[#164A9C]/12 bg-white p-4 transition-colors hover:border-[#258BEE]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF3FF] text-[#164A9C]">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs font-medium text-[#64748B]">WhatsApp Us</span>
                  <span className="font-display text-sm font-semibold text-[#0B1F46]">
                    Chat on WhatsApp ({SITE_CONFIG.phoneDisplay})
                  </span>
                </div>
              </a>

              <a
                href={SITE_CONFIG.emailHref}
                className="flex items-center gap-4 rounded-xl border border-[#164A9C]/12 bg-white p-4 transition-colors hover:border-[#258BEE]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF3FF] text-[#164A9C]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs font-medium text-[#64748B]">Email Us</span>
                  <span className="font-display text-sm font-semibold text-[#0B1F46]">
                    {SITE_CONFIG.email}
                  </span>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-xl border border-[#164A9C]/12 bg-white/80 p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF3FF] text-[#164A9C]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs font-medium text-[#64748B]">Service Coverage</span>
                  <span className="text-sm font-medium text-[#0B1F46]">{SITE_CONFIG.address}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <InquiryForm submitLabel="Send Your Inquiry" showContactAlternatives={false} />
          </div>
        </div>
      </section>
    </>
  );
}
