import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { AzizLogo } from './AzizLogo';
import { Language, PageRoute } from '../types/portfolio';
import { getTranslations } from '../data/translations';
import { InternalLink } from './InternalLink';

interface HeaderProps {
  currentRoute: PageRoute;
  lang: Language;
  onNavigate: (route: PageRoute) => void;
  onToggleLang: () => void;
}

const DARK_HERO_ROUTES: PageRoute[] = ['home', 'digital', 'vision'];

export const Header: React.FC<HeaderProps> = ({
  currentRoute,
  lang,
  onNavigate,
  onToggleLang,
}) => {
  const t = getTranslations(lang);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [currentRoute]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const navItems: { route: PageRoute; label: string }[] = [
    { route: 'home', label: t.nav.home },
    { route: 'about', label: t.nav.about },
    { route: 'journey', label: t.nav.journey },
    { route: 'digital', label: t.nav.digital },
    { route: 'projects', label: t.nav.projects },
    { route: 'studio', label: t.nav.studio },
    { route: 'vision', label: t.nav.vision },
    { route: 'contact', label: t.nav.contact },
  ];

  const isDarkSurface = !scrolled && DARK_HERO_ROUTES.includes(currentRoute);

  const handleNav = (route: PageRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <>
      <header
        className={`no-print fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#F5F0E6]/92 backdrop-blur-md border-b border-[#123C32]/12 shadow-xs'
            : isDarkSurface
            ? 'bg-gradient-to-b from-[#0B2620]/65 to-transparent'
            : 'bg-[#F5F0E6]/85 backdrop-blur-xs border-b border-[#123C32]/8'
        }`}
      >
        {/* Scroll reading progress bar */}
        <div
          className="h-[2px] bg-[#B99A62] transition-all duration-100"
          style={{ width: `${scrollProgress}%` }}
        />

        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-6 px-5 sm:px-8">
          {/* Brand zone */}
          <InternalLink
            route="home"
            onNavigate={handleNav}
            className="flex items-center gap-3 shrink-0 cursor-pointer focus-visible:outline-[#B99A62]"
            aria-label="Aziz Eddaoudi Home"
          >
            <AzizLogo size={32} variant={isDarkSurface ? 'light' : 'dark'} />
            <span
              className={`font-editorial text-lg font-semibold tracking-wide whitespace-nowrap shrink-0 ${
                isDarkSurface ? 'text-[#F5F0E6]' : 'text-[#123C32]'
              }`}
            >
              {t.brand}
            </span>
          </InternalLink>

          {/* Desktop navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-6"
          >
            {navItems.map((item) => {
              const active = currentRoute === item.route;
              return (
                <InternalLink
                  key={item.route}
                  route={item.route}
                  onNavigate={handleNav}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isDarkSurface
                      ? active
                        ? 'text-[#D4BA87]'
                        : 'text-[#F5F0E6]/85 hover:text-[#F5F0E6]'
                      : active
                      ? 'text-[#123C32]'
                      : 'text-[#4D524E] hover:text-[#123C32]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#B99A62]"
                    />
                  )}
                </InternalLink>
              );
            })}
          </nav>

          {/* Action zone */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onToggleLang}
              className={`px-3.5 py-1.5 text-xs font-medium tracking-wide border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isDarkSurface
                  ? 'border-[#D4BA87]/55 text-[#F5F0E6] hover:bg-[#B99A62] hover:text-[#123C32] hover:border-[#B99A62]'
                  : 'border-[#123C32]/25 text-[#123C32] hover:bg-[#123C32] hover:text-[#F5F0E6]'
              }`}
              aria-label="Switch language"
            >
              {t.nav.langSwitch}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className={`xl:hidden flex h-10 w-10 items-center justify-center border transition-colors cursor-pointer ${
                isDarkSurface
                  ? 'border-[#F5F0E6]/35 text-[#F5F0E6]'
                  : 'border-[#123C32]/25 text-[#123C32]'
              }`}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[80] flex flex-col bg-[#123C32] text-[#F5F0E6] overflow-y-auto no-print"
          >
            <div className="moroccan-lattice pointer-events-none absolute inset-0 opacity-20" />
            <div className="relative z-10 flex items-center justify-between px-6 py-5 border-b border-[#B99A62]/25">
              <div className="flex items-center gap-3">
                <AzizLogo size={32} variant="light" />
                <span className="font-editorial text-lg tracking-wide">{t.brand}</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="flex h-11 w-11 items-center justify-center border border-[#B99A62]/40 text-[#F5F0E6] cursor-pointer"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            <nav className="relative z-10 flex flex-1 flex-col justify-center gap-3 px-8 py-10">
              {[...navItems, { route: 'skills' as PageRoute, label: t.nav.skills }].map(
                (item, idx) => {
                  const active = currentRoute === item.route;
                  return (
                    <motion.div
                      key={item.route}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 * idx, duration: 0.35 }}
                    >
                      <InternalLink
                        route={item.route}
                        onNavigate={handleNav}
                        aria-current={active ? 'page' : undefined}
                        className={`text-start py-2 font-editorial text-3xl border-b border-[#B99A62]/15 flex items-center justify-between cursor-pointer ${
                          active ? 'text-[#D4BA87]' : 'text-[#F5F0E6] hover:text-[#D4BA87]'
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="font-tabular text-xs text-[#B99A62]/70">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </InternalLink>
                    </motion.div>
                  );
                }
              )}
            </nav>

            <div className="relative z-10 px-8 pb-8 flex items-center justify-between gap-4 border-t border-[#B99A62]/20 pt-5">
              <button
                type="button"
                onClick={() => {
                  onToggleLang();
                  setMobileOpen(false);
                }}
                className="px-4 py-2.5 text-sm border border-[#B99A62]/50 text-[#F5F0E6] cursor-pointer"
              >
                {t.nav.langSwitch}
              </button>
              <InternalLink
                route="contact"
                onNavigate={handleNav}
                className="px-6 py-2.5 text-sm bg-[#B99A62] text-[#123C32] font-semibold cursor-pointer"
              >
                {t.nav.contact}
              </InternalLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
