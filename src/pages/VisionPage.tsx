import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { Language, PageRoute } from '../types/portfolio';
import { getTranslations } from '../data/translations';
import { GENERATED_IMAGES } from '../data/defaultData';
import { MoroccanStarIcon } from '../components/MoroccanMotifs';
import { InternalLink } from '../components/InternalLink';

interface VisionPageProps {
  lang: Language;
  onNavigate: (route: PageRoute) => void;
}

export const VisionPage: React.FC<VisionPageProps> = ({ lang, onNavigate }) => {
  const t = getTranslations(lang);
  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div className="bg-[#0B2620] text-[#F5F0E6] min-h-screen">
      {/* Horizon hero */}
      <section className="relative min-h-[78vh] flex items-end overflow-hidden">
        <img
          src={GENERATED_IMAGES.visionHorizon}
          alt="Moroccan mountain valley horizon at golden dusk"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B2620] via-[#0B2620]/55 to-[#0B2620]/30" />

        <div className="relative z-10 mx-auto w-full max-w-[1160px] px-6 sm:px-10 pt-36 pb-20">
          <div className="flex items-center gap-2 text-xs text-[#F5F0E6]/70 mb-8">
            <InternalLink
              route="home"
              onNavigate={onNavigate}
              className="hover:text-[#D4BA87] cursor-pointer"
            >
              {t.nav.home}
            </InternalLink>
            <span>/</span>
            <span className="text-[#D4BA87]">{t.vision.breadcrumb}</span>
          </div>

          <p className="flex items-center gap-2 text-xs tracking-[0.2em] text-[#D4BA87] uppercase mb-4">
            <MoroccanStarIcon size={12} />
            <span>{t.vision.kicker}</span>
          </p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="font-editorial text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1.06] max-w-3xl"
          >
            {t.vision.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14 }}
            className="mt-6 text-lg sm:text-xl leading-relaxed text-[#F5F0E6]/85 max-w-2xl"
          >
            {t.vision.lead}
          </motion.p>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="relative py-24 border-t border-[#B99A62]/20">
        <div className="moroccan-lattice pointer-events-none absolute inset-0 opacity-20" />
        <div className="relative z-10 mx-auto max-w-[1160px] px-6 sm:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#B99A62]/25 border border-[#B99A62]/25">
            {t.vision.pillars.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                className="bg-[#123C32] p-10 flex flex-col justify-between min-h-[260px]"
              >
                <span className="font-tabular text-xs text-[#D4BA87]">{pillar.num}</span>
                <div className="mt-8">
                  <h2 className="font-editorial text-3xl text-[#F5F0E6]">
                    {pillar.title}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#F5F0E6]/78 leading-relaxed">
                    {pillar.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <InternalLink
              route="contact"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-2.5 bg-[#B99A62] px-8 py-3.5 text-sm font-semibold text-[#123C32] hover:bg-[#D4BA87] transition-colors cursor-pointer"
            >
              <span>{t.vision.closingAction}</span>
              <ArrowIcon size={16} />
            </InternalLink>
          </div>
        </div>
      </section>
    </div>
  );
};
