/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  EditionType,
  Language,
  SITE_COPY,
  SoftwareStackId,
} from './data/bilingualContent';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AlbatrossSection } from './components/AlbatrossSection';
import { SoftwareStacksSection } from './components/SoftwareStacksSection';
import { ServicesSlaSection } from './components/ServicesSlaSection';
import { RoadmapNewsSection } from './components/RoadmapNewsSection';
import { EvaluationFormFooter } from './components/EvaluationFormFooter';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [selectedProduct, setSelectedProduct] = useState<string>('albatross-xzxt');
  const [selectedEdition, setSelectedEdition] = useState<EditionType | 'validation-sla'>('enterprise');
  const [selectedNote, setSelectedNote] = useState<string>('');

  const copy = SITE_COPY[lang];

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  }, [lang]);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRequestEvaluation = () => {
    setSelectedProduct('albatross-xzxt');
    setSelectedEdition('enterprise');
    scrollToContact();
  };

  const handleSelectStackEdition = (stack: SoftwareStackId, edition: EditionType) => {
    setSelectedProduct(stack);
    setSelectedEdition(edition);
    setSelectedNote(
      lang === 'zh'
        ? `申请 ${stack}（${edition === 'community' ? '社区版' : '企业版'}）技术简报与协同仿真说明。`
        : `Requesting ${stack} (${edition === 'community' ? 'Community Edition' : 'Enterprise Edition'}) technical brief and co-simulation documentation.`
    );
    scrollToContact();
  };

  const handleSelectContractService = (serviceId: string, serviceTitle: string) => {
    setSelectedProduct(serviceId);
    setSelectedEdition('enterprise');
    setSelectedNote(
      lang === 'zh'
        ? `咨询固定范围合同服务：「${serviceTitle}」（基于 gooney-r0，仅提供规范/寄存器映射）。`
        : `Requesting fixed-scope SOW discussion for "${serviceTitle}" (built on gooney-r0, spec-first engagement).`
    );
    scrollToContact();
  };

  const handleSelectEngagementTrack = (trackId: string, trackName: string) => {
    setSelectedProduct('validation-sla');
    setSelectedEdition(
      trackId === 'academic'
        ? 'community'
        : trackId === 'pilot'
          ? 'enterprise'
          : 'validation-sla'
    );
    setSelectedNote(
      lang === 'zh'
        ? `咨询「${trackName}」技术评估与协同设计合作范围。`
        : `Inquiry regarding "${trackName}" — Evaluation & Co-Design Engagement.`
    );
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#141715]">
      <Navbar copy={copy} onRequestEvaluation={handleRequestEvaluation} />
      <main>
        <HeroSection
          copy={copy}
          lang={lang}
          onChangeLang={setLang}
          onRequestEvaluation={handleRequestEvaluation}
        />
        <AlbatrossSection copy={copy} />
        <SoftwareStacksSection
          copy={copy}
          onSelectStackEdition={handleSelectStackEdition}
        />
        <ServicesSlaSection
          copy={copy}
          onSelectContractService={handleSelectContractService}
          onSelectEngagementTrack={handleSelectEngagementTrack}
        />
        <RoadmapNewsSection copy={copy} />
        <EvaluationFormFooter
          copy={copy}
          lang={lang}
          onChangeLang={setLang}
          preselectedProduct={selectedProduct}
          preselectedEdition={selectedEdition}
          preselectedNote={selectedNote}
        />
      </main>
    </div>
  );
}
