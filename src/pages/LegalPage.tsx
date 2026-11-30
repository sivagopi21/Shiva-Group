import { SITE_CONFIG } from '../data/siteData';
import { SeoHead } from '../components/SeoHead';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

export function LegalPage({ mode }: LegalPageProps) {
  const isPrivacy = mode === 'privacy';

  return (
    <>
      <SeoHead
        title={isPrivacy ? 'Privacy Policy | SHIVA GROUP' : 'Terms & Conditions | SHIVA GROUP'}
        description={
          isPrivacy
            ? 'How SHIVA GROUP collects, uses, and protects your inquiry information across our services.'
            : 'Terms and conditions governing use of the SHIVA GROUP website and advisory services.'
        }
      />

      <section className="bg-white pt-28 pb-20 sm:pt-32">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#258BEE] uppercase">
            {SITE_CONFIG.brandName} Legal
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#0B1F46] sm:text-4xl">
            {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
          </h1>
          <p className="mt-2 text-xs text-[#64748B]">Last updated: November 2026</p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#475569] sm:text-base">
            {isPrivacy ? (
              <>
                <p>
                  SHIVA GROUP respects your privacy. Information submitted through our website inquiry forms—including
                  your full name, phone number, email address, selected service vertical, and requirement details—is
                  used strictly to respond to your request and connect you with the relevant specialist team.
                </p>
                <h2 className="font-display text-xl font-bold text-[#0B1F46]">Consent &amp; Communication</h2>
                <p>
                  We contact visitors only after receiving explicit consent on the inquiry form or when initiated
                  directly via phone, email, or WhatsApp. You may request removal of your inquiry details at any time
                  by emailing {SITE_CONFIG.email}.
                </p>
                <h2 className="font-display text-xl font-bold text-[#0B1F46]">Analytics &amp; Cookies</h2>
                <p>
                  Optional analytics or conversion tracking tools are enabled only in accordance with applicable
                  privacy regulations and user consent requirements.
                </p>
              </>
            ) : (
              <>
                <p>
                  By accessing the SHIVA GROUP website, you agree that content across our Design &amp; Marketing, Real
                  Estate &amp; Interiors, Study Abroad, and Education Loans pages is provided for informational and
                  consultation purposes.
                </p>
                <h2 className="font-display text-xl font-bold text-[#0B1F46]">
                  Service Scope &amp; Third-Party Decisions
                </h2>
                <p>
                  Property availability, university admission outcomes, visa approvals, and education loan eligibility,
                  interest rates, or sanction terms are determined solely by respective developers, universities,
                  authorities, and lending institutions. SHIVA GROUP provides advisory, marketing, discovery, and
                  application guidance without guaranteeing third-party approvals.
                </p>
                <h2 className="font-display text-xl font-bold text-[#0B1F46]">Contact</h2>
                <p>
                  For questions regarding these terms, write to us at {SITE_CONFIG.email} or connect with our
                  Hyderabad office.
                </p>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
