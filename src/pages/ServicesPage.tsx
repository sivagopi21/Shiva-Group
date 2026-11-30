import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CORE_VERTICALS, INTERIORS_VERTICAL, type ServiceName } from '../data/siteData';
import { SeoHead } from '../components/SeoHead';

interface ServicesPageProps {
  onOpenInquiry: (service?: ServiceName) => void;
}

export function ServicesPage({ onOpenInquiry }: ServicesPageProps) {
  const allDivisions = [
    CORE_VERTICALS[0],
    CORE_VERTICALS[1],
    INTERIORS_VERTICAL,
    CORE_VERTICALS[2],
    CORE_VERTICALS[3],
  ];

  return (
    <>
      <SeoHead
        title="Services & Business Verticals in Hyderabad | SHIVA GROUP"
        description="Explore SHIVA GROUP services across Design & Marketing, Real Estate, Interior Sales, Study Abroad guidance, and Education Loan assistance in Hyderabad. Call +91 95814 25197."
        keywords={[
          'SHIVA GROUP services Hyderabad',
          'Digital marketing Hyderabad',
          'Real estate Hyderabad',
          'Study abroad consultants Hyderabad',
          'Education loan assistance Hyderabad',
        ]}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ]}
      />

      <section className="shiva-hero-bg pt-28 pb-16 sm:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#258BEE] uppercase">
            One Group &middot; Multiple Verticals
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(2.2rem,4vw,3.5rem)] font-bold tracking-tight text-[#0B1F46]">
            Unified services across four growth sectors.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            Explore our dedicated service pages for creative branding, residential real estate and interiors,
            international university admissions, and education loan guidance.
          </p>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          {allDivisions.map((div) => (
            <div
              key={div.id}
              className="grid grid-cols-1 gap-8 rounded-2xl border border-[#164A9C]/12 bg-[#F8FBFF] p-7 sm:p-9 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <span className="font-display text-xs font-semibold tracking-wide text-[#258BEE]">
                  {div.label}
                </span>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#0B1F46] sm:text-3xl">
                  {div.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                  {div.shortDescription}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    to={div.route}
                    className="shiva-gradient-btn inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white"
                  >
                    <span>Explore {div.name}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => onOpenInquiry(div.serviceOption)}
                    className="rounded-lg border border-[#164A9C]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#164A9C] hover:bg-[#EAF3FF]"
                  >
                    Inquire Now
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="text-xs font-semibold tracking-wide text-[#64748B]">Key Offerings</p>
                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {div.services.map((srv) => (
                    <div
                      key={srv}
                      className="rounded-lg border border-[#164A9C]/10 bg-white px-4 py-3 text-sm font-medium text-[#0B1F46]"
                    >
                      {srv}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
