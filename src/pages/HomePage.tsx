import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  CORE_VERTICALS,
  PROCESS_STEPS,
  SELECTOR_OPTIONS,
  SITE_CONFIG,
  STUDY_DESTINATIONS,
  WHY_SHIVA_ITEMS,
  buildWhatsAppUrl,
  type ServiceName,
  type StudyDestination,
} from '../data/siteData';
import { BLOG_ARTICLES } from '../data/blogData';
import { ShivaScene3D } from '../components/three/ShivaScenes';
import { SeoHead } from '../components/SeoHead';
import { FaqSection } from '../components/FaqSection';
import { InquiryForm } from '../components/InquiryForm';
import { EditorialArtwork } from '../components/EditorialArtwork';

interface HomePageProps {
  onOpenInquiry: (service?: ServiceName, subTopic?: string) => void;
}

const DESIGN_MODES = ['Brand System', 'Campaign Deck', 'Spatial Arc'];
const REALTY_MODES = ['Tower & Villa', 'Villa Living', 'Blueprint Grid'];

export function HomePage({ onOpenInquiry }: HomePageProps) {
  const location = useLocation();
  const [designMode, setDesignMode] = useState(0);
  const [realtyMode, setRealtyMode] = useState(0);
  const [activeDestination, setActiveDestination] = useState<StudyDestination>(STUDY_DESTINATIONS[0]);
  const [activeStep, setActiveStep] = useState(0);
  const [selectedContactService, setSelectedContactService] = useState<ServiceName>('Design & Marketing');

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.replace('#', ''));
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 80);
      }
    }
  }, [location.hash]);

  const designVertical = CORE_VERTICALS[0];
  const realEstateVertical = CORE_VERTICALS[1];
  const studyAbroadVertical = CORE_VERTICALS[2];
  const loansVertical = CORE_VERTICALS[3];

  const featuredArticles = [
    BLOG_ARTICLES[0],
    BLOG_ARTICLES[3],
    BLOG_ARTICLES[6],
    BLOG_ARTICLES[9],
  ];

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <SeoHead
        title={SITE_CONFIG.seo.homeTitle}
        description={SITE_CONFIG.seo.homeDescription}
        keywords={SITE_CONFIG.seo.homeKeywords}
        includeFaqSchema
      />

      {/* HERO SECTION */}
      <section className="shiva-hero-bg relative flex items-center overflow-hidden pt-28 pb-16 lg:min-h-[92vh] lg:pt-32 lg:pb-20">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-semibold tracking-[0.14em] text-[#258BEE] uppercase">
              {SITE_CONFIG.sectorsLine}
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.35rem,4.4vw,3.9rem)] font-bold leading-[1.08] tracking-tight text-[#0B1F46]">
              Different needs.
              <span className="mt-1 block bg-gradient-to-r from-[#164A9C] via-[#258BEE] to-[#16B9ED] bg-clip-text text-transparent">
                One vision. Infinite possibilities.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg">
              SHIVA GROUP brings graphic design &amp; digital marketing, residential real estate &amp; interior sales,
              overseas education counselling, and education loan guidance together under one trusted platform in
              Hyderabad, serving Telangana and Andhra Pradesh.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollToSection('what-we-do')}
                className="shiva-gradient-btn inline-flex min-h-[48px] items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white whitespace-nowrap"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('contact-section')}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[#164A9C]/25 bg-white px-6 py-3 text-sm font-semibold text-[#0B1F46] whitespace-nowrap transition-colors hover:border-[#258BEE] hover:bg-[#EAF3FF]/60"
              >
                <span>Connect With Us</span>
              </button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#164A9C]/12 pt-6 text-xs font-medium text-[#64748B]">
              <span>Hyderabad, Telangana</span>
              <span aria-hidden="true">&middot;</span>
              <span>Telangana &amp; Andhra Pradesh</span>
              <span aria-hidden="true">&middot;</span>
              <a href={SITE_CONFIG.phoneHref} className="tabular-nums text-[#164A9C] hover:underline">
                {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
            className="relative lg:col-span-6"
          >
            <div className="relative h-[380px] w-full sm:h-[460px] lg:h-[540px]">
              <ShivaScene3D sceneId="hero" className="h-full w-full rounded-3xl" />
              <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-medium text-[#475569]">
                <span>Move pointer to inspect 3D sculpture</span>
                <span className="hidden text-[#164A9C] sm:inline">SHIVA GROUP Ecosystem</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* WHAT WE DO — SLEEK 4-PILLAR JUMP DIRECTORY (ZERO DUPLICATE CARDS) */}
      <section id="what-we-do" className="border-t border-[#164A9C]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#258BEE] uppercase">
                One Group &middot; Multiple Services
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1F46] sm:text-4xl">
                Connecting people, businesses and opportunities.
              </h2>
            </div>
            <p className="text-base leading-relaxed text-[#475569] lg:col-span-5">
              From building a strong brand and marketing a business to finding residential property, exploring
              international universities or navigating education loans, choose your vertical below to explore in 3D.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VERTICALS.map((vertical) => (
              <button
                key={vertical.id}
                type="button"
                onClick={() => scrollToSection(`vertical-${vertical.id}`)}
                className="group flex items-center justify-between gap-4 rounded-xl border border-[#164A9C]/12 bg-[#F8FBFF] px-5 py-4 text-left transition-all hover:border-[#258BEE] hover:bg-white hover:shadow-sm"
              >
                <div>
                  <span className="font-display text-xs font-bold tabular-nums text-[#258BEE]">
                    {vertical.index}
                  </span>
                  <span className="mt-0.5 block font-display text-base font-bold text-[#0B1F46] group-hover:text-[#164A9C]">
                    {vertical.name}
                  </span>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-[#164A9C] transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FOUR DEEP INTERACTIVE 3D VERTICAL SHOWCASES */}
      <div id="verticals">
        {/* VERTICAL 01 — DESIGN & MARKETING */}
        <section
          id="vertical-design-marketing"
          className="border-t border-[#164A9C]/10 bg-[#F7FAFF] py-20 sm:py-28"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#258BEE] uppercase">
                {designVertical.label}
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0B1F46] sm:text-4xl">
                {designVertical.heading}
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#475569]">
                {designVertical.content.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-2.5 border-y border-[#164A9C]/12 py-6 sm:grid-cols-3">
                {designVertical.services.map((srv) => (
                  <span key={srv} className="text-sm font-medium text-[#0B1F46]">
                    {srv}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onOpenInquiry('Design & Marketing')}
                  className="shiva-gradient-btn inline-flex min-h-[46px] items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap"
                >
                  <span>{designVertical.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <Link
                  to={designVertical.route}
                  className="inline-flex min-h-[46px] items-center gap-1.5 px-3 text-sm font-semibold text-[#164A9C] hover:text-[#258BEE]"
                >
                  <span>Full Service Details</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#164A9C]/12 bg-white shadow-[0_20px_50px_-28px_rgba(11,31,70,0.2)]">
                <div className="h-[360px] w-full bg-gradient-to-b from-[#EAF3FF]/60 to-white sm:h-[430px]">
                  <ShivaScene3D
                    sceneId="design-marketing"
                    interactiveMode={designMode}
                    className="h-full w-full"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#164A9C]/10 bg-white px-4 py-3">
                  <span className="text-xs font-medium text-[#64748B]">Interactive 3D Layout</span>
                  <div className="flex items-center gap-1 rounded-lg bg-[#EAF3FF] p-1">
                    {DESIGN_MODES.map((modeLabel, idx) => (
                      <button
                        key={modeLabel}
                        type="button"
                        onClick={() => setDesignMode(idx)}
                        className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                          designMode === idx
                            ? 'bg-white text-[#164A9C] shadow-sm'
                            : 'text-[#475569] hover:text-[#0B1F46]'
                        }`}
                      >
                        {modeLabel}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* VERTICAL 02 — REAL ESTATE & INTERIORS */}
        <section id="vertical-real-estate" className="shiva-navy-surface py-20 text-white sm:py-28">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#081736]">
                <div className="h-[360px] w-full sm:h-[440px]">
                  <ShivaScene3D
                    sceneId="real-estate"
                    interactiveMode={realtyMode}
                    className="h-full w-full"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#0B1F46] px-4 py-3">
                  <span className="text-xs font-medium text-[#94A3B8]">Architectural Camera</span>
                  <div className="flex items-center gap-1 rounded-lg bg-white/10 p-1">
                    {REALTY_MODES.map((modeLabel, idx) => (
                      <button
                        key={modeLabel}
                        type="button"
                        onClick={() => setRealtyMode(idx)}
                        className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                          realtyMode === idx
                            ? 'bg-[#258BEE] text-white'
                            : 'text-[#CBD5E1] hover:text-white'
                        }`}
                      >
                        {modeLabel}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#16B9ED] uppercase">
                {realEstateVertical.label}
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {realEstateVertical.heading}
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#CBD5E1]">
                {realEstateVertical.content.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-2.5 border-y border-white/12 py-6">
                {realEstateVertical.services.map((srv) => (
                  <span key={srv} className="text-sm font-medium text-[#EAF3FF]">
                    {srv}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onOpenInquiry('Real Estate & Interiors')}
                  className="shiva-gradient-btn inline-flex min-h-[46px] items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap"
                >
                  <span>{realEstateVertical.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <Link
                  to="/real-estate"
                  className="inline-flex min-h-[46px] items-center gap-1.5 px-3 text-sm font-semibold text-[#16B9ED] hover:text-white"
                >
                  <span>Real Estate</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/interiors"
                  className="inline-flex min-h-[46px] items-center gap-1.5 px-3 text-sm font-semibold text-[#CBD5E1] hover:text-white"
                >
                  <span>Interiors</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* VERTICAL 03 — STUDY ABROAD + INTERACTIVE 3D GLOBE */}
        <section
          id="vertical-study-abroad"
          className="border-t border-white/10 bg-[#081736] py-20 text-white sm:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold tracking-[0.12em] text-[#16B9ED] uppercase">
                  {studyAbroadVertical.label}
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {studyAbroadVertical.heading}
                </h2>
                <div className="mt-5 space-y-4 text-base leading-relaxed text-[#CBD5E1]">
                  {studyAbroadVertical.content.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>

                <div className="mt-7 grid grid-cols-2 gap-x-5 gap-y-2.5 border-y border-white/12 py-6">
                  {studyAbroadVertical.services.map((srv) => (
                    <span key={srv} className="text-sm font-medium text-[#EAF3FF]">
                      {srv}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => onOpenInquiry('Study Abroad', `Study in ${activeDestination.name}`)}
                    className="shiva-gradient-btn inline-flex min-h-[46px] items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap"
                  >
                    <span>{studyAbroadVertical.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <Link
                    to={studyAbroadVertical.route}
                    className="inline-flex min-h-[46px] items-center gap-1.5 px-3 text-sm font-semibold text-[#16B9ED] hover:text-white"
                  >
                    <span>Explore Programs</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#0B1F46]">
                  <div className="h-[360px] w-full sm:h-[440px]">
                    <ShivaScene3D
                      sceneId="study-abroad"
                      activeDestinationId={activeDestination.id}
                      onSelectDestination={setActiveDestination}
                      className="h-full w-full"
                    />
                  </div>

                  <div className="border-t border-white/10 bg-[#091A3B] p-4 sm:p-5">
                    <div className="flex flex-wrap gap-1.5">
                      {STUDY_DESTINATIONS.map((dest) => {
                        const selected = dest.id === activeDestination.id;
                        return (
                          <button
                            key={dest.id}
                            type="button"
                            onClick={() => setActiveDestination(dest)}
                            className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                              selected
                                ? 'bg-[#258BEE] text-white'
                                : 'bg-white/8 text-[#CBD5E1] hover:bg-white/15 hover:text-white'
                            }`}
                          >
                            {dest.name}
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-4 flex flex-col justify-between gap-4 border-t border-white/10 pt-4 sm:flex-row sm:items-end">
                      <div>
                        <p className="font-display text-lg font-semibold text-white">
                          {activeDestination.name}
                        </p>
                        <p className="mt-1 text-sm text-[#CBD5E1]">{activeDestination.highlight}</p>
                        <p className="mt-2 text-xs text-[#16B9ED]">
                          {activeDestination.focusAreas.join(' · ')} — {activeDestination.intakeNote}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onOpenInquiry('Study Abroad', `Overseas education in ${activeDestination.name}`)
                        }
                        className="shrink-0 rounded-lg border border-[#16B9ED]/40 bg-[#164A9C]/50 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#258BEE]"
                      >
                        Inquire for {activeDestination.code}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* VERTICAL 04 — EDUCATION LOANS */}
        <section
          id="vertical-education-loans"
          className="bg-gradient-to-b from-[#EAF3FF] to-white py-20 sm:py-28"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#164A9C]/12 bg-white shadow-[0_20px_50px_-28px_rgba(11,31,70,0.18)]">
                <div className="h-[360px] w-full bg-gradient-to-b from-[#EAF3FF]/70 to-white sm:h-[430px]">
                  <ShivaScene3D sceneId="education-loans" className="h-full w-full" />
                </div>
                <div className="flex items-center justify-between border-t border-[#164A9C]/10 bg-white px-5 py-3 text-xs font-medium text-[#64748B]">
                  <span>Progress · Education · Financial Opportunity</span>
                  <span className="text-[#164A9C]">Structured Guidance</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#258BEE] uppercase">
                {loansVertical.label}
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0B1F46] sm:text-4xl">
                {loansVertical.heading}
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#475569]">
                {loansVertical.content.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="mt-7 grid grid-cols-1 gap-y-2.5 border-y border-[#164A9C]/12 py-6 sm:grid-cols-2 sm:gap-x-6">
                {loansVertical.services.map((srv) => (
                  <span key={srv} className="text-sm font-medium text-[#0B1F46]">
                    {srv}
                  </span>
                ))}
              </div>

              {loansVertical.disclaimer && (
                <p className="mt-4 text-xs leading-relaxed text-[#64748B]">{loansVertical.disclaimer}</p>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onOpenInquiry('Education Loans')}
                  className="shiva-gradient-btn inline-flex min-h-[46px] items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap"
                >
                  <span>{loansVertical.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <Link
                  to={loansVertical.route}
                  className="inline-flex min-h-[46px] items-center gap-1.5 px-3 text-sm font-semibold text-[#164A9C] hover:text-[#258BEE]"
                >
                  <span>Loan Guidance Details</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* WHY SHIVA GROUP? */}
      <section className="border-t border-[#164A9C]/10 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#258BEE] uppercase">
              Why SHIVA GROUP
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1F46] sm:text-4xl">
              More than services. A connected approach.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              What makes SHIVA GROUP different is the way we bring diverse services under one platform—focusing on
              understanding requirements, connecting practical solutions and simplifying every step forward.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_SHIVA_ITEMS.map((item) => (
              <div
                key={item.index}
                className="rounded-2xl border border-[#164A9C]/12 bg-[#F8FBFF] p-6 transition-colors hover:border-[#258BEE]/40 hover:bg-white"
              >
                <span className="font-display text-sm font-bold tabular-nums text-[#258BEE]">
                  {item.index}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-[#0B1F46]">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR PROCESS TIMELINE */}
      <section className="bg-[#EAF3FF]/65 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#258BEE] uppercase">
              Our Process
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1F46] sm:text-4xl">
              A clearer path from your need to the right solution.
            </h2>
          </div>

          <div className="relative mt-12">
            <div className="pointer-events-none absolute left-0 right-0 top-7 hidden h-[2px] bg-[#164A9C]/15 lg:block">
              <div
                className="h-full bg-gradient-to-r from-[#164A9C] to-[#16B9ED] transition-[width] duration-300"
                style={{ width: `${((activeStep + 1) / PROCESS_STEPS.length) * 100}%` }}
              />
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
              {PROCESS_STEPS.map((item, idx) => {
                const isSelected = idx === activeStep;
                const isReached = idx <= activeStep;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    onMouseEnter={() => setActiveStep(idx)}
                    className={`group relative flex flex-col items-start rounded-2xl border p-6 text-left transition-all duration-200 ${
                      isSelected
                        ? 'border-[#258BEE] bg-white shadow-[0_18px_38px_-22px_rgba(22,74,156,0.35)]'
                        : 'border-[#164A9C]/12 bg-white/80 hover:border-[#258BEE]/50 hover:bg-white'
                    }`}
                  >
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl font-display text-sm font-bold tabular-nums transition-colors ${
                        isReached
                          ? 'bg-gradient-to-br from-[#164A9C] to-[#258BEE] text-white'
                          : 'bg-[#EAF3FF] text-[#164A9C]'
                      }`}
                    >
                      {item.step}
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-[#0B1F46]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">{item.description}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SHIVA GROUP + 3D NETWORK */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#258BEE] uppercase">
              About SHIVA GROUP
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1F46] sm:text-4xl">
              Different industries. One connected vision.
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#475569]">
              <p>
                SHIVA GROUP is built around the idea that opportunities are easier to explore when the right services,
                information and guidance come together.
              </p>
              <p>
                Operating across creative and digital marketing, real estate and interiors, international education and
                education finance, we make professional services more accessible, understandable and connected across
                Hyderabad, Telangana and Andhra Pradesh.
              </p>
              <p className="font-medium text-[#0B1F46]">
                We believe growth begins with understanding, creativity brings possibilities to life, and meaningful
                relationships build lasting value.
              </p>
            </div>

            <div className="mt-6 border-t border-[#164A9C]/10 pt-5 text-xs leading-relaxed text-[#64748B]">
              <span className="font-semibold text-[#0B1F46]">Serving: </span>
              {SITE_CONFIG.serviceAreas.join(' · ')}
            </div>

            <div className="mt-6">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#164A9C] hover:text-[#258BEE]"
              >
                <span>Read More About Our Vision</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-[360px] w-full overflow-hidden rounded-2xl border border-[#164A9C]/12 bg-gradient-to-br from-[#EAF3FF] via-white to-[#EAF3FF] sm:h-[430px]">
              <ShivaScene3D sceneId="about-network" className="h-full w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* INSIGHTS / BLOG PREVIEW */}
      <section className="border-t border-[#164A9C]/10 bg-[#F7FAFF] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#258BEE] uppercase">
                Insights &amp; Guides
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1F46] sm:text-4xl">
                Insights for your next move.
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#164A9C] hover:text-[#258BEE]"
            >
              <span>View All 12 Articles</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {featuredArticles.map((article) => (
              <Link
                key={article.slug}
                to={`/blog/${article.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#164A9C]/12 bg-white transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <EditorialArtwork verticalId={article.verticalId} />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#64748B]">
                      <span className="font-medium text-[#258BEE]">{article.category}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-[#0B1F46] group-hover:text-[#164A9C]">
                      {article.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#475569]">
                      {article.excerpt}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#164A9C]">
                    <span>Read Guide</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ ACCORDION */}
      <FaqSection />

      {/* UNIFIED INTERACTIVE SERVICE SELECTOR + CONTACT SECTION (ZERO DUPLICATION) */}
      <section
        id="contact-section"
        className="border-t border-[#164A9C]/10 bg-gradient-to-b from-[#EAF3FF] to-[#DCEBFF] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#258BEE] uppercase">
              Start Your Conversation
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1F46] sm:text-4xl">
              What are you looking for today?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              Select your requirement below to pre-populate the inquiry form, or reach our Hyderabad team directly by
              phone, WhatsApp, or email.
            </p>
          </div>

          {/* 4 Interactive Requirement Cards */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SELECTOR_OPTIONS.map((option) => {
              const active = selectedContactService === option.service;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelectedContactService(option.service)}
                  className={`flex flex-col items-start rounded-2xl border p-5 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#258BEE] ${
                    active
                      ? 'border-[#164A9C] bg-[#0B1F46] text-white shadow-lg shadow-[#0B1F46]/15'
                      : 'border-[#164A9C]/15 bg-white/90 text-[#0B1F46] hover:border-[#258BEE] hover:bg-white'
                  }`}
                >
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-lg font-display text-lg ${
                      active ? 'bg-[#258BEE] text-white' : 'bg-[#EAF3FF] text-[#164A9C]'
                    }`}
                    aria-hidden="true"
                  >
                    {option.symbol}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold">{option.title}</h3>
                  <p className={`mt-1 text-xs leading-relaxed ${active ? 'text-[#EAF3FF]' : 'text-[#475569]'}`}>
                    {option.prompt}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Direct Channels + Pre-Populated Inquiry Form */}
          <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="space-y-3.5 lg:col-span-5">
              <a
                href={SITE_CONFIG.phoneHref}
                className="flex items-center gap-4 rounded-xl border border-[#164A9C]/12 bg-white/90 p-4 transition-colors hover:border-[#258BEE] hover:bg-white"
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
                href={buildWhatsAppUrl(selectedContactService)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-xl border border-[#164A9C]/12 bg-white/90 p-4 transition-colors hover:border-[#258BEE] hover:bg-white"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF3FF] text-[#164A9C]">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs font-medium text-[#64748B]">WhatsApp Us</span>
                  <span className="font-display text-sm font-semibold text-[#0B1F46]">
                    Direct Chat ({SITE_CONFIG.phoneDisplay})
                  </span>
                </div>
              </a>

              <a
                href={SITE_CONFIG.emailHref}
                className="flex items-center gap-4 rounded-xl border border-[#164A9C]/12 bg-white/90 p-4 transition-colors hover:border-[#258BEE] hover:bg-white"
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

              <div className="flex items-start gap-4 rounded-xl border border-[#164A9C]/10 bg-white/65 p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF3FF] text-[#164A9C]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs font-medium text-[#64748B]">Operating Region</span>
                  <span className="text-sm font-medium text-[#0B1F46]">{SITE_CONFIG.address}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <InquiryForm
                defaultService={selectedContactService}
                submitLabel="Send Your Inquiry"
                showContactAlternatives={false}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
