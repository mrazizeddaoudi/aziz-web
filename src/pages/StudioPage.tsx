import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Play, Camera } from 'lucide-react';
import { Language, PageRoute, PortfolioData, StudioCategory } from '../types/portfolio';
import { getTranslations } from '../data/translations';
import { isSafeImageSrc, safeHref } from '../lib/firebase';
import { MoroccanStarIcon, StudioVectorStudy } from '../components/MoroccanMotifs';
import { InternalLink } from '../components/InternalLink';

interface StudioPageProps {
  lang: Language;
  data: PortfolioData;
  onNavigate: (route: PageRoute) => void;
}

export const StudioPage: React.FC<StudioPageProps> = ({ lang, data, onNavigate }) => {
  const t = getTranslations(lang);
  const isRtl = lang === 'ar';
  const [filter, setFilter] = useState<'all' | StudioCategory>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const items = useMemo(
    () =>
      filter === 'all'
        ? data.studioItems
        : data.studioItems.filter((item) => item.category === filter),
    [data.studioItems, filter]
  );

  useEffect(() => {
    if (lightboxIdx === null || items.length === 0) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + (isRtl ? -1 : 1) + items.length) % items.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + (isRtl ? 1 : -1) + items.length) % items.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, items.length, isRtl]);

  const categories: ('all' | StudioCategory)[] = [
    'all',
    'cameraman',
    'field-media',
    'digital-design',
    'apparel',
    'branding',
    'moroccan-geometry',
    'poetry',
  ];

  const activeItem = lightboxIdx !== null ? items[lightboxIdx] : null;

  return (
    <div className="bg-[#F5F0E6] pt-28 pb-24 min-h-screen">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
        <div className="flex items-center gap-2 text-xs text-[#777B78] mb-10">
          <InternalLink
            route="home"
            onNavigate={onNavigate}
            className="hover:text-[#123C32] cursor-pointer"
          >
            {t.nav.home}
          </InternalLink>
          <span>/</span>
          <span className="text-[#123C32]">{t.studio.breadcrumb}</span>
        </div>

        <div className="max-w-3xl mb-10">
          <p className="flex items-center gap-2 text-xs tracking-[0.2em] text-[#937A4B] uppercase mb-3">
            <MoroccanStarIcon size={12} />
            <span>{t.studio.kicker}</span>
          </p>
          <h1 className="font-editorial text-[clamp(2.4rem,4.6vw,3.9rem)] leading-[1.08] text-[#123C32]">
            {t.studio.title}
          </h1>
          <p className="mt-4 text-base text-[#525754] leading-relaxed">
            {t.studio.subtitle}
          </p>
        </div>

        {/* Filter bar */}
        <div className="flex flex-wrap gap-2 pb-10 mb-10 border-b border-[#123C32]/15">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setFilter(cat);
                setLightboxIdx(null);
              }}
              className={`px-4 py-2 text-xs sm:text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                filter === cat
                  ? 'bg-[#123C32] text-[#F5F0E6] border-[#123C32]'
                  : 'bg-[#FAF7F1] text-[#4A504C] border-[#123C32]/15 hover:border-[#B99A62]'
              }`}
            >
              {t.studio.filters[cat]}
            </button>
          ))}
        </div>

        {/* Cameraman Editorial Header */}
        {filter === 'cameraman' && (
          <div className="mb-10 bg-[#FAF7F1] border border-[#123C32]/12 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="h-12 w-12 bg-[#123C32] text-[#D4BA87] flex items-center justify-center shrink-0">
              <Camera size={22} />
            </div>
            <div>
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#123C32]">
                {t.studio.cameramanTitle}
              </h2>
              <p className="mt-1 text-sm text-[#525754] leading-relaxed">
                {t.studio.cameramanSub}
              </p>
            </div>
          </div>
        )}

        {/* Masonry Gallery using CSS columns */}
        {items.length === 0 ? (
          <div className="py-20 px-6 text-center bg-[#FAF7F1] border border-[#123C32]/12">
            <Camera size={28} className="mx-auto text-[#937A4B] mb-4" />
            <p className="text-sm text-[#5E635F]">
              {filter === 'cameraman'
                ? t.studio.cameramanEmpty
                : isRtl
                ? 'لا توجد مواد مضافة في هذا القسم حالياً.'
                : 'No items in this section yet.'}
            </p>
          </div>
        ) : (
        <div className="columns-1 md:columns-2 lg:columns-3 gap-7 space-y-7">
          {items.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45 }}
              onClick={() => setLightboxIdx(idx)}
              className="group break-inside-avoid w-full text-start block bg-[#FAF7F1] border border-[#123C32]/12 hover:border-[#B99A62] transition-colors overflow-hidden cursor-pointer"
            >
              {item.mediaType === 'image' && isSafeImageSrc(item.mediaUrl) && (
                <div className="overflow-hidden bg-[#191D1B]">
                  <img
                    src={isSafeImageSrc(item.mediaUrl)}
                    alt={isRtl ? item.titleAr : item.titleEn}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              )}

              {item.mediaType === 'svg-study' && (
                <StudioVectorStudy studyKey={item.studyKey} />
              )}

              {item.mediaType === 'video' && (
                <div className="h-56 w-full bg-[#123C32] flex flex-col items-center justify-center gap-2 text-[#D4BA87]">
                  <Play size={30} />
                  <span className="text-xs tracking-wider">VIDEO</span>
                </div>
              )}

              {item.mediaType === 'text' && (
                <div className="bg-[#123C32] text-[#F5F0E6] p-8">
                  <MoroccanStarIcon size={14} className="text-[#B99A62] mb-4" />
                  <p className="font-editorial text-xl leading-relaxed whitespace-pre-line">
                    {isRtl ? item.captionAr : item.captionEn}
                  </p>
                </div>
              )}

              <div className="p-5">
                <p className="text-xs text-[#937A4B]">
                  {t.studio.filters[item.category]}
                </p>
                <h2 className="font-editorial text-2xl text-[#123C32] mt-1">
                  {isRtl ? item.titleAr : item.titleEn}
                </h2>
                {item.mediaType !== 'text' && (
                  <p className="mt-1.5 text-xs text-[#5E635F] leading-relaxed line-clamp-2">
                    {isRtl ? item.captionAr : item.captionEn}
                  </p>
                )}
              </div>
            </motion.button>
          ))}
        </div>
        )}
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activeItem && lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#0B2620]/96 p-5 sm:p-10"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              className="absolute top-6 end-6 h-11 w-11 flex items-center justify-center border border-[#B99A62]/50 text-[#F5F0E6] cursor-pointer"
              aria-label={t.studio.closeLightbox}
            >
              <X size={20} />
            </button>

            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIdx((lightboxIdx - 1 + items.length) % items.length);
                  }}
                  className="absolute start-5 top-1/2 -translate-y-1/2 h-11 w-11 flex items-center justify-center border border-[#B99A62]/40 text-[#F5F0E6] hover:bg-[#123C32] cursor-pointer"
                  aria-label={t.studio.prev}
                >
                  {isRtl ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIdx((lightboxIdx + 1) % items.length);
                  }}
                  className="absolute end-5 top-1/2 -translate-y-1/2 h-11 w-11 flex items-center justify-center border border-[#B99A62]/40 text-[#F5F0E6] hover:bg-[#123C32] cursor-pointer"
                  aria-label={t.studio.next}
                >
                  {isRtl ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
                </button>
              </>
            )}

            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full bg-[#191D1B] border border-[#B99A62]/30 overflow-hidden"
            >
              {activeItem.mediaType === 'image' && isSafeImageSrc(activeItem.mediaUrl) && (
                <img
                  src={isSafeImageSrc(activeItem.mediaUrl)}
                  alt={isRtl ? activeItem.titleAr : activeItem.titleEn}
                  referrerPolicy="no-referrer"
                  className="max-h-[68vh] w-full object-contain bg-[#0B2620]"
                />
              )}
              {activeItem.mediaType === 'svg-study' && (
                <StudioVectorStudy studyKey={activeItem.studyKey} />
              )}
              {activeItem.mediaType === 'text' && (
                <div className="bg-[#123C32] text-[#F5F0E6] p-12 text-center">
                  <MoroccanStarIcon size={20} className="text-[#B99A62] mx-auto mb-6" />
                  <p className="font-editorial text-2xl sm:text-3xl leading-relaxed whitespace-pre-line max-w-2xl mx-auto">
                    {isRtl ? activeItem.captionAr : activeItem.captionEn}
                  </p>
                </div>
              )}
              {activeItem.mediaType === 'video' && (
                <div className="p-16 bg-[#123C32] text-center">
                  <p className="text-sm text-[#D4BA87] mb-4">
                    {isRtl ? activeItem.titleAr : activeItem.titleEn}
                  </p>
                  {safeHref(activeItem.mediaUrl) && (
                    <a
                      href={safeHref(activeItem.mediaUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-2.5 bg-[#B99A62] text-[#123C32] text-sm font-semibold"
                    >
                      Open Video
                    </a>
                  )}
                </div>
              )}
              <div className="p-6 text-[#F5F0E6] flex flex-col gap-1">
                <span className="text-xs text-[#D4BA87]">
                  {t.studio.filters[activeItem.category]}
                </span>
                <h3 className="font-editorial text-2xl">
                  {isRtl ? activeItem.titleAr : activeItem.titleEn}
                </h3>
                {activeItem.mediaType !== 'text' && (
                  <p className="mt-1 text-sm text-[#F5F0E6]/75">
                    {isRtl ? activeItem.captionAr : activeItem.captionEn}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
