import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Printer, X, Play, ChevronLeft, ChevronRight } from 'lucide-react';
import { Language, PageRoute, PortfolioData, StudioItem } from '../types/portfolio';
import { getTranslations } from '../data/translations';
import { isSafeImageSrc, safeHref } from '../lib/firebase';
import { MoroccanStarIcon, SectionDivider } from '../components/MoroccanMotifs';
import { AzizLogo } from '../components/AzizLogo';
import { InternalLink } from '../components/InternalLink';

interface JourneyPageProps {
  lang: Language;
  data: PortfolioData;
  onNavigate: (route: PageRoute) => void;
}

export const JourneyPage: React.FC<JourneyPageProps> = ({ lang, data, onNavigate }) => {
  const t = getTranslations(lang);
  const isRtl = lang === 'ar';
  const [selectedMedia, setSelectedMedia] = useState<StudioItem | null>(null);

  const profSkills = data.skills.filter((s) => s.group === 'professional');
  const fieldMedia = data.studioItems.filter((item) => item.category === 'field-media');

  const selectedIndex = selectedMedia
    ? fieldMedia.findIndex((item) => item.id === selectedMedia.id)
    : -1;

  const goPrevMedia = () => {
    if (fieldMedia.length === 0 || selectedIndex < 0) return;
    setSelectedMedia(fieldMedia[(selectedIndex - 1 + fieldMedia.length) % fieldMedia.length]);
  };

  const goNextMedia = () => {
    if (fieldMedia.length === 0 || selectedIndex < 0) return;
    setSelectedMedia(fieldMedia[(selectedIndex + 1) % fieldMedia.length]);
  };

  useEffect(() => {
    if (!selectedMedia) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedMedia(null);
      } else if (e.key === 'ArrowRight') {
        if (isRtl) goPrevMedia();
        else goNextMedia();
      } else if (e.key === 'ArrowLeft') {
        if (isRtl) goNextMedia();
        else goPrevMedia();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const safeCvEn = safeHref(data.profile.cvUrlEn);
  const safeCvAr = safeHref(data.profile.cvUrlAr);

  const handleExportPdf = () => {
    window.print();
  };

  return (
    <div className="bg-[#F5F0E6] pt-28 pb-24 print:bg-white print:pt-0 print:pb-0">
      <div className="no-print mx-auto max-w-[1200px] px-6 sm:px-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-[#777B78] mb-10">
          <InternalLink
            route="home"
            onNavigate={onNavigate}
            className="hover:text-[#123C32] cursor-pointer"
          >
            {t.nav.home}
          </InternalLink>
          <span>/</span>
          <span className="text-[#123C32]">{t.journey.breadcrumb}</span>
        </div>

        {/* Header & CV PDF Button */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#123C32]/15">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] text-[#937A4B] uppercase mb-3">
              {t.journey.kicker}
            </p>
            <h1 className="font-editorial text-[clamp(2.4rem,4.4vw,3.8rem)] leading-[1.08] text-[#123C32]">
              {t.journey.title}
            </h1>
            <p className="mt-4 text-base text-[#525754] leading-relaxed">
              {t.journey.subtitle}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={handleExportPdf}
              className="inline-flex items-center gap-2.5 bg-[#123C32] px-6 py-3 text-sm font-medium text-[#F5F0E6] hover:bg-[#1B5245] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Printer size={16} />
              <span>{t.journey.exportCvBtn}</span>
            </button>
            {safeCvEn && lang === 'en' && (
              <a
                href={safeCvEn}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-5 py-3 text-sm border border-[#123C32]/25 text-[#123C32] hover:border-[#B99A62]"
              >
                Uploaded CV (EN)
              </a>
            )}
            {safeCvAr && lang === 'ar' && (
              <a
                href={safeCvAr}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-5 py-3 text-sm border border-[#123C32]/25 text-[#123C32] hover:border-[#B99A62]"
              >
                السيرة المرفوعة (AR)
              </a>
            )}
          </div>
        </div>

        {/* Interactive Timeline */}
        <section className="py-16">
          <div className="flex items-center justify-between flex-wrap gap-4 mb-12">
            <h2 className="font-editorial text-3xl text-[#123C32]">
              {t.journey.timelineTitle}
            </h2>
          </div>

          <div className="relative">
            {/* Vertical gold axis line */}
            <div
              className="hidden md:block absolute top-2 bottom-2 start-[180px] w-px bg-[#B99A62]/45"
              aria-hidden="true"
            />

            <div className="space-y-8">
              {data.experiences.map((exp, idx) => (
                <motion.article
                  key={exp.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                  className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-4 md:gap-10 relative"
                >
                  {/* Duration rail */}
                  <div className="md:text-end md:pe-6 pt-1">
                    <p className="font-editorial text-2xl text-[#123C32]">
                      {isRtl ? exp.durationAr : exp.durationEn}
                    </p>
                    <p className="text-xs text-[#937A4B] mt-0.5">
                      {isRtl ? exp.sectorAr : exp.sectorEn}
                    </p>
                  </div>

                  {/* Node diamond */}
                  <div
                    className="hidden md:flex absolute top-2.5 start-[174px] h-3 w-3 rotate-45 border border-[#B99A62] bg-[#F5F0E6]"
                    aria-hidden="true"
                  />

                  {/* Details block */}
                  <div className="bg-[#FAF7F1] border border-[#123C32]/12 p-7 hover:border-[#B99A62] transition-colors">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-editorial text-2xl sm:text-3xl text-[#123C32]">
                        {exp.company}
                      </h3>
                      <span className="text-xs text-[#777B78]">
                        {isRtl ? exp.roleAr : exp.roleEn}
                      </span>
                    </div>
                    <p className="mt-3 text-sm sm:text-base text-[#4A504C] leading-relaxed">
                      {isRtl ? exp.summaryAr : exp.summaryEn}
                    </p>
                    {(() => {
                      const label = (isRtl ? exp.periodLabelAr : exp.periodLabelEn || '').trim();
                      if (
                        !label ||
                        label === 'Dates editable in Admin' ||
                        label === 'التواريخ قابلة للتحديث من لوحة الإدارة'
                      ) {
                        return null;
                      }
                      return <p className="mt-4 text-xs text-[#777B78]">{label}</p>;
                    })()}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* Operational Skills */}
        <section className="py-16">
          <h2 className="font-editorial text-3xl text-[#123C32] mb-8">
            {t.journey.skillsTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#123C32]/12 border border-[#123C32]/12">
            {profSkills.map((sk) => (
              <div key={sk.id} className="bg-[#FAF7F1] p-6">
                <div className="flex items-center gap-2 text-[#B99A62] mb-3">
                  <MoroccanStarIcon size={12} />
                </div>
                <p className="font-medium text-sm text-[#123C32]">
                  {isRtl ? sk.labelAr : sk.labelEn}
                </p>
                <p className="mt-1.5 text-xs text-[#777B78] leading-relaxed">
                  {isRtl ? sk.noteAr : sk.noteEn}
                </p>
              </div>
            ))}
          </div>
        </section>

        <SectionDivider />

        {/* Machines. Projects. Real Experience. Gallery */}
        <section className="pt-16">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#123C32]">
                {t.journey.galleryTitle}
              </h2>
              <p className="mt-2 text-sm text-[#5E635F] max-w-2xl">
                {t.journey.gallerySub}
              </p>
            </div>
            <p className="font-tabular text-xs text-[#937A4B] tracking-wider">
              {fieldMedia.length} {isRtl ? 'صورة ميدانية' : 'field photos'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {fieldMedia.map((media) => (
              <button
                key={media.id}
                type="button"
                onClick={() => setSelectedMedia(media)}
                className="group flex flex-col text-start bg-[#FAF7F1] border border-[#123C32]/12 overflow-hidden hover:border-[#B99A62] transition-colors cursor-pointer"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#191D1B]">
                  {media.mediaType === 'video' ? (
                    <div className="h-full w-full flex flex-col items-center justify-center bg-[#123C32] text-[#F5F0E6] gap-3">
                      <Play size={34} className="text-[#D4BA87]" />
                      <span className="text-xs tracking-wider text-[#D4BA87]">
                        {t.journey.viewMedia}
                      </span>
                    </div>
                  ) : (
                    <img
                      src={isSafeImageSrc(media.mediaUrl)}
                      alt={isRtl ? media.titleAr : media.titleEn}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-editorial text-xl text-[#123C32] leading-snug">
                    {isRtl ? media.titleAr : media.titleEn}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#5E635F] leading-relaxed">
                    {isRtl ? media.captionAr : media.captionEn}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Hidden on screen, visible cleanly when user exports Bilingual PDF CV via Print */}
      <div className="hidden print-cv-only bg-white text-[#191D1B] p-8 max-w-[820px] mx-auto">
        <div className="flex items-start justify-between border-b-2 border-[#123C32] pb-6 mb-6">
          <div>
            <h1 className="font-editorial text-3xl text-[#123C32]">
              {data.profile.fullNameEn} / {data.profile.fullNameAr}
            </h1>
            <p className="text-sm text-[#937A4B] mt-1">
              Professional Excavator Operator · سائق حفارة محترف
            </p>
            <p className="text-xs text-[#555] mt-1">
              {data.profile.locationEn} · {data.profile.sloganEn}
            </p>
          </div>
          <AzizLogo size={48} variant="dark" />
        </div>

        <div className="grid grid-cols-2 gap-6 mb-6 pb-6 border-b border-neutral-200 text-xs leading-relaxed">
          <div dir="ltr">
            <h2 className="font-semibold text-[#123C32] uppercase tracking-wider mb-2">Profile</h2>
            <p>{data.profile.heroSubtitleEn}</p>
          </div>
          <div dir="rtl">
            <h2 className="font-semibold text-[#123C32] mb-2">نبذة شخصية</h2>
            <p>{data.profile.heroSubtitleAr}</p>
          </div>
        </div>

        <h2 className="font-semibold text-sm text-[#123C32] uppercase tracking-wider mb-3">
          Work Experience / الخبرة المهنية
        </h2>
        <div className="space-y-3 mb-6 pb-6 border-b border-neutral-200">
          {data.experiences.map((exp) => (
            <div key={exp.id} className="flex justify-between gap-4 text-xs">
              <div>
                <p className="font-semibold text-[#191D1B]">{exp.company}</p>
                <p className="text-[#555]">
                  {exp.roleEn} / {exp.roleAr}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-medium text-[#123C32]">{exp.durationEn}</p>
                <p className="text-[#666]" dir="rtl">{exp.durationAr}</p>
              </div>
            </div>
          ))}
        </div>

        <h2 className="font-semibold text-sm text-[#123C32] uppercase tracking-wider mb-2">
          Core Skills / المهارات الأساسية
        </h2>
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div>
            <p className="font-medium text-[#123C32] mb-1">Field Operations</p>
            <p>{profSkills.map((s) => s.labelEn).join(' · ')}</p>
          </div>
          <div>
            <p className="font-medium text-[#123C32] mb-1">Digital Interests</p>
            <p>{data.skills.filter((s) => s.group === 'digital').map((s) => s.labelEn).join(' · ')}</p>
          </div>
        </div>
      </div>

      {/* Media Lightbox */}
      <AnimatePresence>
        {selectedMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMedia(null)}
            className="no-print fixed inset-0 z-[90] flex items-center justify-center bg-[#0B2620]/95 p-6"
          >
            <button
              type="button"
              onClick={() => setSelectedMedia(null)}
              className="absolute top-6 end-6 h-11 w-11 flex items-center justify-center border border-[#B99A62]/50 text-[#F5F0E6] hover:bg-[#B99A62]/15 cursor-pointer z-10"
              aria-label={t.studio.closeLightbox}
            >
              <X size={20} />
            </button>
            {fieldMedia.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goPrevMedia();
                  }}
                  aria-label={isRtl ? 'الصورة السابقة' : 'Previous photo'}
                  className="absolute start-4 sm:start-6 top-1/2 -translate-y-1/2 h-11 w-11 flex items-center justify-center border border-[#B99A62]/50 bg-[#0B2620]/70 text-[#F5F0E6] hover:bg-[#B99A62]/20 cursor-pointer z-10"
                >
                  {isRtl ? <ChevronRight size={22} /> : <ChevronLeft size={22} />}
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goNextMedia();
                  }}
                  aria-label={isRtl ? 'الصورة التالية' : 'Next photo'}
                  className="absolute end-4 sm:end-6 top-1/2 -translate-y-1/2 h-11 w-11 flex items-center justify-center border border-[#B99A62]/50 bg-[#0B2620]/70 text-[#F5F0E6] hover:bg-[#B99A62]/20 cursor-pointer z-10"
                >
                  {isRtl ? <ChevronLeft size={22} /> : <ChevronRight size={22} />}
                </button>
              </>
            )}
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full bg-[#191D1B] border border-[#B99A62]/30 overflow-hidden"
            >
              {selectedMedia.mediaType === 'video' ? (
                <div className="aspect-video w-full bg-[#0B2620] flex flex-col items-center justify-center p-8 text-center">
                  <p className="text-sm text-[#D4BA87] mb-3">
                    {isRtl ? selectedMedia.titleAr : selectedMedia.titleEn}
                  </p>
                  {safeHref(selectedMedia.mediaUrl) ? (
                    <a
                      href={safeHref(selectedMedia.mediaUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-2.5 bg-[#B99A62] text-[#123C32] text-sm font-medium"
                    >
                      Open Video
                    </a>
                  ) : null}
                </div>
              ) : isSafeImageSrc(selectedMedia.mediaUrl) ? (
                <img
                  src={isSafeImageSrc(selectedMedia.mediaUrl)}
                  alt={isRtl ? selectedMedia.titleAr : selectedMedia.titleEn}
                  referrerPolicy="no-referrer"
                  className="max-h-[70vh] w-full object-contain bg-[#0B2620]"
                />
              ) : null}
              <div className="p-6 text-[#F5F0E6] flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-editorial text-2xl">
                    {isRtl ? selectedMedia.titleAr : selectedMedia.titleEn}
                  </h3>
                  <p className="mt-2 text-sm text-[#F5F0E6]/75">
                    {isRtl ? selectedMedia.captionAr : selectedMedia.captionEn}
                  </p>
                </div>
                {selectedIndex >= 0 && (
                  <span className="font-tabular text-xs text-[#D4BA87] shrink-0 pt-1">
                    {selectedIndex + 1} / {fieldMedia.length}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
