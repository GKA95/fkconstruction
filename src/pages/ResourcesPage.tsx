import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { SITE_IMAGES } from '../config/images';
import { RESOURCE_ARTICLES } from '../data/content';
import { AppLink, useRouter } from '../context/RouterContext';
import { SafeImage } from '../components/SafeImage';

export function ResourcesPage() {
  const { pathname } = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const slug = pathname.startsWith('/resources/') ? pathname.replace('/resources/', '') : null;
  const activeArticle = slug ? RESOURCE_ARTICLES.find((a) => a.slug === slug) : null;

  if (activeArticle) {
    const img = SITE_IMAGES[activeArticle.imageKey];
    return (
      <div className="bg-[#F8F7F3]">
        <section className="bg-[#101D2C] text-white py-12 sm:py-16 border-b border-[#1E3148]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <AppLink
              to="/resources"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#D4A437] hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Construction Resources</span>
            </AppLink>

            <div className="flex items-center gap-2 text-xs text-slate-300">
              <span>{activeArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readTime}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              {activeArticle.title}
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">{activeArticle.summary}</p>
          </div>
        </section>

        <article className="py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="aspect-[16/9] bg-[#101D2C] border border-slate-200 overflow-hidden">
              <SafeImage
                src={img.src}
                alt={img.alt}
                fallbackTitle={activeArticle.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="bg-white border border-slate-200 p-6 sm:p-10 space-y-8">
              {activeArticle.sections.map((section) => (
                <section key={section.heading} className="space-y-3">
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#101D2C]">
                    {section.heading}
                  </h2>
                  {section.body.map((paragraph) => (
                    <p key={paragraph} className="text-base text-[#64748B] leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </section>
              ))}

              <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm text-[#64748B]">
                  Ready to discuss your plot or drawings in Ashaiman or Greater Accra?
                </p>
                <AppLink
                  to="/quote"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-[#D4A437] text-[#101D2C] hover:bg-[#c3942c] transition-colors whitespace-nowrap"
                >
                  <span>Request a Quotation</span>
                  <ArrowRight className="w-4 h-4" />
                </AppLink>
              </div>
            </div>
          </div>
        </article>
      </div>
    );
  }

  const categories = ['All', ...Array.from(new Set(RESOURCE_ARTICLES.map((a) => a.category)))];
  const filteredArticles =
    selectedCategory === 'All'
      ? RESOURCE_ARTICLES
      : RESOURCE_ARTICLES.filter((a) => a.category === selectedCategory);

  return (
    <div className="bg-[#F8F7F3]">
      <section className="bg-[#101D2C] text-white py-14 sm:py-20 border-b border-[#1E3148]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D4A437]">
            <BookOpen className="w-4 h-4" />
            <span>Construction Resource Centre</span>
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight max-w-3xl">
            Practical Guides to Building in Ghana
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Educational articles covering planning, construction stages, budgeting in Ghana cedis,
            contractor selection, and building while living abroad.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div
            role="group"
            aria-label="Filter articles by topic"
            className="flex flex-wrap items-center gap-1.5 bg-white border border-slate-200 p-1.5 w-fit"
          >
            {categories.map((cat) => {
              const active = cat === selectedCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#101D2C] text-white'
                      : 'text-[#64748B] hover:text-[#101D2C] hover:bg-[#F8F7F3]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => {
              const img = SITE_IMAGES[article.imageKey];
              return (
                <article
                  key={article.slug}
                  className="bg-white border border-slate-200 flex flex-col justify-between group"
                >
                  <div>
                    <div className="aspect-[16/10] bg-[#101D2C] overflow-hidden">
                      <SafeImage
                        src={img.src}
                        alt={img.alt}
                        fallbackTitle={article.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6 space-y-3">
                      <div className="text-xs text-[#64748B] flex items-center gap-2">
                        <span>{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h2 className="font-display text-xl font-bold text-[#101D2C]">
                        {article.title}
                      </h2>
                      <p className="text-sm text-[#64748B] leading-relaxed">{article.summary}</p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 border-t border-slate-100">
                    <AppLink
                      to={`/resources/${article.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#101D2C] hover:text-[#D4A437] transition-colors"
                    >
                      <span>Read Guide</span>
                      <ArrowRight className="w-4 h-4" />
                    </AppLink>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
