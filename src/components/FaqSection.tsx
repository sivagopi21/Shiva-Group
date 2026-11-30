import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, type FaqItem } from '../data/siteData';

type CategoryFilter = 'All' | FaqItem['category'];

const CATEGORIES: CategoryFilter[] = [
  'All',
  'General',
  'Design & Marketing',
  'Real Estate',
  'Study Abroad',
  'Education Loans',
];

interface FaqSectionProps {
  initialCategory?: CategoryFilter;
  showCategoryTabs?: boolean;
}

export function FaqSection({ initialCategory = 'All', showCategoryTabs = true }: FaqSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>(initialCategory);
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const visibleItems =
    selectedCategory === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section id="faq" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#258BEE]">
            Frequently Asked Questions
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1F46] sm:text-4xl">
            Clear answers before you take the next step.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475569]">
            Everything you need to know about working with SHIVA GROUP across Hyderabad, Telangana and Andhra Pradesh.
          </p>
        </div>

        {showCategoryTabs && (
          <div
            role="tablist"
            aria-label="FAQ categories"
            className="mt-8 flex flex-wrap items-center gap-1.5 rounded-xl bg-[#EAF3FF]/75 p-1.5"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(category);
                    const first =
                      category === 'All'
                        ? FAQ_ITEMS[0]
                        : FAQ_ITEMS.find((i) => i.category === category);
                    setOpenId(first?.id ?? null);
                  }}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-white text-[#164A9C] shadow-sm'
                      : 'text-[#475569] hover:text-[#0B1F46]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-8 divide-y divide-[#164A9C]/12 border-y border-[#164A9C]/12">
          {visibleItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-start justify-between gap-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#258BEE] rounded"
                >
                  <div>
                    <span className="block text-xs font-medium text-[#258BEE]">{item.category}</span>
                    <span className="mt-1 block font-display text-lg font-semibold text-[#0B1F46]">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`mt-1 h-5 w-5 shrink-0 text-[#164A9C] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#475569] sm:text-base">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
