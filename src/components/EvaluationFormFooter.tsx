import React, { useEffect, useState } from 'react';
import { CheckCircle2, ExternalLink, Globe, Mail, MapPin } from 'lucide-react';
import { EditionType, Language, SiteCopy } from '../data/bilingualContent';
import logoImg from '../assets/images/logo.png';

interface EvaluationFormFooterProps {
  copy: SiteCopy;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  preselectedProduct: string;
  preselectedEdition: EditionType | 'validation-sla';
  preselectedNote: string;
}

export const EvaluationFormFooter: React.FC<EvaluationFormFooterProps> = ({
  copy,
  lang,
  onChangeLang,
  preselectedProduct,
  preselectedEdition,
  preselectedNote,
}) => {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [product, setProduct] = useState(preselectedProduct);
  const [edition, setEdition] = useState<EditionType | 'validation-sla'>(preselectedEdition);
  const [notes, setNotes] = useState(preselectedNote);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    setProduct(preselectedProduct);
  }, [preselectedProduct]);

  useEffect(() => {
    setEdition(preselectedEdition);
  }, [preselectedEdition]);

  useEffect(() => {
    if (preselectedNote) {
      setNotes(preselectedNote);
    }
  }, [preselectedNote]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim()) {
      setErrorMsg(copy.contact.validationErrors.nameRequired);
      return;
    }
    if (!organization.trim()) {
      setErrorMsg(copy.contact.validationErrors.orgRequired);
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setErrorMsg(copy.contact.validationErrors.emailInvalid);
      return;
    }

    const refCode = `GS-SBH-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refCode);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setName('');
    setOrganization('');
    setEmail('');
    setNotes('');
    setErrorMsg(null);
  };

  return (
    <>
      {/* Section 06: Evaluation Request & Contact */}
      <section id="contact" className="border-b border-[#E5E5E0] bg-[#FAFAF8] py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Engineering Headquarters Context */}
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#166534]">
                {copy.contact.sectionIndex}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#141715] sm:text-4xl text-balance">
                {copy.contact.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#3F4540]">
                {copy.contact.subtitle}
              </p>

              <div className="mt-8 rounded-lg border border-[#E5E5E0] bg-white p-6">
                <div className="mb-4 inline-block overflow-hidden rounded-md border border-[#E5E5E0] bg-white">
                  <img
                    src={logoImg}
                    alt="Gooneymart logo"
                    className="block h-12 w-36 object-cover object-center"
                  />
                </div>
                <p className="font-mono text-xs font-semibold text-[#C2410C]">
                  {copy.contact.companyBadge}
                </p>
                <div className="mt-4 flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#166534]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#141715]">
                      {copy.contact.addressTitle}
                    </p>
                    <ul className="mt-1 space-y-1 text-sm text-[#4A4F4B]">
                      {copy.contact.addressLines.map((line, idx) => (
                        <li key={idx}>{line}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#E5E5E0] pt-4">
                  <a
                    href={`mailto:${copy.brand.email}?subject=Gooneymart%20Silicon%20SOW%20Inquiry`}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#C2410C] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#9A3412] transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.contact.scopeCallCta}</span>
                  </a>
                  <a
                    href={copy.brand.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#D4D4CE] bg-white px-4 py-2 text-xs font-semibold text-[#141715] whitespace-nowrap shrink-0 hover:border-[#166534] hover:text-[#166534] transition-colors"
                  >
                    <span>{copy.contact.githubCta}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-[#525853]">
                  {copy.contact.directNote}
                </p>
              </div>
            </div>

            {/* Right Column: Validated Technical Inquiry Form */}
            <div className="rounded-lg border border-[#E5E5E0] bg-white p-6 sm:p-8 lg:col-span-7">
              {submittedRef ? (
                <div className="py-6">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#166534]/30 bg-[#F0FDF4] text-[#166534]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-[#141715]">
                    {copy.contact.confirmation.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3F4540]">
                    {copy.contact.confirmation.message}
                  </p>

                  <div className="mt-6 rounded-md border border-[#E5E5E0] bg-[#FAFAF8] p-4">
                    <p className="text-xs text-[#525853]">
                      {copy.contact.confirmation.referenceLabel}
                    </p>
                    <p className="mt-1 font-mono text-base font-semibold text-[#C2410C] tabular-nums">
                      {submittedRef}
                    </p>
                    <p className="mt-2 text-xs text-[#4A4F4B]">
                      {organization} · {email} · {product} ({edition})
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${copy.brand.email}?subject=${encodeURIComponent(
                        `Gooneymart Silicon SOW Inquiry [${submittedRef}] - ${product}`
                      )}&body=${encodeURIComponent(
                        `Name: ${name}\nOrganization: ${organization}\nEmail: ${email}\nService / Topic: ${product}\nScope: ${edition}\nReference: ${submittedRef}\n\nNotes:\n${notes}`
                      )}`}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#C2410C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#9A3412] transition-colors"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>{copy.contact.sendEmailFallback}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#E5E5E0] bg-white px-5 py-2.5 text-sm font-semibold text-[#141715] hover:bg-[#FAFAF8] cursor-pointer"
                    >
                      {copy.contact.confirmation.resetLabel}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-md border border-[#C2410C]/40 bg-[#FFF7ED] px-4 py-3 text-sm font-medium text-[#9A3412]"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-semibold text-[#141715]"
                      >
                        {copy.contact.fields.name}
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={copy.contact.fields.namePlaceholder}
                        className="mt-1.5 w-full rounded-md border border-[#D4D4CE] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#141715] placeholder:text-[#717772] focus:border-[#C2410C] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-org"
                        className="block text-xs font-semibold text-[#141715]"
                      >
                        {copy.contact.fields.organization}
                      </label>
                      <input
                        id="inquiry-org"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder={copy.contact.fields.organizationPlaceholder}
                        className="mt-1.5 w-full rounded-md border border-[#D4D4CE] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#141715] placeholder:text-[#717772] focus:border-[#C2410C] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block text-xs font-semibold text-[#141715]"
                    >
                      {copy.contact.fields.email}
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={copy.contact.fields.emailPlaceholder}
                      className="mt-1.5 w-full rounded-md border border-[#D4D4CE] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#141715] placeholder:text-[#717772] focus:border-[#C2410C] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-product"
                        className="block text-xs font-semibold text-[#141715]"
                      >
                        {copy.contact.fields.product}
                      </label>
                      <select
                        id="inquiry-product"
                        value={product}
                        onChange={(e) => setProduct(e.target.value)}
                        className="mt-1.5 w-full rounded-md border border-[#D4D4CE] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#141715] focus:border-[#C2410C] focus:bg-white focus:outline-none"
                      >
                        {copy.contact.productOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-edition"
                        className="block text-xs font-semibold text-[#141715]"
                      >
                        {copy.contact.fields.edition}
                      </label>
                      <select
                        id="inquiry-edition"
                        value={edition}
                        onChange={(e) =>
                          setEdition(e.target.value as EditionType | 'validation-sla')
                        }
                        className="mt-1.5 w-full rounded-md border border-[#D4D4CE] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#141715] focus:border-[#C2410C] focus:bg-white focus:outline-none"
                      >
                        {copy.contact.editionOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-notes"
                      className="block text-xs font-semibold text-[#141715]"
                    >
                      {copy.contact.fields.notes}
                    </label>
                    <textarea
                      id="inquiry-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={copy.contact.fields.notesPlaceholder}
                      className="mt-1.5 w-full rounded-md border border-[#D4D4CE] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#141715] placeholder:text-[#717772] focus:border-[#C2410C] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#C2410C] px-6 py-3 text-sm font-semibold text-white hover:bg-[#9A3412] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
                  >
                    {copy.contact.submitLabel}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#141715] text-neutral-300 py-12">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="mb-4 inline-block overflow-hidden rounded-md bg-white px-1">
                <img
                  src={logoImg}
                  alt="Gooneymart logo"
                  className="block h-11 w-32 object-cover object-center"
                />
              </div>
              <p className="font-display text-lg font-bold text-white">
                {copy.brand.legalName} · {copy.brand.secondaryName}
              </p>
              <p className="mt-2 text-sm text-neutral-400">
                {copy.footer.tagline}
              </p>

              {/* Bilingual Switcher Mirror in Footer */}
              <div className="mt-5 inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/5 p-1">
                <Globe className="ml-2 mr-1 h-3.5 w-3.5 text-[#FB923C]" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => onChangeLang('en')}
                  className={`rounded px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                    lang === 'en' ? 'bg-white text-[#141715]' : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => onChangeLang('zh')}
                  className={`rounded px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                    lang === 'zh' ? 'bg-white text-[#141715]' : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  中文
                </button>
              </div>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold tracking-wide text-white">
                {copy.footer.linksTitle}
              </p>
              <ul className="mt-3 space-y-2 text-sm text-neutral-400">
                <li>
                  <a href="#albatross" className="hover:text-white transition-colors">
                    {copy.nav.albatross}
                  </a>
                </li>
                <li>
                  <a href="#software" className="hover:text-white transition-colors">
                    {copy.nav.software}
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    {copy.nav.services}
                  </a>
                </li>
                <li>
                  <a href="#roadmap" className="hover:text-white transition-colors">
                    {copy.nav.roadmap}
                  </a>
                </li>
                <li>
                  <a href="#news" className="hover:text-white transition-colors">
                    {copy.nav.news}
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold tracking-wide text-white">
                {copy.footer.presenceTitle}
              </p>
              <p className="mt-3 text-sm text-neutral-400">
                {copy.brand.location}
              </p>
              <p className="mt-2 font-mono text-xs text-neutral-400">
                gooney-r0 · gooney-emu · Albatross Xzxt · Deomedea
              </p>
              <div className="mt-4 flex flex-col gap-1.5 text-xs text-neutral-300">
                <a
                  href={`mailto:${copy.brand.email}?subject=Gooneymart%20Silicon%20SOW%20Inquiry`}
                  className="hover:text-white transition-colors"
                >
                  {copy.brand.email}
                </a>
                <a
                  href={copy.brand.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {copy.brand.githubLabel}
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 text-xs text-neutral-500">
            <p>{copy.footer.copyright}</p>
          </div>
        </div>
      </footer>
    </>
  );
};
