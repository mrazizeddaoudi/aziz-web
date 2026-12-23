import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Language, PageRoute, PortfolioData } from './types/portfolio';
import { DEFAULT_PORTFOLIO_DATA } from './data/defaultData';
import { fetchPortfolioData, testConnection } from './lib/firebase';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LoadingScreen } from './components/LoadingScreen';
import { GeometricCursor } from './components/GeometricCursor';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { JourneyPage } from './pages/JourneyPage';
import { DigitalWorldPage } from './pages/DigitalWorldPage';
import { ProjectsLabPage } from './pages/ProjectsLabPage';
import { StudioPage } from './pages/StudioPage';
import { SkillsPage } from './pages/SkillsPage';
import { VisionPage } from './pages/VisionPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';
import { NotFoundPage } from './pages/NotFoundPage';

function parseHash(): { route: PageRoute; projectSlug: string | null } {
  const raw = window.location.hash.replace(/^#\/?/, '').replace(/\/+$/, '').trim();
  if (!raw || raw === 'home') return { route: 'home', projectSlug: null };
  if (raw.startsWith('projects/')) {
    const slug = raw.slice('projects/'.length).trim();
    return { route: 'projects', projectSlug: slug || null };
  }
  const validRoutes: PageRoute[] = [
    'about',
    'journey',
    'digital',
    'projects',
    'studio',
    'skills',
    'vision',
    'contact',
    'admin',
  ];
  if (validRoutes.includes(raw as PageRoute)) {
    return { route: raw as PageRoute, projectSlug: null };
  }
  return { route: 'not-found', projectSlug: null };
}

const SEO_TITLES: Record<PageRoute, { en: string; ar: string }> = {
  home: {
    en: 'Aziz Eddaoudi — Building on Earth. Creating Beyond Limits.',
    ar: 'عزيز الداودي — أبني على الأرض، وأبدع بلا حدود.',
  },
  about: {
    en: 'About Me — Aziz Eddaoudi',
    ar: 'من أنا — عزيز الداودي',
  },
  journey: {
    en: 'Professional Journey — Aziz Eddaoudi',
    ar: 'المسيرة المهنية — عزيز الداودي',
  },
  digital: {
    en: 'Digital World — Aziz Eddaoudi',
    ar: 'العالم الرقمي — عزيز الداودي',
  },
  projects: {
    en: 'Projects Lab — Aziz Eddaoudi',
    ar: 'مختبر المشاريع — عزيز الداودي',
  },
  studio: {
    en: 'Creative Studio — Aziz Eddaoudi',
    ar: 'الاستوديو الإبداعي — عزيز الداودي',
  },
  skills: {
    en: 'Skills & Interests — Aziz Eddaoudi',
    ar: 'المهارات والاهتمامات — عزيز الداودي',
  },
  vision: {
    en: 'My Vision — Aziz Eddaoudi',
    ar: 'رؤيتي المستقبلية — عزيز الداودي',
  },
  contact: {
    en: 'Contact — Aziz Eddaoudi',
    ar: 'تواصل معي — عزيز الداودي',
  },
  admin: {
    en: 'Admin Portal — Aziz Eddaoudi',
    ar: 'لوحة الإدارة — عزيز الداودي',
  },
  'not-found': {
    en: 'Path Not Found — Aziz Eddaoudi',
    ar: 'الصفحة غير موجودة — عزيز الداودي',
  },
};

const SEO_DESCRIPTIONS: Record<PageRoute, { en: string; ar: string }> = {
  home: {
    en: 'Personal portfolio of Aziz Eddaoudi: professional excavator operator, digital creator, and independent thinker exploring fieldwork and technology.',
    ar: 'الموقع الشخصي لعزيز الداودي: سائق حفارة محترف وصانع مشاريع رقمية يستكشف تقاطع الخبرة الميدانية والتكنولوجيا.',
  },
  about: {
    en: 'Learn more about Aziz Eddaoudi, his background in heavy equipment operations, digital curiosity, and personal philosophy.',
    ar: 'تعرّف على قصة عزيز الداودي وخبرته الميدانية في تشغيل الآليات الثقيلة وشغفه بالتكنولوجيا وفلسفته الشخصية.',
  },
  journey: {
    en: 'Documented excavator operator career timeline, field experience gallery, and exportable bilingual CV.',
    ar: 'الخط الزمني للخبرات المهنية في تشغيل الحفارات ومعرض صور الميدان وتصدير السيرة الذاتية ثنائية اللغة.',
  },
  digital: {
    en: 'Ongoing exploration into artificial intelligence, website building, e-commerce, digital products, and online business concepts.',
    ar: 'رحلة مستمرة في استكشاف الذكاء الاصطناعي وتطوير المواقع والتجارة الإلكترونية والمنتجات الرقمية.',
  },
  projects: {
    en: 'Interactive lab featuring web projects, e-commerce ideas, AI experiments, and future marketplace concepts.',
    ar: 'مختبر تفاعلي يضم مشاريع الويب والتجارة الإلكترونية وتجارب الذكاء الاصطناعي والأفكار المستقبلية.',
  },
  studio: {
    en: 'Visual and literary gallery showcasing field photography, Moroccan geometric studies, apparel, and poetry.',
    ar: 'معرض بصري وأدبي يضم صور الميدان ودراسات الهندسة المغربية والملابس والخواطر الشعرية.',
  },
  skills: {
    en: 'Practical heavy equipment skills separated clearly from digital interests and emerging exploration fields.',
    ar: 'المهارات الميدانية العملية مفصولة بوضوح عن الاهتمامات الرقمية ومجالات الاستكشاف المستقبلية.',
  },
  vision: {
    en: 'Always building, always becoming: future growth across field discipline, digital innovation, and meaningful entrepreneurship.',
    ar: 'رؤية مستقبلية تقوم على النمو المهني والابتكار الرقمي وريادة الأعمال ذات القيمة الحقيقية.',
  },
  contact: {
    en: 'Reach out to Aziz Eddaoudi for work opportunities, collaborations, or exchanging ideas.',
    ar: 'تواصل مع عزيز الداودي لفرص العمل أو التعاون أو تبادل الأفكار والمشاريع.',
  },
  admin: {
    en: 'Private management portal for Aziz Eddaoudi portfolio content.',
    ar: 'لوحة الإدارة الخاصة بمحتوى الموقع الشخصي لعزيز الداودي.',
  },
  'not-found': {
    en: 'The requested page could not be found.',
    ar: 'تعذّر العثور على الصفحة المطلوبة.',
  },
};

export function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem('aziz_lang');
      return saved === 'ar' ? 'ar' : 'en';
    } catch {
      return 'en';
    }
  });

  const [showLoader, setShowLoader] = useState<boolean>(() => {
    try {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return false;
      return window.sessionStorage.getItem('aziz_intro_seen') !== '1';
    } catch {
      return false;
    }
  });

  const [{ route, projectSlug }, setNavState] = useState(parseHash);
  const [data, setData] = useState<PortfolioData>(DEFAULT_PORTFOLIO_DATA);

  const loadData = useCallback(async () => {
    const fresh = await fetchPortfolioData();
    setData(fresh);
  }, []);

  useEffect(() => {
    testConnection();
    loadData();
  }, [loadData]);

  // Sync HTML dir/lang + persistence + bilingual SEO metadata
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem('aziz_lang', lang);
    } catch {
      // ignore storage restrictions
    }
    const pageTitle = SEO_TITLES[route][lang];
    const pageDesc = SEO_DESCRIPTIONS[route][lang];
    document.title = pageTitle;

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', pageDesc);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', pageTitle);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', pageDesc);
  }, [lang, route]);

  // Single source of truth for hash navigation and smooth scroll reset
  useEffect(() => {
    const onHashChange = () => {
      setNavState(parseHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((nextRoute: PageRoute, nextSlug?: string) => {
    const hash =
      nextRoute === 'home'
        ? '#/'
        : nextRoute === 'projects' && nextSlug
        ? `#/projects/${nextSlug}`
        : `#/${nextRoute}`;
    if (window.location.hash !== hash) {
      window.location.hash = hash;
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleSelectProject = useCallback((slug: string | null) => {
    const hash = slug ? `#/projects/${slug}` : '#/projects';
    if (window.location.hash !== hash) {
      window.location.hash = hash;
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleToggleLang = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  }, []);

  const handleLoaderComplete = useCallback(() => {
    setShowLoader(false);
    try {
      window.sessionStorage.setItem('aziz_intro_seen', '1');
    } catch {
      // ignore
    }
  }, []);

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen flex flex-col bg-[#F5F0E6] text-[#191D1B]">
          {showLoader && <LoadingScreen lang={lang} onComplete={handleLoaderComplete} />}

          <GeometricCursor />

          <Header
            currentRoute={route}
            lang={lang}
            onNavigate={navigate}
            onToggleLang={handleToggleLang}
          />

          <main className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${route}-${projectSlug || 'index'}-${lang}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
              >
                {route === 'home' && (
                  <HomePage lang={lang} data={data} onNavigate={navigate} />
                )}
                {route === 'about' && (
                  <AboutPage lang={lang} data={data} onNavigate={navigate} />
                )}
                {route === 'journey' && (
                  <JourneyPage lang={lang} data={data} onNavigate={navigate} />
                )}
                {route === 'digital' && (
                  <DigitalWorldPage lang={lang} onNavigate={navigate} />
                )}
                {route === 'projects' && (
                  <ProjectsLabPage
                    lang={lang}
                    data={data}
                    selectedSlug={projectSlug}
                    onSelectProject={handleSelectProject}
                    onNavigate={navigate}
                  />
                )}
                {route === 'studio' && (
                  <StudioPage lang={lang} data={data} onNavigate={navigate} />
                )}
                {route === 'skills' && (
                  <SkillsPage lang={lang} data={data} onNavigate={navigate} />
                )}
                {route === 'vision' && (
                  <VisionPage lang={lang} onNavigate={navigate} />
                )}
                {route === 'contact' && (
                  <ContactPage lang={lang} data={data} onNavigate={navigate} />
                )}
                {route === 'admin' && (
                  <AdminPage lang={lang} data={data} onRefreshData={loadData} />
                )}
                {route === 'not-found' && (
                  <NotFoundPage lang={lang} onNavigate={navigate} />
                )}
              </motion.div>
            </AnimatePresence>
          </main>

          <Footer lang={lang} socialLinks={data.socialLinks} onNavigate={navigate} />
        </div>
      </MotionConfig>
    </ErrorBoundary>
  );
}

export default App;
