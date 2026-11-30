import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/blogData';
import type { ServiceName } from '../data/siteData';
import { SeoHead } from '../components/SeoHead';
import { EditorialArtwork } from '../components/EditorialArtwork';

interface BlogArticlePageProps {
  onOpenInquiry: (service?: ServiceName, subTopic?: string) => void;
}

export function BlogArticlePage({ onOpenInquiry }: BlogArticlePageProps) {
  const { slug } = useParams<{ slug: string }>();
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-36 text-center">
        <h1 className="font-display text-3xl font-bold text-[#0B1F46]">Article Not Found</h1>
        <p className="mt-3 text-base text-[#475569]">
          The insight you are looking for may have moved. Browse all guides from SHIVA GROUP below.
        </p>
        <Link
          to="/blog"
          className="shiva-gradient-btn mt-6 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Insights</span>
        </Link>
      </section>
    );
  }

  const related = BLOG_ARTICLES.filter((a) => article.relatedSlugs.includes(a.slug));

  return (
    <>
      <SeoHead
        title={article.seoTitle}
        description={article.metaDescription}
        keywords={[article.category, article.verticalName, 'SHIVA GROUP Hyderabad', 'Telangana']}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/blog' },
          { name: article.title, path: `/blog/${article.slug}` },
        ]}
        articleSchema={{
          headline: article.title,
          description: article.metaDescription,
          author: article.author,
          datePublished: article.publishDate,
        }}
      />

      <article className="bg-white pt-28 pb-20 sm:pt-32">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#164A9C] hover:text-[#258BEE]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Insights</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
            <span className="font-semibold text-[#258BEE]">{article.category}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{article.publishDate}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{article.readTime}</span>
            <span aria-hidden="true">&middot;</span>
            <span>By {article.author}</span>
          </div>

          <h1 className="mt-3 font-display text-[clamp(2rem,3.8vw,3.1rem)] font-bold leading-[1.12] tracking-tight text-[#0B1F46]">
            {article.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#475569]">{article.excerpt}</p>

          <div className="mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#164A9C]/12">
            <EditorialArtwork verticalId={article.verticalId} />
          </div>

          {/* Structured Article Sections */}
          <div className="mt-10 space-y-9">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl font-bold text-[#0B1F46]">{section.heading}</h2>
                <div className="mt-3 space-y-4 text-base leading-[1.75] text-[#334155]">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Contextual CTA Box */}
          <div className="mt-14 rounded-2xl border border-[#164A9C]/15 bg-[#EAF3FF] p-7 sm:p-8">
            <p className="text-xs font-semibold tracking-wide text-[#258BEE]">{article.verticalName}</p>
            <h3 className="mt-2 font-display text-2xl font-bold text-[#0B1F46]">{article.ctaHeading}</h3>
            <div className="mt-5 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenInquiry(article.verticalName, article.title)}
                className="shiva-gradient-btn inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white"
              >
                <span>{article.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <Link
                to={article.verticalRoute}
                className="inline-flex min-h-[44px] items-center rounded-lg border border-[#164A9C]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1F46] hover:bg-[#F8FBFF]"
              >
                Explore {article.verticalName} Page
              </Link>
            </div>
          </div>

          {/* Related Articles */}
          {related.length > 0 && (
            <div className="mt-16 border-t border-[#164A9C]/12 pt-12">
              <h2 className="font-display text-2xl font-bold text-[#0B1F46]">Related Articles</h2>
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={`/blog/${rel.slug}`}
                    className="group rounded-2xl border border-[#164A9C]/12 bg-[#F8FBFF] p-5 transition-colors hover:border-[#258BEE]/50 hover:bg-white"
                  >
                    <span className="text-xs font-semibold text-[#258BEE]">{rel.category}</span>
                    <h3 className="mt-2 font-display text-lg font-bold text-[#0B1F46] group-hover:text-[#164A9C]">
                      {rel.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#475569]">{rel.excerpt}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </>
  );
}
