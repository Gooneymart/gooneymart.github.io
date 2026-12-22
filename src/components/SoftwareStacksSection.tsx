import React, { useState } from 'react';
import { Check, Terminal } from 'lucide-react';
import { EditionType, SiteCopy, SoftwareStackId } from '../data/bilingualContent';

interface SoftwareStacksSectionProps {
  copy: SiteCopy;
  onSelectStackEdition: (stack: SoftwareStackId, edition: EditionType) => void;
}

export const SoftwareStacksSection: React.FC<SoftwareStacksSectionProps> = ({
  copy,
  onSelectStackEdition,
}) => {
  const [activeStackId, setActiveStackId] = useState<SoftwareStackId>('gooney-emu');
  const activeStack = copy.software.stacks[activeStackId];

  return (
    <section id="software" className="border-b border-[#E5E5E0] bg-[#FAFAF8] py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Section Header + Stack Switcher */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#166534]">
              {copy.software.sectionIndex}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#141715] sm:text-4xl text-balance">
              {copy.software.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#3F4540]">
              {copy.software.subtitle}
            </p>
          </div>

          {/* Interactive Stack Tabs */}
          <div
            role="tablist"
            aria-label="Software Stack Selection"
            className="inline-flex items-center gap-1 self-start rounded-lg border border-[#E5E5E0] bg-[#F2F2ED] p-1"
          >
            {(['gooney-emu', 'gooney-ringzero'] as SoftwareStackId[]).map((id) => {
              const selected = activeStackId === id;
              return (
                <button
                  key={id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveStackId(id)}
                  className={`rounded-md px-4 py-2 font-mono text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C] ${
                    selected
                      ? 'bg-[#141715] text-white'
                      : 'text-[#4A4F4B] hover:text-[#141715]'
                  }`}
                >
                  {id}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Stack Architecture Overview + CLI Session */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between rounded-lg border border-[#E5E5E0] bg-white p-6 lg:col-span-6 lg:p-8">
            <div>
              <p className="font-mono text-xs font-semibold text-[#C2410C]">
                {activeStack.name}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#141715]">
                {activeStack.tagline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#3F4540]">
                {activeStack.description}
              </p>
            </div>
            <p className="mt-6 border-t border-[#E5E5E0] pt-4 font-mono text-xs text-[#525853]">
              {activeStack.architectureFocus}
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-lg border border-[#1E2420] bg-[#141715] p-6 text-neutral-100 lg:col-span-6 lg:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2 text-xs font-medium text-neutral-300">
                <Terminal className="h-4 w-4 text-[#FB923C]" aria-hidden="true" />
                <span className="font-mono">{activeStack.name} CLI</span>
              </div>
              <span className="font-mono text-xs text-neutral-400">
                RV64 + Xzxt · TRL 4
              </span>
            </div>
            <pre className="mt-4 overflow-x-auto font-mono text-xs leading-6 text-neutral-200">
              <code>{activeStack.cliPreview.join('\n')}</code>
            </pre>
          </div>
        </div>

        {/* Community Edition vs Enterprise Edition Side-by-Side Comparison */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Community Edition Card */}
          <div className="flex flex-col justify-between rounded-lg border border-[#E5E5E0] bg-white p-6 lg:p-8">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E5E5E0] pb-4">
                <h3 className="font-display text-xl font-bold text-[#141715]">
                  {copy.software.communityLabel}
                </h3>
                <span className="font-mono text-xs font-semibold text-[#166534]">
                  {activeStackId === 'gooney-ringzero' ? 'MPL-2.0' : 'Open Evaluation'}
                </span>
              </div>
              <p className="mt-3 text-xs text-[#525853]">
                {copy.software.communityLicenseNote}
              </p>

              <ul className="mt-6 space-y-3">
                {activeStack.communityHighlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[#2D322E]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#166534]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSelectStackEdition(activeStackId, 'community')}
              className="mt-8 inline-flex min-h-[44px] w-full items-center justify-center rounded-md border border-[#166534] bg-[#F0FDF4] px-5 py-2.5 text-sm font-semibold text-[#166534] hover:bg-[#DCFCE7] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166534]"
            >
              {copy.software.selectCommunityCta}
            </button>
          </div>

          {/* Enterprise Edition Card */}
          <div className="flex flex-col justify-between rounded-lg border border-[#C2410C]/40 bg-white p-6 lg:p-8">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E5E5E0] pb-4">
                <h3 className="font-display text-xl font-bold text-[#141715]">
                  {copy.software.enterpriseLabel}
                </h3>
                <span className="font-mono text-xs font-semibold text-[#C2410C]">
                  Co-Design · Partner
                </span>
              </div>
              <p className="mt-3 text-xs text-[#525853]">
                {copy.software.enterpriseLicenseNote}
              </p>

              <ul className="mt-6 space-y-3">
                {activeStack.enterpriseHighlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[#2D322E]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C2410C]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSelectStackEdition(activeStackId, 'enterprise')}
              className="mt-8 inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#C2410C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#9A3412] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
            >
              {copy.software.selectEnterpriseCta}
            </button>
          </div>
        </div>

        {/* Technical Edition Matrix Table */}
        <div className="mt-8 overflow-x-auto rounded-lg border border-[#E5E5E0] bg-white">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E5E5E0] bg-[#F5F5F0]">
                <th className="px-5 py-3.5 font-semibold text-[#141715]">
                  {copy.software.matrixHeaders.capability}
                </th>
                <th className="px-5 py-3.5 font-semibold text-[#166534]">
                  {copy.software.matrixHeaders.community}
                </th>
                <th className="px-5 py-3.5 font-semibold text-[#C2410C]">
                  {copy.software.matrixHeaders.enterprise}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E5E0]">
              {activeStack.matrix.map((row, idx) => (
                <tr key={idx} className="hover:bg-[#FAFAF8]">
                  <td className="px-5 py-3.5 font-medium text-[#141715]">
                    {row.capability}
                  </td>
                  <td className="px-5 py-3.5 text-[#4A4F4B]">{row.community}</td>
                  <td className="px-5 py-3.5 font-medium text-[#141715]">
                    {row.enterprise}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
