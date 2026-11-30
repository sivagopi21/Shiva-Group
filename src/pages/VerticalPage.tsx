import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import {
  CORE_VERTICALS,
  INTERIORS_VERTICAL,
  PROCESS_STEPS,
  STUDY_DESTINATIONS,
  type ServiceName,
  type StudyDestination,
  type VerticalData,
} from '../data/siteData';
import { BLOG_ARTICLES } from '../data/blogData';
import { SeoHead } from '../components/SeoHead';
import { ShivaScene3D } from '../components/three/ShivaScenes';
import { InquiryForm } from '../components/InquiryForm';
import { FaqSection } from '../components/FaqSection';
import { EditorialArtwork } from '../components/EditorialArtwork';

interface VerticalPageProps {
  verticalId: VerticalData['id'];
  onOpenInquiry: (service?: ServiceName, subTopic?: string) => void;
}

export function VerticalPage({ verticalId, onOpenInquiry }: VerticalPageProps) {
  const vertical: VerticalData =
    verticalId === 'interiors'
      ? INTERIORS_VERTICAL
      : CORE_VERTICALS.find((v) => v.id === verticalId) ?? CORE_VERTICALS[0];

  const [sceneMode, setSceneMode] = useState(0);
  const [selectedDest, setSelectedDest] = useState<StudyDestination>(STUDY_DESTINATIONS[0]);

  const blogVerticalKey = vertical.id === 'interiors' ? 'real-estate' : vertical.id;
  const relatedArticles = BLOG_ARTICLES.filter((a) => a.verticalId === blogVerticalKey);

  const faqCategory =
    vertical.id === 'design-marketing'
      ? 'Design & Marketing'
      : vertical.id === 'real-estate' || vertical.id === 'interiors'
      ? 'Real Estate'
      : vertical.id === 'study-abroad'
      ? 'Study Abroad'
      : 'Education Loans';

  const isDarkHero = vertical.id === 'real-estate' || vertical.id === 'study-abroad';

  return (
    <>
      <SeoHead
        title={vertical.seoTitle}
        description={vertical.seoDescription}
        keywords={vertical.keywords}
        includeFaqSchema
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: vertical.name, path: vertical.route },
        ]}
        serviceSchema={{
          name: `${vertical.name} in Hyderabad — SHIVA GROUP`,
          description: vertical.seoDescription,
          services: vertical.services,
        }}
      />

      {/* Hero Section */}
      <section
        className={`pt-28 pb-16 sm:pt-32 sm:pb-20 ${
          isDarkHero ? 'shiva-navy-surface text-white' : 'shiva-hero-bg text-[#0B1F46]'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors ${
              isDarkHero ? 'text-[#16B9ED] hover:text-white' : 'text-[#164A9C] hover:text-[#258BEE]'
            }`}
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All SHIVA GROUP Verticals</span>
          </Link>

          <div className="mt-6 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p
                className={`text-xs font-semibold tracking-[0.14em] uppercase ${
                  isDarkHero ? 'text-[#16B9ED]' : 'text-[#258BEE]'
                }`}
              >
                {vertical.label}
              </p>
              <h1 className="mt-3 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-bold leading-[1.1] tracking-tight">
                {vertical.heading}
              </h1>
              <div
                className={`mt-5 space-y-4 text-base leading-relaxed ${
                  isDarkHero ? 'text-[#CBD5E1]' : 'text-[#475569]'
                }`}
              >
                {vertical.content.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#vertical-inquiry"
                  className="shiva-gradient-btn inline-flex min-h-[46px] items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap"
                >
                  <span>{vertical.funnelAction}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                {vertical.id === 'real-estate' && (
                  <Link
                    to="/interiors"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    <span>Explore Interiors</span>
                  </Link>
                )}
                {vertical.id === 'interiors' && (
                  <Link
                    to="/real-estate"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#164A9C]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1F46] transition-colors hover:bg-[#EAF3FF]"
                  >
                    <span>View Real Estate Sales</span>
                  </Link>
                )}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div
                className={`overflow-hidden rounded-2xl border ${
                  isDarkHero
                    ? 'border-white/12 bg-[#081736]'
                    : 'border-[#164A9C]/12 bg-white shadow-[0_20px_50px_-28px_rgba(11,31,70,0.2)]'
                }`}
              >
                <div className="h-[360px] w-full sm:h-[430px]">
                  <ShivaScene3D
                    sceneId={vertical.sceneId}
                    interactiveMode={sceneMode}
                    activeDestinationId={vertical.id === 'study-abroad' ? selectedDest.id : undefined}
                    onSelectDestination={vertical.id === 'study-abroad' ? setSelectedDest : undefined}
                    className="h-full w-full"
                  />
                </div>
                {(vertical.id === 'design-marketing' ||
                  vertical.id === 'real-estate' ||
                  vertical.id === 'interiors') && (
                  <div
                    className={`flex items-center justify-between border-t px-4 py-3 ${
                      isDarkHero ? 'border-white/10 bg-[#0B1F46]' : 'border-[#164A9C]/10 bg-white'
                    }`}
                  >
                    <span className={`text-xs font-medium ${isDarkHero ? 'text-[#94A3B8]' : 'text-[#64748B]'}`}>
                      Interactive 3D View
                    </span>
                    <div className="flex gap-1">
                      {[0, 1, 2].map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setSceneMode(m)}
                          className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                            sceneMode === m
                              ? 'bg-[#258BEE] text-white'
                              : isDarkHero
                              ? 'bg-white/10 text-[#CBD5E1]'
                              : 'bg-[#EAF3FF] text-[#164A9C]'
                          }`}
                        >
                          View {m + 1}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Deliverables Grid */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#258BEE] uppercase">
              What We Offer
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1F46]">
              Comprehensive {vertical.name} capabilities.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {vertical.services.map((srv) => (
              <div
                key={srv}
                className="flex items-start justify-between gap-4 rounded-xl border border-[#164A9C]/12 bg-[#F8FBFF] p-5"
              >
                <div className="flex items-start gap-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#258BEE]" aria-hidden="true" />
                  <span className="font-display text-base font-semibold text-[#0B1F46]">{srv}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenInquiry(vertical.serviceOption, srv)}
                  className="shrink-0 text-xs font-semibold text-[#164A9C] hover:text-[#258BEE]"
                >
                  Inquire
                </button>
              </div>
            ))}
          </div>

          {vertical.disclaimer && (
            <div className="mt-8 rounded-xl border border-[#164A9C]/15 bg-[#EAF3FF]/60 p-5 text-sm leading-relaxed text-[#334155]">
              <strong className="font-semibold text-[#0B1F46]">Important Financing Note: </strong>
              {vertical.disclaimer}
            </div>
          )}
        </div>
      </section>

      {/* Study Abroad Destinations Explorer (only on /study-abroad) */}
      {vertical.id === 'study-abroad' && (
        <section className="border-t border-[#164A9C]/10 bg-[#F7FAFF] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#258BEE] uppercase">
                Global Study Destinations
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1F46]">
                Explore international education corridors.
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {STUDY_DESTINATIONS.map((dest) => {
                const active = selectedDest.id === dest.id;
                return (
                  <div
                    key={dest.id}
                    className={`flex flex-col justify-between rounded-2xl border p-6 transition-colors ${
                      active
                        ? 'border-[#258BEE] bg-white shadow-sm'
                        : 'border-[#164A9C]/12 bg-white hover:border-[#258BEE]/50'
                    }`}
                  >
                    <div>
                      <span className="text-xs font-semibold text-[#258BEE]">{dest.code}</span>
                      <h3 className="mt-1 font-display text-xl font-bold text-[#0B1F46]">{dest.name}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569]">{dest.highlight}</p>
                      <p className="mt-3 text-xs font-medium text-[#64748B]">
                        {dest.focusAreas.join(' · ')}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedDest(dest);
                        onOpenInquiry('Study Abroad', `Study in ${dest.name}`);
                      }}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#164A9C] hover:text-[#258BEE]"
                    >
                      <span>Start Profile for {dest.name}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* How We Work Strip */}
      <section className="border-t border-[#164A9C]/10 bg-[#EAF3FF]/50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <div key={step.step} className="rounded-xl bg-white p-5 border border-[#164A9C]/10">
                <span className="font-display text-xs font-bold tabular-nums text-[#258BEE]">{step.step}</span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#0B1F46]">{step.title}</h3>
                <p className="mt-1.5 text-sm text-[#475569]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Insights */}
      {relatedArticles.length > 0 && (
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#258BEE] uppercase">
                  Related Reading
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#0B1F46] sm:text-3xl">
                  Guides &amp; Insights
                </h2>
              </div>
              <Link to="/blog" className="text-sm font-semibold text-[#164A9C] hover:text-[#258BEE]">
                All Articles
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedArticles.map((article) => (
                <Link
                  key={article.slug}
                  to={`/blog/${article.slug}`}
                  className="group overflow-hidden rounded-2xl border border-[#164A9C]/12 bg-white transition-transform hover:-translate-y-1"
                >
                  <div className="aspect-[16/9] w-full">
                    <EditorialArtwork verticalId={article.verticalId} />
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-[#64748B]">
                      <span className="font-medium text-[#258BEE]">{article.category}</span> · {article.readTime}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-bold text-[#0B1F46] group-hover:text-[#164A9C]">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#475569]">{article.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Vertical FAQs */}
      <FaqSection initialCategory={faqCategory} showCategoryTabs={false} />

      {/* Dedicated Vertical Conversion Funnel */}
      <section
        id="vertical-inquiry"
        className="border-t border-[#164A9C]/10 bg-gradient-to-b from-[#EAF3FF] to-[#DCEBFF] py-20"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#258BEE] uppercase">
              {vertical.name}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1F46]">
              {vertical.funnelTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">{vertical.funnelSubtitle}</p>
          </div>
          <div className="lg:col-span-7">
            <InquiryForm
              defaultService={vertical.serviceOption}
              defaultSubTopic={vertical.id === 'interiors' ? 'Interior Sales & Solutions' : ''}
              submitLabel={vertical.funnelAction}
            />
          </div>
        </div>
      </section>
    </>
  );
}
