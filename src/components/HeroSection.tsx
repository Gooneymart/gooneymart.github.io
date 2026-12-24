import React from 'react';
import { ArrowRight, Globe } from 'lucide-react';
import { Language, SiteCopy } from '../data/bilingualContent';
import { SafeImage } from './SafeImage';
import heroSiliconImg from '../assets/images/hero_albatross_silicon_1796386427417.jpg';

interface HeroSectionProps {
  copy: SiteCopy;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onRequestEvaluation: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  copy,
  lang,
  onChangeLang,
  onRequestEvaluation,
}) => {
  return (
    <section id="top" className="border-b border-[#E5E5E0] bg-[#FAFAF8]">
      <div className="mx-auto max-w-[1200px] px-6 pt-8 pb-12 lg:pt-12 lg:pb-16">
        {/* Top Utility Strip inside Hero: Regional Identity + Bilingual Segmented Control */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E5E0] pb-4">
          <p className="text-xs font-medium tracking-wide text-[#4A4F4B]">
            {copy.hero.originLine}
          </p>

          <div
            role="group"
            aria-label="Language selection"
            className="inline-flex items-center gap-1 rounded-md border border-[#E5E5E0] bg-[#F2F2ED] p-1"
          >
            <Globe className="ml-2 mr-1 h-3.5 w-3.5 text-[#166534]" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`rounded px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#C2410C] ${
                lang === 'en'
                  ? 'bg-white text-[#141715] shadow-xs'
                  : 'text-[#4A4F4B] hover:text-[#141715]'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('zh')}
              className={`rounded px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#C2410C] ${
                lang === 'zh'
                  ? 'bg-white text-[#141715] shadow-xs'
                  : 'text-[#4A4F4B] hover:text-[#141715]'
              }`}
            >
              中文
            </button>
          </div>
        </div>

        {/* 2-Column Hero Split with Balanced items-stretch */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <h1
                className="font-display font-bold tracking-tight text-[#141715] text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)', lineHeight: 1.08 }}
              >
                {copy.hero.headline}
              </h1>
              <p className="mt-5 max-w-[62ch] text-base leading-relaxed text-[#3F4540] sm:text-[17px]">
                {copy.hero.subheadline}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onRequestEvaluation}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#C2410C] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#9A3412] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
              >
                <span>{copy.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#albatross"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#166534] hover:text-[#14532D] whitespace-nowrap shrink-0 underline decoration-[#166534]/40 underline-offset-4 hover:decoration-[#166534] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#166534]"
              >
                <span>{copy.hero.secondaryCta}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="relative h-full overflow-hidden rounded-lg border border-[#E5E5E0] bg-[#141715]">
              <SafeImage
                src={heroSiliconImg}
                alt="Albatross Xzxt silicon die mounted on ceramic substrate with copper wire bonds"
                fallbackTitle="Albatross Xzxt Silicon Die"
                fallbackSubtitle="Gooneymart Silicon Sdn Bhd · 天翁硅坊"
                className="aspect-video w-full object-cover lg:aspect-auto lg:h-full"
              />
              <figcaption className="border-t border-white/10 bg-[#141715]/90 px-4 py-2.5 text-xs font-medium text-neutral-200">
                {copy.hero.imageCaption}
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column TRL 4 & IP Capability Strip */}
        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[#E5E5E0] bg-[#E5E5E0] sm:grid-cols-2 lg:grid-cols-4">
          {copy.hero.kpis.map((kpi, idx) => (
            <div key={idx} className="bg-white p-5">
              <p className="font-mono text-lg xl:text-xl font-semibold tracking-tight text-[#C2410C] tabular-nums">
                {kpi.value}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#141715]">
                {kpi.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#525853]">
                {kpi.context}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
