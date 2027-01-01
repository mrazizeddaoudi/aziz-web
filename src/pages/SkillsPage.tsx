import React from 'react';
import { motion } from 'framer-motion';
import { Language, PageRoute, PortfolioData } from '../types/portfolio';
import { getTranslations } from '../data/translations';
import { MoroccanStarIcon, SectionDivider } from '../components/MoroccanMotifs';
import { InternalLink } from '../components/InternalLink';

interface SkillsPageProps {
  lang: Language;
  data: PortfolioData;
  onNavigate: (route: PageRoute) => void;
}

export const SkillsPage: React.FC<SkillsPageProps> = ({ lang, data, onNavigate }) => {
  const t = getTranslations(lang);
  const isRtl = lang === 'ar';

  const professional = data.skills.filter((s) => s.group === 'professional');
  const digital = data.skills.filter((s) => s.group === 'digital');
  const exploration = data.skills.filter((s) => s.group === 'exploration');

  return (
    <div className="bg-[#F5F0E6] pt-28 pb-24 min-h-screen">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10">
        <div className="flex items-center gap-2 text-xs text-[#777B78] mb-10">
          <InternalLink
            route="home"
            onNavigate={onNavigate}
            className="hover:text-[#123C32] cursor-pointer"
          >
            {t.nav.home}
          </InternalLink>
          <span>/</span>
          <span className="text-[#123C32]">{t.skills.breadcrumb}</span>
        </div>

        <div className="max-w-3xl mb-16">
          <p className="flex items-center gap-2 text-xs tracking-[0.2em] text-[#937A4B] uppercase mb-3">
            <MoroccanStarIcon size={12} />
            <span>{t.skills.kicker}</span>
          </p>
          <h1 className="font-editorial text-[clamp(2.4rem,4.6vw,3.9rem)] leading-[1.08] text-[#123C32]">
            {t.skills.title}
          </h1>
          <p className="mt-4 text-base text-[#525754] leading-relaxed">
            {t.skills.subtitle}
          </p>
        </div>

        {/* Two Main Groups */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Professional Skills */}
          <section className="bg-[#FAF7F1] border border-[#123C32]/12 p-8 sm:p-10">
            <div className="pb-6 border-b border-[#123C32]/12 mb-6">
              <span className="font-tabular text-xs text-[#B99A62]">01</span>
              <h2 className="font-editorial text-3xl text-[#123C32] mt-1">
                {t.skills.profTitle}
              </h2>
              <p className="text-sm text-[#777B78] mt-1">{t.skills.profSub}</p>
            </div>
            <div className="space-y-5">
              {professional.map((sk, idx) => (
                <motion.div
                  key={sk.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.03 }}
                  className="flex items-start gap-4 pb-4 border-b border-[#123C32]/8 last:border-b-0 last:pb-0"
                >
                  <MoroccanStarIcon size={12} className="text-[#123C32] mt-1.5 shrink-0" />
                  <div>
                    <p className="font-medium text-base text-[#123C32]">
                      {isRtl ? sk.labelAr : sk.labelEn}
                    </p>
                    <p className="text-xs text-[#777B78] mt-0.5">
                      {isRtl ? sk.noteAr : sk.noteEn}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Digital Skills & Interests */}
          <section className="bg-[#123C32] text-[#F5F0E6] border border-[#B99A62]/25 p-8 sm:p-10">
            <div className="pb-6 border-b border-[#B99A62]/25 mb-6">
              <span className="font-tabular text-xs text-[#D4BA87]">02</span>
              <h2 className="font-editorial text-3xl text-[#F5F0E6] mt-1">
                {t.skills.digTitle}
              </h2>
              <p className="text-sm text-[#F5F0E6]/70 mt-1">{t.skills.digSub}</p>
            </div>
            <div className="space-y-5">
              {digital.map((sk, idx) => (
                <motion.div
                  key={sk.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.03 }}
                  className="flex items-start gap-4 pb-4 border-b border-[#B99A62]/15 last:border-b-0 last:pb-0"
                >
                  <MoroccanStarIcon size={12} className="text-[#D4BA87] mt-1.5 shrink-0" />
                  <div>
                    <p className="font-medium text-base text-[#F5F0E6]">
                      {isRtl ? sk.labelAr : sk.labelEn}
                    </p>
                    <p className="text-xs text-[#F5F0E6]/65 mt-0.5">
                      {isRtl ? sk.noteAr : sk.noteEn}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </div>

        <SectionDivider className="my-20" />

        {/* Areas of Exploration */}
        <section>
          <div className="mb-10">
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#123C32]">
              {t.skills.exploreTitle}
            </h2>
            <p className="mt-2 text-sm text-[#5E635F]">{t.skills.exploreSub}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#123C32]/12 border border-[#123C32]/12">
            {exploration.map((sk) => (
              <div key={sk.id} className="bg-[#FAF7F1] p-7">
                <p className="font-editorial text-2xl text-[#123C32]">
                  {isRtl ? sk.labelAr : sk.labelEn}
                </p>
                <p className="mt-2 text-sm text-[#5E635F] leading-relaxed">
                  {isRtl ? sk.noteAr : sk.noteEn}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
