import React, { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  NewsArticle,
  NewsCategory,
  RoadmapTrack,
  SiteCopy,
} from '../data/bilingualContent';

interface RoadmapNewsSectionProps {
  copy: SiteCopy;
}

export const RoadmapNewsSection: React.FC<RoadmapNewsSectionProps> = ({ copy }) => {
  const [activeTrack, setActiveTrack] = useState<RoadmapTrack>('all');
  const [activeCategory, setActiveCategory] = useState<NewsCategory>('all');
  const [openArticle, setOpenArticle] = useState<NewsArticle | null>(null);

  const filteredMilestones =
    activeTrack === 'all'
      ? copy.roadmap.milestones
      : copy.roadmap.milestones.filter((m) => m.track === activeTrack);

  const filteredArticles =
    activeCategory === 'all'
      ? copy.news.articles
      : copy.news.articles.filter((a) => a.category === activeCategory);

  useEffect(() => {
    if (!openArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenArticle(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [openArticle]);

  return (
    <>
      {/* Section 04: Engineering Roadmap */}
      <section id="roadmap" className="border-b border-[#E5E5E0] bg-[#FAFAF8] py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#166534]">
                {copy.roadmap.sectionIndex}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#141715] sm:text-4xl text-balance">
                {copy.roadmap.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#3F4540]">
                {copy.roadmap.subtitle}
              </p>
            </div>

            {/* Interactive Track Filter */}
            <div
              role="group"
              aria-label="Roadmap track filter"
              className="flex flex-wrap items-center gap-1 self-start rounded-lg border border-[#E5E5E0] bg-[#F2F2ED] p-1"
            >
              {copy.roadmap.tracks.map((track) => {
                const selected = activeTrack === track.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => setActiveTrack(track.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#C2410C] ${
                      selected
                        ? 'bg-white text-[#141715] shadow-xs'
                        : 'text-[#4A4F4B] hover:text-[#141715]'
                    }`}
                  >
                    {track.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Structured Milestone Rows */}
          <div className="mt-10 divide-y divide-[#E5E5E0] rounded-lg border border-[#E5E5E0] bg-white">
            {filteredMilestones.map((milestone) => (
              <div
                key={milestone.id}
                className="grid grid-cols-1 gap-4 p-6 md:grid-cols-12 md:items-start"
              >
                <div className="md:col-span-3">
                  <p className="font-mono text-base font-semibold text-[#C2410C] tabular-nums">
                    {milestone.quarter}
                  </p>
                  <p className="mt-1 text-xs text-[#525853]">
                    <span>{milestone.trackLabel}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span className="font-semibold text-[#166534]">
                      {milestone.statusLabel}
                    </span>
                  </p>
                </div>

                <div className="md:col-span-6">
                  <h3 className="font-display text-lg font-bold text-[#141715]">
                    {milestone.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4A4F4B]">
                    {milestone.description}
                  </p>
                </div>

                <div className="md:col-span-3 md:text-right">
                  <p className="font-mono text-xs text-[#3F4540]">
                    {milestone.deliverable}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 05: News & Dispatches */}
      <section id="news" className="border-b border-[#E5E5E0] bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#C2410C]">
                {copy.news.sectionIndex}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#141715] sm:text-4xl text-balance">
                {copy.news.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#3F4540]">
                {copy.news.subtitle}
              </p>
            </div>

            {/* Interactive News Category Filter */}
            <div
              role="group"
              aria-label="News category filter"
              className="flex flex-wrap items-center gap-1 self-start rounded-lg border border-[#E5E5E0] bg-[#F2F2ED] p-1"
            >
              {copy.news.categories.map((cat) => {
                const selected = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#C2410C] ${
                      selected
                        ? 'bg-white text-[#141715] shadow-xs'
                        : 'text-[#4A4F4B] hover:text-[#141715]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Editorial News Cards (Clean Unboxed Metadata, No Pill Sandwiches) */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                className="flex flex-col justify-between rounded-lg border border-[#E5E5E0] bg-[#FAFAF8] p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#525853]">
                    <span className="font-semibold text-[#166534]">
                      {article.categoryLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <time className="tabular-nums">{article.date}</time>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold leading-snug text-[#141715]">
                    {article.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A4F4B]">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#E5E5E0] pt-4 flex items-center justify-between">
                  <span className="text-xs text-[#525853]">{article.location}</span>
                  <button
                    type="button"
                    onClick={() => setOpenArticle(article)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#C2410C] hover:text-[#9A3412] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
                  >
                    <span>{copy.news.readMoreLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Accessible Article Reader Modal */}
      {openArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          onClick={() => setOpenArticle(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-[#E5E5E0] bg-white p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E5E5E0] pb-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#525853]">
                <span className="font-semibold text-[#166534]">
                  {openArticle.categoryLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{openArticle.date}</span>
                <span aria-hidden="true">·</span>
                <span>{openArticle.location}</span>
              </div>

              <button
                type="button"
                onClick={() => setOpenArticle(null)}
                aria-label={copy.news.closeLabel}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#E5E5E0] text-[#141715] hover:bg-[#FAFAF8] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <h3
              id="article-modal-title"
              className="mt-5 font-display text-2xl font-bold leading-snug text-[#141715]"
            >
              {openArticle.title}
            </h3>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#2D322E] sm:text-base">
              {openArticle.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 border-t border-[#E5E5E0] pt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setOpenArticle(null)}
                className="rounded-md bg-[#141715] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2A2F2C] cursor-pointer"
              >
                {copy.news.closeLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
