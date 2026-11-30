import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BLOG_ARTICLES, BLOG_CATEGORIES, type BlogCategory } from '../data/blogData';
import { SeoHead } from '../components/SeoHead';
import { EditorialArtwork } from '../components/EditorialArtwork';

export function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | BlogCategory>('All');

  const filteredArticles =
    selectedCategory === 'All'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((a) => a.category === selectedCategory);

  return (
    <>
      <SeoHead
        title="Insights & Guides | Branding, Real Estate, Study Abroad & Loans | SHIVA GROUP"
        description="Read practical guides from SHIVA GROUP covering branding, digital marketing, Hyderabad real estate, interior living, overseas education, and education loans."
        keywords={[
          'Branding tips Hyderabad',
          'Hyderabad real estate guide',
          'Study abroad guide India',
          'Overseas education loan guide',
        ]}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/blog' },
        ]}
      />

      <section className="shiva-hero-bg pt-28 pb-14 sm:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#258BEE] uppercase">
            SHIVA GROUP Insights
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.2rem,4vw,3.4rem)] font-bold tracking-tight text-[#0B1F46]">
            Insights for your next move.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            Practical, research-grounded perspectives across brand growth, Hyderabad property decisions, international
            admissions, and student education financing.
          </p>

          {/* Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter insights by category"
            className="mt-8 flex flex-wrap items-center gap-1.5 rounded-xl bg-white/85 p-1.5 border border-[#164A9C]/12"
          >
            {(['All', ...BLOG_CATEGORIES] as const).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#164A9C] text-white'
                      : 'text-[#475569] hover:bg-[#EAF3FF] hover:text-[#0B1F46]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium text-[#64748B] tabular-nums">
            Showing {filteredArticles.length} {filteredArticles.length === 1 ? 'article' : 'articles'}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article) => (
              <Link
                key={article.slug}
                to={`/blog/${article.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#164A9C]/12 bg-white transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <EditorialArtwork verticalId={article.verticalId} />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                      <span className="font-semibold text-[#258BEE]">{article.category}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{article.publishDate}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h2 className="mt-3 font-display text-xl font-bold leading-snug text-[#0B1F46] group-hover:text-[#164A9C]">
                      {article.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">{article.excerpt}</p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#164A9C]/10 pt-4 text-xs font-semibold text-[#164A9C]">
                    <span>{article.author}</span>
                    <span className="inline-flex items-center gap-1">
                      Read Article
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
