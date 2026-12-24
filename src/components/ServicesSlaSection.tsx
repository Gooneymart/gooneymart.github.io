import React from 'react';
import { ArrowRight, Layers, ShieldCheck, AlertCircle } from 'lucide-react';
import { SiteCopy } from '../data/bilingualContent';
import { SafeImage } from './SafeImage';
import sabahLabImg from '../assets/images/sabah_design_lab_1796386429175.jpg';
import fpgaBenchImg from '../assets/images/validation_fpga_bench_1796386430361.jpg';

interface ServicesSlaSectionProps {
  copy: SiteCopy;
  onSelectContractService: (serviceId: string, serviceTitle: string) => void;
  onSelectEngagementTrack: (trackId: string, trackName: string) => void;
}

export const ServicesSlaSection: React.FC<ServicesSlaSectionProps> = ({
  copy,
  onSelectContractService,
  onSelectEngagementTrack,
}) => {
  return (
    <section id="services" className="border-b border-[#E5E5E0] bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#C2410C]">
            {copy.services.sectionIndex}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#141715] sm:text-4xl text-balance">
            {copy.services.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#3F4540]">
            {copy.services.subtitle}
          </p>
        </div>

        {/* Fixed-Scope Contract Services (Built on gooney-r0) */}
        <div className="mt-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h3 className="font-display text-2xl font-bold tracking-tight text-[#141715]">
                {copy.services.contractHeading}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4A4F4B]">
                {copy.services.contractLead}
              </p>
            </div>
            <a
              href={`mailto:${copy.brand.email}?subject=Gooneymart%20Silicon%20SOW%20Inquiry`}
              className="inline-flex min-h-[40px] items-center gap-2 self-start rounded-md bg-[#C2410C] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#9A3412] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
            >
              <span>{copy.services.contractCtaLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {copy.services.contractServices.map((svc, idx) => (
              <div
                key={svc.id}
                className="flex flex-col justify-between rounded-lg border border-[#E5E5E0] bg-[#FAFAF8] p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#525853]">
                    <span className="font-mono font-semibold text-[#C2410C] tabular-nums">
                      {svc.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono font-semibold text-[#166534]">
                      {svc.tooling}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{svc.duration}</span>
                  </div>
                  <h4 className="mt-3 font-display text-lg font-bold text-[#141715]">
                    {svc.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#3F4540]">
                    {svc.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectContractService(svc.id, svc.title)}
                  className={`mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md px-4 py-2.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    idx === 1
                      ? 'bg-[#C2410C] text-white hover:bg-[#9A3412] focus-visible:outline-[#C2410C]'
                      : 'border border-[#D4D4CE] bg-white text-[#141715] hover:border-[#166534] hover:text-[#166534] focus-visible:outline-[#166534]'
                  }`}
                >
                  <span>{svc.actionLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>

          {/* IP Hygiene: How We Work Without Exposing Your RTL */}
          <div id="scope" className="mt-8 rounded-lg border border-[#E5E5E0] bg-white p-6 lg:p-8">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 shrink-0 text-[#166534]" aria-hidden="true" />
              <h3 className="font-display text-xl font-bold text-[#141715]">
                {copy.services.ipHygieneHeading}
              </h3>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
              {copy.services.ipHygieneItems.map((item, idx) => (
                <div key={idx} className="border-t border-[#E5E5E0] pt-4 md:border-t-0 md:pt-0">
                  <p className="text-sm font-semibold text-[#141715]">{item.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4A4F4B]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Scope Notice */}
            <div className="mt-6 flex items-start gap-3 rounded-md border border-[#C2410C]/30 bg-[#FFF7ED] p-4">
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-[#C2410C]"
                aria-hidden="true"
              />
              <p className="text-xs leading-relaxed text-[#7C2D12]">
                <strong className="font-semibold">{copy.services.scopeNoticeTitle}:</strong>{' '}
                {copy.services.scopeNoticeBody}
              </p>
            </div>
          </div>
        </div>

        {/* Photographic Grounding: Sabah Lab & FPGA Probe Bench */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <figure className="overflow-hidden rounded-lg border border-[#E5E5E0] bg-[#FAFAF8]">
            <SafeImage
              src={sabahLabImg}
              alt="Engineers working on FPGA verification bench at Gooneymart Silicon laboratory in Kota Kinabalu, Sabah"
              fallbackTitle="Sabah Engineering Lab"
              fallbackSubtitle="Kota Kinabalu, Malaysia"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="border-t border-[#E5E5E0] px-4 py-3 text-xs font-medium text-[#4A4F4B]">
              {copy.services.labCaption}
            </figcaption>
          </figure>

          <figure className="overflow-hidden rounded-lg border border-[#E5E5E0] bg-[#FAFAF8]">
            <SafeImage
              src={fpgaBenchImg}
              alt="High-density FPGA silicon design validation bench with RF coaxial probes"
              fallbackTitle="FPGA Validation Station"
              fallbackSubtitle="RTL-to-FPGA Prototyping"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="border-t border-[#E5E5E0] px-4 py-3 text-xs font-medium text-[#4A4F4B]">
              {copy.services.benchCaption}
            </figcaption>
          </figure>
        </div>

        {/* Design Validation 4-Discipline Grid */}
        <div className="mt-14">
          <div className="max-w-2xl">
            <h3 className="font-display text-2xl font-bold tracking-tight text-[#141715]">
              {copy.services.validationHeading}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4A4F4B]">
              {copy.services.validationLead}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {copy.services.disciplines.map((item) => (
              <div
                key={item.index}
                className="flex flex-col justify-between rounded-lg border border-[#E5E5E0] bg-[#FAFAF8] p-6"
              >
                <div>
                  <h4 className="font-display text-lg font-bold text-[#141715]">
                    <span className="mr-2 font-mono text-sm font-semibold text-[#C2410C] tabular-nums">
                      {item.index}.
                    </span>
                    {item.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#3F4540]">
                    {item.description}
                  </p>
                </div>
                <p className="mt-5 border-t border-[#E5E5E0] pt-3 font-mono text-xs text-[#166534]">
                  {item.deliverable}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Evaluation & Co-Design Engagements (TRL 6 Stack Model) */}
        <div className="mt-16 border-t border-[#E5E5E0] pt-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <h3 className="font-display text-2xl font-bold tracking-tight text-[#141715] sm:text-3xl text-balance">
                {copy.services.engagementHeading}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#3F4540] sm:text-base">
                {copy.services.engagementLead}
              </p>

              {/* Explicit TRL 4 Current vs TRL 6 Target Note */}
              <div className="mt-5 rounded-md border border-[#E5E5E0] bg-[#FAFAF8] p-4">
                <p className="text-xs leading-relaxed text-[#4A4F4B]">
                  {copy.services.engagementStatusNote}
                </p>
              </div>
            </div>

            {/* Stack Coherence Advantage Panel */}
            <div className="rounded-lg border border-[#166534]/25 bg-[#F0FDF4] p-6 lg:col-span-5">
              <div className="flex items-start gap-3">
                <Layers className="mt-0.5 h-5 w-5 shrink-0 text-[#166534]" aria-hidden="true" />
                <div>
                  <h4 className="font-display text-base font-bold text-[#14532D]">
                    {copy.services.coherenceTitle}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#14532D]/90">
                    {copy.services.coherenceBody}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Lean Engagement Tracks */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {copy.services.engagementTracks.map((track, idx) => (
              <div
                key={track.id}
                className="flex flex-col justify-between rounded-lg border border-[#E5E5E0] bg-[#FAFAF8] p-6"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 border-b border-[#E5E5E0] pb-4">
                    <h4 className="font-display text-lg font-bold text-[#141715]">
                      <span className="mr-2 font-mono text-sm font-semibold text-[#C2410C] tabular-nums">
                        {track.index}.
                      </span>
                      {track.name}
                    </h4>
                  </div>

                  <p className="mt-3 text-xs font-semibold text-[#166534]">
                    {track.audience}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#3F4540]">
                    {track.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#E5E5E0] pt-4">
                  <p className="text-xs leading-relaxed text-[#525853]">
                    {track.cadence}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectEngagementTrack(track.id, track.name)}
                    className={`mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md px-4 py-2.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      idx === 1
                        ? 'bg-[#C2410C] text-white hover:bg-[#9A3412] focus-visible:outline-[#C2410C]'
                        : 'border border-[#D4D4CE] bg-white text-[#141715] hover:border-[#166534] hover:text-[#166534] focus-visible:outline-[#166534]'
                    }`}
                  >
                    <span>{track.actionLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
