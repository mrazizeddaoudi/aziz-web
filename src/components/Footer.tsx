import React from 'react';
import { ArrowUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { AzizLogo } from './AzizLogo';
import { Language, PageRoute, SocialLink } from '../types/portfolio';
import { getTranslations } from '../data/translations';
import { SectionDivider } from './MoroccanMotifs';
import { safeHref } from '../lib/firebase';
import { InternalLink } from './InternalLink';

interface FooterProps {
  lang: Language;
  socialLinks: SocialLink[];
  onNavigate: (route: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, socialLinks, onNavigate }) => {
  const t = getTranslations(lang);
  const confirmedSocials = socialLinks
    .filter((s) => s.visible && Boolean(safeHref(s.url, true)))
    .map((s) => ({ ...s, href: safeHref(s.url, true) }));

  const navLinks: { route: PageRoute; label: string }[] = [
    { route: 'home', label: t.nav.home },
    { route: 'about', label: t.nav.about },
    { route: 'journey', label: t.nav.journey },
    { route: 'digital', label: t.nav.digital },
    { route: 'projects', label: t.nav.projects },
    { route: 'studio', label: t.nav.studio },
    { route: 'skills', label: t.nav.skills },
    { route: 'vision', label: t.nav.vision },
    { route: 'contact', label: t.nav.contact },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="no-print relative bg-[#123C32] text-[#F5F0E6] overflow-hidden">
      <div className="moroccan-lattice pointer-events-none absolute inset-0 opacity-20" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 sm:px-10 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14">
          {/* Identity column */}
          <div className="md:col-span-5 flex flex-col gap-5">
            <div className="flex items-center gap-4">
              <AzizLogo size={48} variant="light" />
              <div>
                <p className="font-editorial text-2xl tracking-[0.14em] text-[#F5F0E6]">
                  AZIZ EDDAOUDI
                </p>
                <p className="text-sm text-[#D4BA87] mt-0.5">{t.footer.tagline}</p>
              </div>
            </div>

            {/* Animated SVG handwritten-style signature */}
            <div className="pt-4">
              <svg
                viewBox="0 0 260 52"
                className="w-56 h-12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Aziz Eddaoudi signature"
              >
                <motion.path
                  d="M12 38 C22 10, 32 10, 38 38 M20 29 H36 M48 25 H66 L48 39 H68 M80 18 V38 M92 25 H108 L92 38 H108 M124 38 C130 14, 140 16, 144 37 C150 28, 162 22, 174 34 C184 26, 200 28, 212 32 C226 36, 240 28, 250 24"
                  stroke="#B99A62"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0.4 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
                />
              </svg>
              <p className="text-xs text-[#F5F0E6]/70 mt-1 italic">{t.footer.signature}</p>
            </div>
          </div>

          {/* Navigation column */}
          <div className="md:col-span-4">
            <h3 className="text-xs tracking-[0.16em] text-[#D4BA87] mb-5 uppercase">
              {t.footer.pages}
            </h3>
            <div className="grid grid-cols-2 gap-y-3 gap-x-6 text-sm">
              {navLinks.map((link) => (
                <InternalLink
                  key={link.route}
                  route={link.route}
                  onNavigate={onNavigate}
                  className="text-start text-[#F5F0E6]/80 hover:text-[#D4BA87] transition-colors cursor-pointer"
                >
                  {link.label}
                </InternalLink>
              ))}
            </div>
          </div>

          {/* Back to Top arch & confirmed links */}
          <div className="md:col-span-3 flex flex-col justify-between items-start md:items-end gap-8">
            <button
              type="button"
              onClick={scrollToTop}
              className="group flex flex-col items-center justify-center w-14 h-20 moroccan-arch-top border border-[#B99A62]/55 hover:border-[#D4BA87] hover:bg-[#B99A62]/15 transition-colors cursor-pointer"
              aria-label={t.footer.backToTop}
              title={t.footer.backToTop}
            >
              <ArrowUp
                size={18}
                className="text-[#D4BA87] transition-transform duration-200 group-hover:-translate-y-1"
              />
            </button>

            <div className="flex flex-col items-start md:items-end gap-2 text-sm">
              {confirmedSocials.map((s) => {
                const isMailto = s.href.startsWith('mailto:');
                return (
                  <a
                    key={s.id}
                    href={s.href}
                    target={isMailto ? undefined : '_blank'}
                    rel={isMailto ? undefined : 'noopener noreferrer'}
                    className="text-[#F5F0E6]/80 hover:text-[#D4BA87] transition-colors"
                  >
                    {lang === 'ar' ? s.labelAr : s.labelEn}
                  </a>
                );
              })}
              <InternalLink
                route="admin"
                onNavigate={onNavigate}
                rel="nofollow"
                className="text-xs text-[#F5F0E6]/55 hover:text-[#D4BA87] transition-colors mt-2 cursor-pointer"
              >
                {t.footer.adminLink}
              </InternalLink>
            </div>
          </div>
        </div>

        <SectionDivider light className="mb-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F5F0E6]/65">
          <span>{t.footer.rights}</span>
          <span>Morocco · Modern Moroccan Digital Heritage</span>
        </div>
      </div>
    </footer>
  );
};
