import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { Language, PageRoute, PortfolioData } from '../types/portfolio';
import { getTranslations } from '../data/translations';
import { MoroccanStarIcon, SectionDivider } from '../components/MoroccanMotifs';
import { InternalLink } from '../components/InternalLink';

interface AboutPageProps {
  lang: Language;
  data: PortfolioData;
  onNavigate: (route: PageRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ lang, data, onNavigate }) => {
  const t = getTranslations(lang);
  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const title = isRtl ? data.profile.aboutTitleAr : data.profile.aboutTitleEn;
  const paragraphs = (isRtl ? data.profile.aboutBioAr : data.profile.aboutBioEn)
    .split('\n')
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="bg-[#F5F0E6] pt-28 pb-24">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10">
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
          <span className="text-[#123C32]">{t.about.breadcrumb}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* Editorial story */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7"
          >
            <p className="text-xs tracking-[0.2em] text-[#937A4B] uppercase mb-3">
              {t.about.kicker}
            </p>
            <h1 className="font-editorial text-[clamp(2.4rem,4.5vw,3.9rem)] leading-[1.08] text-[#123C32]">
              {title}
            </h1>

            <div className="mt-10 space-y-6 text-base sm:text-lg leading-[1.8] text-[#2C3330] max-w-[65ch]">
              {paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </motion.div>

          {/* Arch-framed visual & snapshot */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="border border-[#B99A62]/45 p-2 bg-[#FAF7F1]">
              <div className="relative overflow-hidden moroccan-arch-top aspect-[4/5] bg-gradient-to-b from-[#174A3D] via-[#123C32] to-[#0B2620] flex items-end justify-center">
                {/* Subtle Moroccan geometric lattice behind portrait */}
                <div className="moroccan-lattice pointer-events-none absolute inset-0 opacity-25" />
                {/* Soft antique-gold radial rim backlight to harmonize portrait */}
                <div
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(212,186,135,0.22),transparent_62%)]"
                  aria-hidden="true"
                />
                {/* Delicate inner arch hairline */}
                <div
                  className="pointer-events-none absolute inset-3 moroccan-arch-top border border-[#B99A62]/25"
                  aria-hidden="true"
                />
                <img
                  src="/assets/aistudio/aziz_portrait_cutout.png"
                  alt={isRtl ? 'صورة شخصية لعزيز الداودي' : 'Portrait of Aziz Eddaoudi'}
                  referrerPolicy="no-referrer"
                  className="relative z-10 h-[92%] w-auto max-w-full object-contain object-bottom drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)]"
                />
                {/* Subtle bottom gradient blend grounding the portrait edge */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0B2620]/70 to-transparent z-20"
                  aria-hidden="true"
                />
              </div>
              <div className="px-3 pt-3 pb-1 flex items-center justify-between text-xs text-[#777B78]">
                <span className="font-editorial text-sm text-[#123C32]">
                  {isRtl ? data.profile.fullNameAr : data.profile.fullNameEn}
                </span>
                <span>{isRtl ? data.profile.locationAr : data.profile.locationEn}</span>
              </div>
            </div>

            <div className="bg-[#FAF7F1] border border-[#123C32]/12 p-7">
              <h2 className="text-xs tracking-[0.16em] text-[#937A4B] uppercase mb-5">
                {t.about.snapshotTitle}
              </h2>
              <dl className="space-y-4 text-sm">
                <div className="pb-4 border-b border-[#123C32]/10">
                  <dt className="text-[#777B78] text-xs mb-1">{t.about.snapshotFocus}</dt>
                  <dd className="text-[#123C32] font-medium">{t.about.snapshotFocusVal}</dd>
                </div>
                <div className="pb-4 border-b border-[#123C32]/10">
                  <dt className="text-[#777B78] text-xs mb-1">{t.about.snapshotBase}</dt>
                  <dd className="text-[#123C32] font-medium">
                    {isRtl ? data.profile.locationAr : data.profile.locationEn}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#777B78] text-xs mb-1">{t.about.snapshotApproach}</dt>
                  <dd className="text-[#123C32] font-medium">{t.about.snapshotApproachVal}</dd>
                </div>
              </dl>
            </div>
          </motion.div>
        </div>

        <SectionDivider className="my-20" />

        {/* What Can I Offer You? */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 text-xs tracking-[0.2em] text-[#937A4B] uppercase mb-3">
                <MoroccanStarIcon size={12} />
                <span>{t.about.offerKicker}</span>
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#123C32]">
                {t.about.offerTitle}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#525754] leading-relaxed">
                {t.about.offerSubtitle}
              </p>
            </div>
            <InternalLink
              route="contact"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-2 self-start sm:self-auto bg-[#123C32] px-6 py-3 text-sm font-medium text-[#F5F0E6] hover:bg-[#1B5245] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{t.about.offerCta}</span>
              <ArrowIcon size={15} />
            </InternalLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.about.offerItems.map((item, idx) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.05, duration: 0.45 }}
                className="bg-[#FAF7F1] border border-[#123C32]/12 hover:border-[#B99A62] transition-colors p-7 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-tabular text-xs text-[#B99A62]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <MoroccanStarIcon size={11} className="text-[#B99A62]/70" />
                </div>
                <h3 className="font-editorial text-2xl text-[#123C32] leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-[#525754] leading-relaxed">{item.desc}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <SectionDivider className="my-20" />

        {/* My Personal Philosophy */}
        <section>
          <div className="flex items-center gap-3 mb-10">
            <MoroccanStarIcon size={18} className="text-[#B99A62]" />
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#123C32]">
              {t.about.philosophyTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px bg-[#123C32]/15 border border-[#123C32]/15">
            {t.about.philosophyItems.map((item, idx) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.06, duration: 0.45 }}
                className="bg-[#FAF7F1] p-7 flex flex-col justify-between min-h-[150px]"
              >
                <span className="font-tabular text-xs text-[#B99A62]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="font-editorial text-xl text-[#123C32] leading-snug mt-4">
                  {item}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-14 flex justify-end">
            <InternalLink
              route="journey"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-2.5 bg-[#123C32] px-7 py-3.5 text-sm font-medium text-[#F5F0E6] hover:bg-[#1B5245] transition-colors cursor-pointer"
            >
              <span>{t.about.nextLink}</span>
              <ArrowIcon size={16} />
            </InternalLink>
          </div>
        </section>
      </div>
    </div>
  );
};
