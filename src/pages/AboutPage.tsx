import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG, WHY_SHIVA_ITEMS, type ServiceName } from '../data/siteData';
import { SeoHead } from '../components/SeoHead';
import { ShivaScene3D } from '../components/three/ShivaScenes';

interface AboutPageProps {
  onOpenInquiry: (service?: ServiceName) => void;
}

export function AboutPage({ onOpenInquiry }: AboutPageProps) {
  return (
    <>
      <SeoHead
        title="About SHIVA GROUP | Multi-Sector Business in Hyderabad, Telangana"
        description="Learn about SHIVA GROUP in Hyderabad—connecting brands, families, homebuyers and students across creative marketing, real estate, study abroad, and education loan guidance. Call +91 95814 25197."
        keywords={SITE_CONFIG.seo.homeKeywords}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ]}
      />

      <section className="shiva-hero-bg pt-28 pb-16 sm:pt-32 sm:pb-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#258BEE] uppercase">
              About SHIVA GROUP
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.2rem,4vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-[#0B1F46]">
              Different industries. One connected vision.
            </h1>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#475569]">
              <p>
                SHIVA GROUP is built around the idea that opportunities are easier to explore when the right services,
                information and guidance come together.
              </p>
              <p>
                Operating from Hyderabad, Telangana and serving clients across Telangana and Andhra Pradesh, we bring
                creative and digital marketing, real estate and interiors, international education and education finance
                into one accessible, dependable platform.
              </p>
              <p>
                Our vision is to build a trusted, multi-sector business that evolves with the needs of businesses,
                individuals, families and students.
              </p>
              <p className="font-semibold text-[#0B1F46]">
                We believe growth begins with understanding, creativity brings possibilities to life, and meaningful
                relationships build lasting value.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <button
                type="button"
                onClick={() => onOpenInquiry()}
                className="shiva-gradient-btn inline-flex min-h-[46px] items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold text-white"
              >
                <span>Connect With Our Team</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <Link
                to="/services"
                className="inline-flex min-h-[46px] items-center rounded-lg border border-[#164A9C]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1F46] hover:bg-[#EAF3FF]"
              >
                Explore Verticals
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-[380px] w-full overflow-hidden rounded-2xl border border-[#164A9C]/12 bg-white shadow-[0_20px_50px_-28px_rgba(11,31,70,0.18)] sm:h-[460px]">
              <ShivaScene3D sceneId="about-network" className="h-full w-full" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#258BEE] uppercase">
              How We Operate
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1F46]">
              Four pillars guiding every conversation.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_SHIVA_ITEMS.map((item) => (
              <div key={item.index} className="rounded-2xl border border-[#164A9C]/12 bg-[#F8FBFF] p-6">
                <span className="font-display text-sm font-bold tabular-nums text-[#258BEE]">{item.index}</span>
                <h3 className="mt-4 font-display text-lg font-bold text-[#0B1F46]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-2xl border border-[#164A9C]/12 bg-[#EAF3FF]/60 p-8">
            <p className="text-xs font-semibold tracking-wide text-[#258BEE]">Regional Footprint</p>
            <h3 className="mt-2 font-display text-2xl font-bold text-[#0B1F46]">
              Rooted in {SITE_CONFIG.city}
            </h3>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#475569] sm:text-base">
              Whether working with local startups across Hyderabad, families exploring residential villas across
              Telangana, or students preparing for global universities from Andhra Pradesh and beyond, SHIVA GROUP
              delivers attentive, requirement-first guidance.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
