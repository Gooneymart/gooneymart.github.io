import React, { useState } from 'react';
import { Layers } from 'lucide-react';
import { SiteCopy } from '../data/bilingualContent';
import { SafeImage } from './SafeImage';
import albatrossDieImg from '../assets/images/albatross_die_architecture_1796386428069.jpg';

interface AlbatrossSectionProps {
  copy: SiteCopy;
}

export const AlbatrossSection: React.FC<AlbatrossSectionProps> = ({ copy }) => {
  const [activeId, setActiveId] = useState<string>(copy.albatross.subsystems[0].id);

  const activeSubsystem =
    copy.albatross.subsystems.find((item) => item.id === activeId) ??
    copy.albatross.subsystems[0];

  return (
    <section id="albatross" className="border-b border-[#E5E5E0] bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#C2410C]">
              {copy.albatross.sectionIndex}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#141715] sm:text-4xl text-balance">
              {copy.albatross.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#3F4540] max-w-[65ch]">
              {copy.albatross.subtitle}
            </p>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#525853] border-t border-[#E5E5E0] pt-4 lg:border-t-0 lg:pt-0">
              {copy.albatross.leadText}
            </p>
          </div>
        </div>

        {/* Asymmetric Bento Layout: Die Visualization + Interactive Subsystem Inspector */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left 5 Columns: Technical Package Render & SVG Co-Design Block Map */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <figure className="overflow-hidden rounded-lg border border-[#E5E5E0] bg-[#F4F3EF]">
              <SafeImage
                src={albatrossDieImg}
                alt="Conceptual architectural visualization of modular Albatross Xzxt processor IP integration"
                fallbackTitle="Albatross Xzxt IP Architecture"
                fallbackSubtitle="TRL 4 RTL & Co-Design"
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="border-t border-[#E5E5E0] bg-white px-4 py-2.5 text-xs text-[#4A4F4B]">
                {copy.albatross.packageCaption}
              </figcaption>
            </figure>

            {/* Custom Technical SVG Block Schematic */}
            <div className="flex-1 rounded-lg border border-[#E5E5E0] bg-[#FAFAF8] p-5">
              <p className="text-sm font-semibold text-[#141715]">
                {copy.albatross.diagramTitle}
              </p>
              <p className="mt-1 text-xs text-[#525853]">
                {copy.albatross.diagramSubtitle}
              </p>

              <svg
                viewBox="0 0 420 210"
                className="mt-4 w-full h-auto"
                role="img"
                aria-label="Albatross Xzxt Co-Design Block Diagram"
              >
                {/* Outer Package Boundary */}
                <rect
                  x="6"
                  y="6"
                  width="408"
                  height="198"
                  rx="8"
                  fill="#FFFFFF"
                  stroke="#D4D4CE"
                  strokeWidth="1.5"
                />
                {/* Hardware-Software Boundary Dashed Line */}
                <line
                  x1="20"
                  y1="138"
                  x2="400"
                  y2="138"
                  stroke="#166534"
                  strokeWidth="1.25"
                  strokeDasharray="4 4"
                />
                <text x="24" y="153" fontSize="9.5" fill="#166534" fontFamily="IBM Plex Mono, monospace">
                  CO-DESIGN INTERFACE (gooney-emu / gooney-ringzero)
                </text>

                {/* Compute Fabric Block */}
                <g
                  onClick={() => setActiveId('compute')}
                  className="cursor-pointer"
                >
                  <rect
                    x="20"
                    y="20"
                    width="180"
                    height="52"
                    rx="5"
                    fill={activeId === 'compute' ? '#FFF7ED' : '#F4F4F0'}
                    stroke={activeId === 'compute' ? '#C2410C' : '#D4D4CE'}
                    strokeWidth={activeId === 'compute' ? '2' : '1'}
                  />
                  <text x="32" y="42" fontSize="11" fontWeight="600" fill="#141715">
                    01. RV64 + Xzxt Core
                  </text>
                  <text x="32" y="58" fontSize="9.5" fill="#525853" fontFamily="IBM Plex Mono, monospace">
                    Modular In-Order RTL
                  </text>
                </g>

                {/* Memory Isolation & Boot Control Block */}
                <g
                  onClick={() => setActiveId('rot')}
                  className="cursor-pointer"
                >
                  <rect
                    x="220"
                    y="20"
                    width="180"
                    height="52"
                    rx="5"
                    fill={activeId === 'rot' ? '#FFF7ED' : '#F4F4F0'}
                    stroke={activeId === 'rot' ? '#C2410C' : '#D4D4CE'}
                    strokeWidth={activeId === 'rot' ? '2' : '1'}
                  />
                  <text x="232" y="42" fontSize="11" fontWeight="600" fill="#141715">
                    03. PMP &amp; Boot Control
                  </text>
                  <text x="232" y="58" fontSize="9.5" fill="#525853" fontFamily="IBM Plex Mono, monospace">
                    M / S / U Privilege Rings
                  </text>
                </g>

                {/* Modular Bus Block */}
                <g
                  onClick={() => setActiveId('interconnect')}
                  className="cursor-pointer"
                >
                  <rect
                    x="20"
                    y="82"
                    width="244"
                    height="42"
                    rx="5"
                    fill={activeId === 'interconnect' ? '#FFF7ED' : '#F4F4F0'}
                    stroke={activeId === 'interconnect' ? '#C2410C' : '#D4D4CE'}
                    strokeWidth={activeId === 'interconnect' ? '2' : '1'}
                  />
                  <text x="32" y="101" fontSize="11" fontWeight="600" fill="#141715">
                    02. AXI-Compatible Bus Bridge
                  </text>
                  <text x="32" y="115" fontSize="9.5" fill="#525853" fontFamily="IBM Plex Mono, monospace">
                    Priority Lanes · MMIO Mapped
                  </text>
                </g>

                {/* Trace & Debug Port Block */}
                <g
                  onClick={() => setActiveId('telemetry')}
                  className="cursor-pointer"
                >
                  <rect
                    x="274"
                    y="82"
                    width="126"
                    height="42"
                    rx="5"
                    fill={activeId === 'telemetry' ? '#FFF7ED' : '#F4F4F0'}
                    stroke={activeId === 'telemetry' ? '#C2410C' : '#D4D4CE'}
                    strokeWidth={activeId === 'telemetry' ? '2' : '1'}
                  />
                  <text x="284" y="101" fontSize="11" fontWeight="600" fill="#141715">
                    04. Trace Hooks
                  </text>
                  <text x="284" y="115" fontSize="9.5" fill="#525853" fontFamily="IBM Plex Mono, monospace">
                    Commit + CSR Log
                  </text>
                </g>

                {/* Software Stack Bottom Strip */}
                <rect x="20" y="164" width="184" height="28" rx="4" fill="#166534" />
                <text x="112" y="182" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#FFFFFF" fontFamily="IBM Plex Mono, monospace">
                  gooney-emu (Co-Sim)
                </text>

                <rect x="216" y="164" width="184" height="28" rx="4" fill="#C2410C" />
                <text x="308" y="182" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#FFFFFF" fontFamily="IBM Plex Mono, monospace">
                  gooney-ringzero (Bare-Metal)
                </text>
              </svg>
            </div>
          </div>

          {/* Right 7 Columns: Subsystem Selector + Detailed Spec Panel */}
          <div className="flex flex-col rounded-lg border border-[#E5E5E0] bg-[#FAFAF8] p-6 lg:col-span-7 lg:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-[#E5E5E0] pb-4">
              <span className="text-xs font-semibold tracking-wide text-[#525853]">
                {copy.albatross.subsystemsLabel}
              </span>
              <span className="font-mono text-xs text-[#166534] font-medium">
                Albatross Xzxt
              </span>
            </div>

            {/* Subsystem Selector Buttons */}
            <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {copy.albatross.subsystems.map((sub) => {
                const isSelected = sub.id === activeSubsystem.id;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setActiveId(sub.id)}
                    className={`flex items-center gap-3 rounded-md border px-4 py-3 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C] ${
                      isSelected
                        ? 'border-[#C2410C] bg-white text-[#141715]'
                        : 'border-[#E5E5E0] bg-transparent text-[#4A4F4B] hover:bg-white/70 hover:text-[#141715]'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        isSelected ? 'text-[#C2410C]' : 'text-[#717772]'
                      }`}
                    >
                      {sub.index}
                    </span>
                    <span className="text-sm font-semibold truncate">{sub.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Subsystem Specification Readout */}
            <div className="mt-6 flex-1 rounded-md border border-[#E5E5E0] bg-white p-6">
              <h3 className="font-display text-xl font-bold text-[#141715]">
                {activeSubsystem.index}. {activeSubsystem.name}
              </h3>
              <p className="mt-2 text-sm font-medium text-[#141715]">
                {activeSubsystem.summary}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#4A4F4B]">
                {activeSubsystem.details}
              </p>

              {/* Tabular Metrics Row */}
              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#E5E5E0] pt-5 sm:grid-cols-3">
                {activeSubsystem.metrics.map((metric, idx) => (
                  <div key={idx}>
                    <p className="text-xs text-[#525853]">{metric.label}</p>
                    <p className="mt-1 font-mono text-sm font-semibold text-[#141715] tabular-nums">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Co-Design Hook Callout (Clean surface contrast, no thick left border) */}
              <div className="mt-6 flex items-start gap-3 rounded-md border border-[#166534]/25 bg-[#F0FDF4] p-4">
                <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#166534]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#166534]">
                    {copy.albatross.coDesignLabel}
                  </p>
                  <p className="mt-0.5 text-sm text-[#14532D]">
                    {activeSubsystem.coDesignHook}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
