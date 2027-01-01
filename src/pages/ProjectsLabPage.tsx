import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  X,
} from 'lucide-react';
import { Language, PageRoute, PortfolioData, ProjectCategory, ProjectItem } from '../types/portfolio';
import { getTranslations } from '../data/translations';
import { PROJECT_GALLERIES } from '../data/defaultData';
import { MoroccanStarIcon, ProjectMockupVisual } from '../components/MoroccanMotifs';
import { isSafeImageSrc, safeHref } from '../lib/firebase';
import { InternalLink } from '../components/InternalLink';

function formatDomainLabel(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

interface ProjectsLabPageProps {
  lang: Language;
  data: PortfolioData;
  selectedSlug?: string | null;
  onSelectProject: (slug: string | null) => void;
  onNavigate: (route: PageRoute) => void;
}

export const ProjectsLabPage: React.FC<ProjectsLabPageProps> = ({
  lang,
  data,
  selectedSlug,
  onSelectProject,
  onNavigate,
}) => {
  const t = getTranslations(lang);
  const isRtl = lang === 'ar';
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;
  const ForwardIcon = isRtl ? ArrowLeft : ArrowRight;
  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;
  const NextIcon = isRtl ? ChevronLeft : ChevronRight;
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activeProject: ProjectItem | undefined = useMemo(
    () => (selectedSlug ? data.projects.find((p) => p.slug === selectedSlug) : undefined),
    [data.projects, selectedSlug]
  );

  const activeGallery = useMemo(
    () => (activeProject ? PROJECT_GALLERIES[activeProject.slug] || [] : []),
    [activeProject]
  );

  useEffect(() => {
    setLightboxIndex(null);
  }, [selectedSlug]);

  useEffect(() => {
    if (lightboxIndex === null || activeGallery.length === 0) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev + (isRtl ? -1 : 1) + activeGallery.length) % activeGallery.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev + (isRtl ? 1 : -1) + activeGallery.length) % activeGallery.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, activeGallery.length, isRtl]);

  const filteredProjects = useMemo(
    () => (filter === 'all' ? data.projects : data.projects.filter((p) => p.category === filter)),
    [data.projects, filter]
  );

  const categories: ('all' | ProjectCategory)[] = [
    'all',
    'web',
    'ecommerce',
    'ai',
    'digital-products',
    'creative',
    'future-ideas',
  ];

  // Dynamic Project Detail View
  if (activeProject) {
    const confirmedUrl = safeHref(activeProject.url);
    const activeLightboxItem = lightboxIndex !== null ? activeGallery[lightboxIndex] : null;
    const isBookProject = activeProject.slug === 'rihlat-al-khulud';
    const hasPortraitGallery = activeGallery.some((item) => item.orientation === 'portrait');
    const detailText = (isRtl ? activeProject.detailsAr : activeProject.detailsEn)
      .replace(
        /\s*Status can be updated from the Admin Dashboard once public launch is confirmed\.?/gi,
        ''
      )
      .replace(
        /\s*يمكن تحديث حالتها من لوحة الإدارة فور تأكيد الإطلاق الرسمي\.?/g,
        ''
      );

    return (
      <div className="bg-[#F5F0E6] pt-28 pb-24 min-h-screen">
        <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
          <InternalLink
            route="projects"
            onNavigate={(_route, slug) => onSelectProject(slug || null)}
            className="inline-flex items-center gap-2 text-sm text-[#123C32] hover:text-[#937A4B] mb-10 cursor-pointer"
          >
            <BackIcon size={16} />
            <span>{t.projects.backToLab}</span>
          </InternalLink>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
          >
            <div className={isBookProject ? 'lg:col-span-5' : 'lg:col-span-7'}>
              <div
                className={`border border-[#123C32]/15 p-2 ${
                  isBookProject ? 'bg-[#0E2B24] max-w-md mx-auto' : 'bg-[#FAF7F1]'
                }`}
              >
                {isSafeImageSrc(activeProject.imageUrl) ? (
                  <button
                    type="button"
                    onClick={() => activeGallery.length > 0 && setLightboxIndex(0)}
                    className={`w-full overflow-hidden block ${
                      isBookProject
                        ? 'aspect-[3/4] bg-[#0E2B24]'
                        : 'aspect-[16/9] bg-[#ECE5D8]'
                    } ${activeGallery.length > 0 ? 'cursor-zoom-in' : 'cursor-default'}`}
                  >
                    <img
                      src={isSafeImageSrc(activeProject.imageUrl)}
                      alt={activeProject.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain"
                    />
                  </button>
                ) : (
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <ProjectMockupVisual
                      mockupKey={activeProject.mockupKey}
                      name={activeProject.name}
                    />
                  </div>
                )}
              </div>
              {activeGallery.length > 0 && (
                <p
                  className={`mt-2.5 text-xs text-[#777B78] ${
                    isBookProject ? 'text-center' : ''
                  }`}
                >
                  {isBookProject
                    ? isRtl
                      ? 'انقر على الغلاف أو أي صفحة أدناه لعرضها بالحجم الكامل.'
                      : 'Click the cover or any preview page below to inspect full-size.'
                    : isRtl
                    ? 'انقر على أي صورة لعرضها بالحجم الكامل مع التعليق.'
                    : 'Click any screenshot to inspect it full-size with notes.'}
                </p>
              )}
            </div>

            <div className={`${isBookProject ? 'lg:col-span-7' : 'lg:col-span-5'} space-y-6`}>
              <div>
                <p className="text-xs tracking-[0.16em] text-[#937A4B] uppercase">
                  {isRtl ? activeProject.domainLabelAr : activeProject.domainLabelEn}
                </p>
                <h1 className="font-editorial text-4xl text-[#123C32] mt-2 leading-tight">
                  {activeProject.name}
                </h1>
              </div>

              <div className="border-y border-[#123C32]/12 py-4 flex items-center justify-between text-sm">
                <span className="text-[#777B78]">{t.projects.statusHeading}</span>
                <span className="font-semibold text-[#123C32]">
                  {t.projects.statusLabels[activeProject.status]}
                </span>
              </div>

              {!isBookProject && (
                <p className="text-base text-[#2C3330] leading-relaxed">
                  {isRtl ? activeProject.summaryAr : activeProject.summaryEn}
                </p>
              )}

              <div
                className={`space-y-3 text-[#2C3330] leading-relaxed whitespace-pre-line ${
                  isBookProject ? 'text-sm sm:text-base' : 'text-sm text-[#525754]'
                }`}
              >
                {detailText}
              </div>

              {activeProject.techStack && activeProject.techStack.length > 0 && (
                <div className="pt-2">
                  <p className="text-xs tracking-[0.14em] text-[#777B78] uppercase mb-2">
                    {isBookProject
                      ? isRtl
                        ? 'بيانات الإصدار'
                        : 'Edition Details'
                      : t.projects.focusHeading}
                  </p>
                  <p className="text-sm text-[#123C32]">
                    {activeProject.techStack.join(' · ')}
                  </p>
                </div>
              )}

              <div className="pt-4">
                {confirmedUrl ? (
                  <a
                    href={confirmedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 bg-[#123C32] px-6 py-3.5 text-sm font-medium text-[#F5F0E6] hover:bg-[#1B5245] transition-colors"
                  >
                    {isBookProject && <Download size={16} />}
                    <span>
                      {isBookProject
                        ? isRtl
                          ? 'تحميل الكتاب'
                          : 'Download Book'
                        : t.projects.viewProject}{' '}
                      · <span dir="ltr">{formatDomainLabel(confirmedUrl)}</span>
                    </span>
                    <ExternalLink size={15} />
                  </a>
                ) : (
                  <p className="text-xs text-[#777B78] border border-[#123C32]/12 bg-[#FAF7F1] p-4">
                    {t.projects.urlNotice}
                  </p>
                )}
              </div>
            </div>
          </motion.div>

          {/* Editorial Project Screenshot Gallery */}
          {activeGallery.length > 0 && (
            <section className="mt-20 pt-14 border-t border-[#123C32]/15">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <p className="flex items-center gap-2 text-xs tracking-[0.18em] text-[#937A4B] uppercase mb-2">
                    <MoroccanStarIcon size={11} />
                    <span>
                      {isBookProject
                        ? isRtl
                          ? 'تصفّح الإصدار'
                          : 'Inside the Book'
                        : isRtl
                        ? 'جولة داخل المنصة'
                        : 'Inside the Platform'}
                    </span>
                  </p>
                  <h2 className="font-editorial text-3xl text-[#123C32]">
                    {isBookProject
                      ? isRtl
                        ? 'الأغلفة وفهرس المحتويات'
                        : 'Covers & Table of Contents'
                      : isRtl
                      ? 'لقطات من واجهات وأقسام المشروع'
                      : 'Platform Screens & Key Sections'}
                  </h2>
                </div>
                <span className="text-xs font-tabular text-[#777B78]">
                  {activeGallery.length}{' '}
                  {isBookProject
                    ? isRtl
                      ? 'صفحات وأغلفة'
                      : 'covers & pages'
                    : isRtl
                    ? 'شاشات موثّقة'
                    : 'screens documented'}
                </span>
              </div>

              <div
                className={`grid gap-8 ${
                  hasPortraitGallery
                    ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                    : 'grid-cols-1 md:grid-cols-2'
                }`}
              >
                {activeGallery.map((shot, idx) => {
                  const isPortrait = shot.orientation === 'portrait';
                  return (
                    <motion.figure
                      key={shot.src}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.2) }}
                      className="group bg-[#FAF7F1] border border-[#123C32]/12 hover:border-[#B99A62] transition-colors flex flex-col overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        className={`w-full border-b border-[#123C32]/10 overflow-hidden cursor-zoom-in ${
                          isPortrait
                            ? 'aspect-[3/4] bg-[#ECE5D8] p-2'
                            : 'aspect-[16/9] bg-[#ECE5D8]'
                        }`}
                      >
                        <img
                          src={shot.src}
                          alt={isRtl ? shot.titleAr : shot.titleEn}
                          loading="lazy"
                          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      </button>
                      <figcaption className="p-5 flex-1 flex flex-col">
                        <div className="flex items-baseline justify-between gap-3">
                          <h3 className="font-editorial text-lg text-[#123C32]">
                            {isRtl ? shot.titleAr : shot.titleEn}
                          </h3>
                          <span className="text-[11px] font-tabular text-[#937A4B] shrink-0">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                        </div>
                        <p className="mt-2 text-xs sm:text-sm text-[#525754] leading-relaxed">
                          {isRtl ? shot.captionAr : shot.captionEn}
                        </p>
                      </figcaption>
                    </motion.figure>
                  );
                })}
              </div>
            </section>
          )}
        </div>

        {/* Full-screen Screenshot Lightbox */}
        <AnimatePresence>
          {activeLightboxItem && lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              role="dialog"
              aria-modal="true"
              aria-label={isRtl ? activeLightboxItem.titleAr : activeLightboxItem.titleEn}
              onClick={() => setLightboxIndex(null)}
              className="fixed inset-0 z-50 bg-[#0B2620]/94 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label={isRtl ? 'إغلاق' : 'Close'}
                className="fixed top-5 end-5 z-10 inline-flex h-10 w-10 items-center justify-center border border-[#F5F0E6]/25 bg-[#0B2620]/80 text-[#F5F0E6] hover:border-[#D4BA87] hover:text-[#D4BA87] transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>

              {activeGallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxIndex(
                        (lightboxIndex - 1 + activeGallery.length) % activeGallery.length
                      );
                    }}
                    aria-label={isRtl ? 'السابق' : 'Previous'}
                    className="fixed start-4 sm:start-6 top-1/2 -translate-y-1/2 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#F5F0E6]/25 bg-[#0B2620]/80 text-[#F5F0E6] hover:border-[#D4BA87] hover:text-[#D4BA87] transition-colors cursor-pointer"
                  >
                    <PrevIcon size={22} />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxIndex((lightboxIndex + 1) % activeGallery.length);
                    }}
                    aria-label={isRtl ? 'التالي' : 'Next'}
                    className="fixed end-4 sm:end-6 top-1/2 -translate-y-1/2 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#F5F0E6]/25 bg-[#0B2620]/80 text-[#F5F0E6] hover:border-[#D4BA87] hover:text-[#D4BA87] transition-colors cursor-pointer"
                  >
                    <NextIcon size={22} />
                  </button>
                </>
              )}

              <motion.div
                key={activeLightboxItem.src}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-6xl w-full max-h-[90vh] flex flex-col bg-[#FAF7F1] border border-[#B99A62]/40 overflow-hidden"
              >
                <div className="bg-[#ECE5D8] flex-1 min-h-0 flex items-center justify-center p-2 sm:p-4">
                  <img
                    src={activeLightboxItem.src}
                    alt={isRtl ? activeLightboxItem.titleAr : activeLightboxItem.titleEn}
                    className="max-h-[68vh] w-auto max-w-full object-contain"
                  />
                </div>
                <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-t border-[#123C32]/12">
                  <div className="space-y-1.5 max-w-3xl">
                    <h3 className="font-editorial text-xl text-[#123C32]">
                      {isRtl ? activeLightboxItem.titleAr : activeLightboxItem.titleEn}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#525754] leading-relaxed">
                      {isRtl ? activeLightboxItem.captionAr : activeLightboxItem.captionEn}
                    </p>
                  </div>
                  <span className="text-xs font-tabular text-[#937A4B] shrink-0">
                    {lightboxIndex + 1} / {activeGallery.length}
                  </span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="bg-[#F5F0E6] pt-28 pb-24 min-h-screen">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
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
          <span className="text-[#123C32]">{t.projects.breadcrumb}</span>
        </div>

        <div className="max-w-3xl mb-12">
          <p className="flex items-center gap-2 text-xs tracking-[0.2em] text-[#937A4B] uppercase mb-3">
            <MoroccanStarIcon size={12} />
            <span>{t.projects.kicker}</span>
          </p>
          <h1 className="font-editorial text-[clamp(2.4rem,4.6vw,3.9rem)] leading-[1.08] text-[#123C32]">
            {t.projects.title}
          </h1>
          <p className="mt-4 text-base text-[#525754] leading-relaxed">
            {t.projects.subtitle}
          </p>
        </div>

        {/* Category Filter Buttons (interactive tabs) */}
        <div className="flex flex-wrap gap-2 pb-10 mb-10 border-b border-[#123C32]/15">
          {categories.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#123C32] text-[#F5F0E6] border-[#123C32]'
                    : 'bg-[#FAF7F1] text-[#4A504C] border-[#123C32]/15 hover:border-[#B99A62] hover:text-[#123C32]'
                }`}
              >
                {t.projects.filters[cat]}
              </button>
            );
          })}
        </div>

        {filteredProjects.length === 0 ? (
          <div className="py-20 text-center border border-[#123C32]/12 bg-[#FAF7F1]">
            <p className="text-sm text-[#777B78]">{t.projects.emptyCategory}</p>
          </div>
        ) : (
          <div
            className={`grid grid-cols-1 md:grid-cols-2 gap-8 ${
              filteredProjects.length > 2 ? 'lg:grid-cols-3' : ''
            }`}
          >
            {filteredProjects.map((project, idx) => {
              const confirmedUrl = safeHref(project.url);
              const shotCount = (PROJECT_GALLERIES[project.slug] || []).length;
              const isBookCard = project.slug === 'rihlat-al-khulud';
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.25) }}
                  className="group flex flex-col bg-[#FAF7F1] border border-[#123C32]/12 hover:border-[#B99A62] transition-colors overflow-hidden"
                >
                  <InternalLink
                    route="projects"
                    projectSlug={project.slug}
                    onNavigate={(_route, slug) => onSelectProject(slug || null)}
                    className={`h-64 w-full overflow-hidden block text-start cursor-pointer ${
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
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#777B78]">
                      <span>{isRtl ? project.domainLabelAr : project.domainLabelEn}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#937A4B] font-medium">
                        {t.projects.statusLabels[project.status]}
                      </span>
                      {shotCount > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-tabular">
                            {shotCount}{' '}
                            {isBookCard
                              ? isRtl
                                ? 'صفحات'
                                : 'pages'
                              : isRtl
                              ? 'صور'
                              : 'screens'}
                          </span>
                        </>
                      )}
                    </div>

                    <h2 className="font-editorial text-2xl text-[#123C32] mt-2">
                      {project.name}
                    </h2>

                    <p className="mt-2.5 text-sm text-[#525754] leading-relaxed flex-1">
                      {isRtl ? project.summaryAr : project.summaryEn}
                    </p>

                    {project.techStack && project.techStack.length > 0 && (
                      <p className="mt-4 pt-3 border-t border-[#123C32]/10 text-xs text-[#777B78]">
                        {project.techStack.join(' · ')}
                      </p>
                    )}

                    <div className="mt-5 pt-4 border-t border-[#123C32]/10 flex flex-wrap items-center gap-3">
                      <InternalLink
                        route="projects"
                        projectSlug={project.slug}
                        onNavigate={(_route, slug) => onSelectProject(slug || null)}
                        className="inline-flex flex-1 min-w-[180px] items-center justify-center gap-2 bg-[#123C32] px-5 py-2.5 text-sm font-medium text-[#F5F0E6] hover:bg-[#1B5245] transition-colors cursor-pointer"
                      >
                        <span>{t.projects.openProjectPage}</span>
                        <ForwardIcon size={15} />
                      </InternalLink>

                      {confirmedUrl && (
                        <a
                          href={confirmedUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 border border-[#123C32]/25 px-4 py-2.5 text-xs font-medium text-[#123C32] hover:border-[#B99A62] hover:text-[#937A4B] transition-colors whitespace-nowrap"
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
        )}
      </div>
    </div>
  );
};
