import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowLeft, ExternalLink, Layers, Compass } from 'lucide-react';
import { Language, PageRoute, PortfolioData } from '../types/portfolio';
import { getTranslations } from '../data/translations';
import { GENERATED_IMAGES } from '../data/defaultData';
import { MoroccanStarIcon, ProjectMockupVisual, SectionDivider } from '../components/MoroccanMotifs';
import { isSafeImageSrc, safeHref } from '../lib/firebase';
import { InternalLink } from '../components/InternalLink';

function formatDomainLabel(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

interface HomePageProps {
  lang: Language;
  data: PortfolioData;
  onNavigate: (route: PageRoute, projectSlug?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ lang, data, onNavigate }) => {
  const t = getTranslations(lang);
  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const [worldMode, setWorldMode] = useState<'physical' | 'digital'>('physical');

  const heroTitle = isRtl ? data.profile.heroTitleAr : data.profile.heroTitleEn;
  const heroSubtitle = isRtl ? data.profile.heroSubtitleAr : data.profile.heroSubtitleEn;
  const quote = isRtl ? data.profile.quoteAr : data.profile.quoteEn;
  const featuredProjects = data.projects.filter((p) => p.featured).slice(0, 4);

  return (
    <div className="w-full">
      {/* 1. CINEMATIC HERO WITH DUAL WORLDS SWITCH */}
      <section className="relative min-h-[92vh] w-full flex items-end bg-[#0B2620] text-[#F5F0E6] overflow-hidden">
        {/* Background photography morphing gracefully between Physical and Digital worlds */}
        <motion.div
          key={worldMode}
          initial={{ opacity: 0.45, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <img
            src={
              worldMode === 'physical'
                ? GENERATED_IMAGES.heroExcavator
                : GENERATED_IMAGES.digitalWorkspace
            }
            alt={
              worldMode === 'physical'
                ? 'Heavy hydraulic excavator operating in Morocco against the Atlas Mountains'
                : 'Minimalist emerald architectural digital workspace with geometric wireframes'
            }
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />
          <div
            className={`absolute inset-0 transition-colors duration-700 ${
              worldMode === 'physical'
                ? 'bg-gradient-to-t from-[#0B2620]/95 via-[#0B2620]/55 to-[#0B2620]/35'
                : 'bg-gradient-to-t from-[#0B2620]/96 via-[#123C32]/72 to-[#0B2620]/55'
            }`}
          />
        </motion.div>

        {/* Subtle geometric framing lines */}
        <div className="moroccan-lattice pointer-events-none absolute inset-0 opacity-20" />
        <div className="pointer-events-none absolute inset-x-8 top-24 bottom-8 hidden lg:block border border-[#B99A62]/20" />

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 sm:px-10 pt-32 pb-16 sm:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                className="flex items-center gap-2.5 text-xs tracking-[0.2em] text-[#D4BA87] uppercase mb-5"
              >
                <MoroccanStarIcon size={12} className="text-[#B99A62]" />
                <span>{t.home.kicker}</span>
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="font-editorial text-[clamp(2.5rem,5.4vw,4.75rem)] leading-[1.06] text-[#F5F0E6] max-w-3xl"
              >
                {heroTitle}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.22 }}
                className="mt-6 text-base sm:text-lg leading-relaxed text-[#F5F0E6]/85 max-w-2xl"
              >
                {heroSubtitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.32 }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <InternalLink
                  route="journey"
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-2.5 bg-[#B99A62] px-7 py-3.5 text-sm font-semibold text-[#123C32] hover:bg-[#D4BA87] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{t.home.ctaJourney}</span>
                  <ArrowIcon size={16} />
                </InternalLink>
                <InternalLink
                  route="projects"
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-2.5 border border-[#F5F0E6]/45 px-7 py-3.5 text-sm font-medium text-[#F5F0E6] hover:border-[#D4BA87] hover:text-[#D4BA87] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{t.home.ctaProjects}</span>
                </InternalLink>
              </motion.div>
            </div>

            {/* Dual Worlds Interactive Switch */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.4 }}
              className="lg:col-span-4 lg:justify-self-end w-full max-w-sm border border-[#B99A62]/35 bg-[#0B2620]/75 backdrop-blur-md p-5"
            >
              <div className="grid grid-cols-2 border border-[#B99A62]/30 p-1 mb-4">
                <button
                  type="button"
                  onClick={() => setWorldMode('physical')}
                  className={`py-2 px-3 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    worldMode === 'physical'
                      ? 'bg-[#B99A62] text-[#123C32]'
                      : 'text-[#F5F0E6]/75 hover:text-[#F5F0E6]'
                  }`}
                >
                  {t.home.physicalTab}
                </button>
                <button
                  type="button"
                  onClick={() => setWorldMode('digital')}
                  className={`py-2 px-3 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    worldMode === 'digital'
                      ? 'bg-[#B99A62] text-[#123C32]'
                      : 'text-[#F5F0E6]/75 hover:text-[#F5F0E6]'
                  }`}
                >
                  {t.home.digitalTab}
                </button>
              </div>
              <p className="text-xs text-[#D4BA87] leading-relaxed">
                {worldMode === 'physical' ? t.home.physicalSummary : t.home.digitalSummary}
              </p>
              <p className="mt-2 text-xs text-[#F5F0E6]/65">
                {isRtl ? data.profile.sloganAr : data.profile.sloganEn}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. BRIEF INTRO */}
      <section className="relative bg-[#F5F0E6] py-24 sm:py-28">
        <div className="moroccan-lattice-subtle pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-[1160px] px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <p className="text-xs tracking-[0.18em] text-[#937A4B] uppercase mb-3">
                {t.home.introKicker}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#123C32] leading-tight">
                {t.home.introTitle}
              </h2>
            </div>
            <div className="lg:col-span-8">
              <p className="text-lg leading-relaxed text-[#2C3330] max-w-2xl">
                {t.home.introBody}
              </p>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-[#123C32]/15">
                <div>
                  <p className="font-editorial text-3xl text-[#123C32] tabular-nums">
                    {data.experiences.length}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#191D1B]">
                    {t.home.highlight1Title}
                  </p>
                  <p className="mt-1 text-xs text-[#777B78] leading-relaxed">
                    {t.home.highlight1Text}
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-3xl text-[#123C32] tabular-nums">
                    {data.projects.length}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#191D1B]">
                    {t.home.highlight2Title}
                  </p>
                  <p className="mt-1 text-xs text-[#777B78] leading-relaxed">
                    {t.home.highlight2Text}
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-3xl text-[#123C32]">2 → 1</p>
                  <p className="mt-1 text-sm font-medium text-[#191D1B]">
                    {t.home.highlight3Title}
                  </p>
                  <p className="mt-1 text-xs text-[#777B78] leading-relaxed">
                    {t.home.highlight3Text}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
        <SectionDivider />
      </div>

      {/* 3. TWO CORE WORLDS */}
      <section className="bg-[#F5F0E6] py-24">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-editorial text-3xl sm:text-5xl text-[#123C32]">
              {t.home.dualWorldsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* Physical World Card */}
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="group flex flex-col bg-[#FAF7F1] border border-[#123C32]/12 overflow-hidden"
            >
              <div className="relative h-64 sm:h-72 overflow-hidden bg-[#191D1B]">
                <img
                  src={GENERATED_IMAGES.journeyQuarry}
                  alt="Limestone quarry site representing physical fieldwork"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#191D1B]/65 to-transparent" />
                <Compass size={20} className="absolute bottom-5 start-5 text-[#D4BA87]" />
              </div>
              <div className="flex flex-1 flex-col p-8">
                <span className="text-xs tracking-[0.14em] text-[#937A4B] uppercase">
                  01 · Field Operations
                </span>
                <h3 className="font-editorial text-3xl text-[#123C32] mt-2">
                  {t.home.physicalCardTitle}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#525754] leading-relaxed flex-1">
                  {t.home.physicalCardText}
                </p>
                <InternalLink
                  route="journey"
                  onNavigate={onNavigate}
                  className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#123C32] hover:text-[#937A4B] transition-colors cursor-pointer self-start"
                >
                  <span>{t.home.physicalCardAction}</span>
                  <ArrowIcon size={15} />
                </InternalLink>
              </div>
            </motion.article>

            {/* Digital World Card */}
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="group flex flex-col bg-[#123C32] text-[#F5F0E6] border border-[#B99A62]/25 overflow-hidden"
            >
              <div className="relative h-64 sm:h-72 overflow-hidden bg-[#0B2620]">
                <img
                  src={GENERATED_IMAGES.digitalWorkspace}
                  alt="Digital studio workspace representing technology and AI exploration"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#123C32]/80 to-transparent" />
                <Layers size={20} className="absolute bottom-5 start-5 text-[#D4BA87]" />
              </div>
              <div className="flex flex-1 flex-col p-8">
                <span className="text-xs tracking-[0.14em] text-[#D4BA87] uppercase">
                  02 · Digital Creation
                </span>
                <h3 className="font-editorial text-3xl text-[#F5F0E6] mt-2">
                  {t.home.digitalCardTitle}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#F5F0E6]/80 leading-relaxed flex-1">
                  {t.home.digitalCardText}
                </p>
                <InternalLink
                  route="digital"
                  onNavigate={onNavigate}
                  className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#D4BA87] hover:text-[#F5F0E6] transition-colors cursor-pointer self-start"
                >
                  <span>{t.home.digitalCardAction}</span>
                  <ArrowIcon size={15} />
                </InternalLink>
              </div>
            </motion.article>
          </div>
        </div>
      </section>

      {/* 4. SELECTED PROJECTS */}
      <section className="bg-[#ECE5D8] py-24 border-y border-[#123C32]/10">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#123C32]">
                {t.home.selectedProjectsTitle}
              </h2>
              <p className="mt-2 text-sm text-[#5E635F]">{t.home.selectedProjectsSub}</p>
            </div>
            <InternalLink
              route="projects"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#123C32] border-b border-[#123C32]/35 pb-1 hover:border-[#B99A62] hover:text-[#937A4B] transition-colors cursor-pointer self-start sm:self-auto"
            >
              <span>{t.home.viewAllProjects}</span>
              <ArrowIcon size={15} />
            </InternalLink>
          </div>

          <div
            className={`grid grid-cols-1 md:grid-cols-2 gap-8 ${
              featuredProjects.length >= 3 ? 'lg:grid-cols-3' : ''
            }`}
          >
            {featuredProjects.map((project, idx) => {
              const isBookCard = project.slug === 'rihlat-al-khulud';
              const confirmedUrl = safeHref(project.url);
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                  className="group text-start flex flex-col bg-[#FAF7F1] border border-[#123C32]/12 overflow-hidden hover:border-[#B99A62] transition-colors"
                >
                  <InternalLink
                    route="projects"
                    projectSlug={project.slug}
                    onNavigate={onNavigate}
                    className={`h-60 w-full overflow-hidden block cursor-pointer ${
                      isBookCard ? 'bg-[#0E2B24] p-3' : 'bg-[#ECE5D8]'
                    }`}
                  >
                    {isSafeImageSrc(project.imageUrl) ? (
                      <img
                        src={isSafeImageSrc(project.imageUrl)}
                        alt={project.name}
                        referrerPolicy="no-referrer"
                        className={`h-full w-full transition-transform duration-700 group-hover:scale-105 ${
                          isBookCard ? 'object-contain' : 'object-cover object-top'
                        }`}
                      />
                    ) : (
                      <ProjectMockupVisual mockupKey={project.mockupKey} name={project.name} />
                    )}
                  </InternalLink>
                  <div className="p-6 flex flex-1 flex-col">
                    <div className="flex items-center gap-2 text-xs text-[#777B78]">
                      <span>{isRtl ? project.domainLabelAr : project.domainLabelEn}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#937A4B] font-medium">
                        {t.projects.statusLabels[project.status]}
                      </span>
                    </div>
                    <h3 className="font-editorial text-2xl text-[#123C32] mt-2 group-hover:text-[#937A4B] transition-colors">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#525754] leading-relaxed line-clamp-2 flex-1">
                      {isRtl ? project.summaryAr : project.summaryEn}
                    </p>
                    <div className="mt-5 pt-4 border-t border-[#123C32]/10 flex flex-wrap items-center gap-3">
                      <InternalLink
                        route="projects"
                        projectSlug={project.slug}
                        onNavigate={onNavigate}
                        className="inline-flex flex-1 min-w-[160px] items-center justify-center gap-2 bg-[#123C32] px-4 py-2.5 text-sm font-medium text-[#F5F0E6] hover:bg-[#1B5245] transition-colors cursor-pointer"
                      >
                        <span>{t.projects.openProjectPage}</span>
                        <ArrowIcon size={15} />
                      </InternalLink>
                      {confirmedUrl && (
                        <a
                          href={confirmedUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 border border-[#123C32]/25 px-3.5 py-2.5 text-xs font-medium text-[#123C32] hover:border-[#B99A62] hover:text-[#937A4B] transition-colors whitespace-nowrap"
                        >
                          <span dir="ltr">{formatDomainLabel(confirmedUrl)}</span>
                          <ExternalLink size={13} />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. PERSONAL QUOTE */}
      <section className="relative bg-[#123C32] text-[#F5F0E6] py-24 overflow-hidden">
        <div className="moroccan-lattice pointer-events-none absolute inset-0 opacity-20" />
        <div className="relative z-10 mx-auto max-w-[900px] px-6 sm:px-10 text-center">
          <MoroccanStarIcon size={22} className="text-[#B99A62] mx-auto mb-6" />
          <p className="text-xs tracking-[0.2em] text-[#D4BA87] uppercase mb-6">
            {t.home.quoteLabel}
          </p>
          <blockquote className="font-editorial text-2xl sm:text-4xl leading-snug text-[#F5F0E6]">
            “{quote}”
          </blockquote>
          <p className="mt-6 text-sm text-[#D4BA87] tracking-wide">
            — {isRtl ? data.profile.fullNameAr : data.profile.fullNameEn}
          </p>
        </div>
      </section>

      {/* 6. CLOSING INVITATION */}
      <section className="bg-[#F5F0E6] py-24">
        <div className="mx-auto max-w-[920px] px-6 sm:px-10 text-center">
          <h2 className="font-editorial text-3xl sm:text-5xl text-[#123C32]">
            {t.home.closingTitle}
          </h2>
          <p className="mt-4 text-base text-[#5E635F] max-w-xl mx-auto">
            {t.home.closingText}
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <InternalLink
              route="contact"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-2.5 bg-[#123C32] px-8 py-3.5 text-sm font-medium text-[#F5F0E6] hover:bg-[#1B5245] transition-colors cursor-pointer"
            >
              <span>{t.home.closingCta}</span>
              <ArrowIcon size={16} />
            </InternalLink>
          </div>
        </div>
      </section>
    </div>
  );
};
