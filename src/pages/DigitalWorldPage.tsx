import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { Language, PageRoute } from '../types/portfolio';
import { getTranslations } from '../data/translations';
import { GENERATED_IMAGES } from '../data/defaultData';
import { MoroccanStarIcon } from '../components/MoroccanMotifs';

interface DigitalWorldPageProps {
  lang: Language;
  onNavigate: (route: PageRoute) => void;
}

const DOMAIN_GLYPHS = [
  // 1 AI
  <svg key="g1" viewBox="0 0 36 36" className="w-9 h-9" fill="none">
    <polygon points="18,4 30,11 30,25 18,32 6,25 6,11" stroke="currentColor" strokeWidth="1.3" />
    <circle cx="18" cy="18" r="4" stroke="currentColor" strokeWidth="1.3" />
    <line x1="18" y1="4" x2="18" y2="14" stroke="currentColor" strokeWidth="1.2" />
  </svg>,
  // 2 Web
  <svg key="g2" viewBox="0 0 36 36" className="w-9 h-9" fill="none">
    <rect x="4" y="7" width="28" height="22" stroke="currentColor" strokeWidth="1.3" />
    <line x1="4" y1="13" x2="32" y2="13" stroke="currentColor" strokeWidth="1.2" />
    <path d="M12 21 L17 17 L17 25 Z" stroke="currentColor" strokeWidth="1.1" />
    <line x1="21" y1="21" x2="27" y2="21" stroke="currentColor" strokeWidth="1.2" />
  </svg>,
  // 3 Entrepreneurship
  <svg key="g3" viewBox="0 0 36 36" className="w-9 h-9" fill="none">
    <path d="M8 28 L18 8 L28 28 Z" stroke="currentColor" strokeWidth="1.3" />
    <line x1="13" y1="20" x2="23" y2="20" stroke="currentColor" strokeWidth="1.2" />
  </svg>,
  // 4 E-commerce
  <svg key="g4" viewBox="0 0 36 36" className="w-9 h-9" fill="none">
    <rect x="8" y="12" width="20" height="18" stroke="currentColor" strokeWidth="1.3" />
    <path d="M13 12 C13 7, 23 7, 23 12" stroke="currentColor" strokeWidth="1.3" />
    <rect x="15" y="18" width="6" height="6" transform="rotate(45 18 21)" stroke="currentColor" strokeWidth="1.1" />
  </svg>,
  // 5 SEO
  <svg key="g5" viewBox="0 0 36 36" className="w-9 h-9" fill="none">
    <circle cx="16" cy="16" r="9" stroke="currentColor" strokeWidth="1.3" />
    <line x1="23" y1="23" x2="30" y2="30" stroke="currentColor" strokeWidth="1.5" />
    <line x1="12" y1="16" x2="20" y2="16" stroke="currentColor" strokeWidth="1.1" />
  </svg>,
  // 6 Product Design
  <svg key="g6" viewBox="0 0 36 36" className="w-9 h-9" fill="none">
    <rect x="6" y="6" width="10" height="24" stroke="currentColor" strokeWidth="1.3" />
    <rect x="20" y="6" width="10" height="10" stroke="currentColor" strokeWidth="1.3" />
    <rect x="20" y="20" width="10" height="10" stroke="currentColor" strokeWidth="1.3" />
  </svg>,
  // 7 Automation
  <svg key="g7" viewBox="0 0 36 36" className="w-9 h-9" fill="none">
    <circle cx="10" cy="18" r="4" stroke="currentColor" strokeWidth="1.3" />
    <circle cx="26" cy="10" r="4" stroke="currentColor" strokeWidth="1.3" />
    <circle cx="26" cy="26" r="4" stroke="currentColor" strokeWidth="1.3" />
    <line x1="14" y1="16" x2="22" y2="12" stroke="currentColor" strokeWidth="1.2" />
    <line x1="14" y1="20" x2="22" y2="24" stroke="currentColor" strokeWidth="1.2" />
  </svg>,
  // 8 Experiments
  <svg key="g8" viewBox="0 0 36 36" className="w-9 h-9" fill="none">
    <path d="M14 6 H22 M15 6 V16 L8 28 H28 L21 16 V6" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    <line x1="12" y1="22" x2="24" y2="22" stroke="currentColor" strokeWidth="1.1" />
  </svg>,
];

export const DigitalWorldPage: React.FC<DigitalWorldPageProps> = ({ lang, onNavigate }) => {
  const t = getTranslations(lang);
  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div className="bg-[#0B2620] text-[#F5F0E6] min-h-screen">
      {/* Dramatic dark editorial hero */}
      <section className="relative pt-32 pb-20 overflow-hidden border-b border-[#B99A62]/20">
        <div className="moroccan-lattice pointer-events-none absolute inset-0 opacity-25" />
        <div className="relative z-10 mx-auto max-w-[1280px] px-6 sm:px-10">
          <div className="flex items-center gap-2 text-xs text-[#F5F0E6]/60 mb-10">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-[#D4BA87] cursor-pointer"
            >
              {t.nav.home}
            </button>
            <span>/</span>
            <span className="text-[#D4BA87]">{t.digital.breadcrumb}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-2 text-xs tracking-[0.2em] text-[#D4BA87] uppercase mb-4">
                <MoroccanStarIcon size={12} />
                <span>{t.digital.kicker}</span>
              </p>
              <h1 className="font-editorial text-[clamp(2.6rem,5vw,4.4rem)] leading-[1.06] text-[#F5F0E6]">
                {t.digital.title}
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#F5F0E6]/80 leading-relaxed max-w-2xl">
                {t.digital.subtitle}
              </p>
              <p className="mt-6 text-xs text-[#D4BA87]/85 max-w-xl leading-relaxed border-t border-[#B99A62]/25 pt-4">
                {t.digital.honestyBanner}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-[#B99A62]/35 p-2 bg-[#123C32]/60">
                <img
                  src={GENERATED_IMAGES.digitalWorkspace}
                  alt="Digital studio desk representing technology exploration"
                  referrerPolicy="no-referrer"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8 Interactive Digital Domains */}
      <section className="py-24">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#B99A62]/25 border border-[#B99A62]/25">
            {t.digital.domains.map((domain, idx) => (
              <motion.div
                key={domain.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: idx * 0.04, duration: 0.45 }}
                className="group bg-[#123C32] hover:bg-[#164A3E] p-8 flex flex-col justify-between min-h-[250px] transition-colors"
              >
                <div className="flex items-start justify-between text-[#D4BA87]">
                  <span className="transition-transform duration-300 group-hover:-translate-y-1">
                    {DOMAIN_GLYPHS[idx]}
                  </span>
                  <span className="font-tabular text-xs text-[#B99A62]/70">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="mt-8">
                  <h2 className="font-editorial text-2xl text-[#F5F0E6] leading-snug">
                    {domain.title}
                  </h2>
                  <p className="mt-2.5 text-sm text-[#F5F0E6]/75 leading-relaxed">
                    {domain.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[#B99A62]/20 pt-10">
            <button
              type="button"
              onClick={() => onNavigate('skills')}
              className="text-sm text-[#D4BA87] hover:text-[#F5F0E6] border-b border-[#B99A62]/45 pb-1 cursor-pointer"
            >
              {t.digital.exploreSkillsBtn}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2.5 bg-[#B99A62] px-7 py-3.5 text-sm font-semibold text-[#123C32] hover:bg-[#D4BA87] transition-colors cursor-pointer"
            >
              <span>{t.digital.exploreProjectsBtn}</span>
              <ArrowIcon size={16} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
