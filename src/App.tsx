import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Language, PageRoute, PortfolioData } from './types/portfolio';
import { DEFAULT_PORTFOLIO_DATA } from './data/defaultData';
import { fetchPortfolioData, isSafeImageSrc, recordPageView, testConnection } from './lib/firebase';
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
import { buildRoutePath } from './components/InternalLink';

const VALID_ROUTES: PageRoute[] = [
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

function parseSegment(rawInput: string): { route: PageRoute; projectSlug: string | null } {
  let decoded = rawInput;
  try {
    decoded = decodeURIComponent(rawInput);
  } catch {
    // keep raw string if malformed encoding
  }
  const raw = decoded.replace(/^\/+|\/+$/g, '').trim();
  if (!raw || raw === 'home') return { route: 'home', projectSlug: null };
  if (raw.startsWith('projects/')) {
    const slug = raw.slice('projects/'.length).trim();
    return { route: 'projects', projectSlug: slug || null };
  }
  if (VALID_ROUTES.includes(raw as PageRoute)) {
    return { route: raw as PageRoute, projectSlug: null };
  }
  return { route: 'not-found', projectSlug: null };
}

const buildPath = buildRoutePath;

function parseLocation(): { route: PageRoute; projectSlug: string | null } {
  // Support legacy #/... bookmarks by honoring them on initial read
  const hash = window.location.hash;
  if (hash && hash.startsWith('#/')) {
    return parseSegment(hash.slice(2));
  }
  return parseSegment(window.location.pathname);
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
    en: 'I am a professional excavator operator and digital creator building at the intersection of fieldwork and technology.',
    ar: 'سائق حفارة محترف وصانع مشاريع رقمية؛ أعمل في تقاطع الخبرة الميدانية والتكنولوجيا وأفتح آفاقاً جديدة للإبداع.',
  },
  about: {
    en: 'My story, hands-on background in heavy equipment, passion for technology, and what I can offer you.',
    ar: 'قصتي وخبرتي الميدانية في تشغيل الآليات الثقيلة، وشغفي بالتكنولوجيا، وما يمكنني أن أقدمه لك.',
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
    en: 'Reach out to me directly for work opportunities, collaborations, or new ideas.',
    ar: 'تواصل معي مباشرة لفرص العمل أو التعاون أو لنبني معاً فكرة جديدة.',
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

  const [{ route, projectSlug }, setNavState] = useState(parseLocation);
  const [data, setData] = useState<PortfolioData>(DEFAULT_PORTFOLIO_DATA);

  const loadData = useCallback(async () => {
    const fresh = await fetchPortfolioData();
    setData(fresh);
  }, []);

  useEffect(() => {
    testConnection();
    loadData();
  }, [loadData]);

  // Sync HTML dir/lang + persistence + bilingual SEO metadata & canonical URL
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem('aziz_lang', lang);
    } catch {
      // ignore storage restrictions
    }
    const activeProject =
      route === 'projects' && projectSlug
        ? data.projects.find((p) => p.slug === projectSlug)
        : undefined;
    const pageTitle = activeProject
      ? `${activeProject.name} — ${lang === 'ar' ? 'عزيز الداودي' : 'Aziz Eddaoudi'}`
      : SEO_TITLES[route][lang];
    const pageDesc = activeProject
      ? (lang === 'ar' ? activeProject.summaryAr : activeProject.summaryEn) ||
        SEO_DESCRIPTIONS[route][lang]
      : SEO_DESCRIPTIONS[route][lang];
    document.title = pageTitle;

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', pageDesc);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', pageTitle);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', pageDesc);
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.setAttribute('content', pageTitle);
    const twitterDesc = document.querySelector('meta[name="twitter:description"]');
    if (twitterDesc) twitterDesc.setAttribute('content', pageDesc);

    const canonicalHref = `${window.location.origin}${
      route === 'not-found' ? window.location.pathname : buildPath(route, projectSlug)
    }`;
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalHref);
    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute('content', canonicalHref);

    const safeProjectImage = activeProject?.imageUrl
      ? isSafeImageSrc(activeProject.imageUrl)
      : '';
    const rawImage = safeProjectImage || '/og-image.jpg';
    const absoluteImage = /^https?:\/\//i.test(rawImage)
      ? rawImage
      : rawImage.startsWith('data:')
      ? `${window.location.origin}/og-image.jpg`
      : `${window.location.origin}${rawImage.startsWith('/') ? '' : '/'}${rawImage}`;
    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage) ogImage.setAttribute('content', absoluteImage);
    const ogImageAlt = document.querySelector('meta[property="og:image:alt"]');
    if (ogImageAlt) ogImageAlt.setAttribute('content', pageTitle);
    const twitterImage = document.querySelector('meta[name="twitter:image"]');
    if (twitterImage) twitterImage.setAttribute('content', absoluteImage);
    const twitterImageAlt = document.querySelector('meta[name="twitter:image:alt"]');
    if (twitterImageAlt) twitterImageAlt.setAttribute('content', pageTitle);

    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.setAttribute('name', 'robots');
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute(
      'content',
      route === 'admin' || route === 'not-found' ? 'noindex, nofollow, noarchive' : 'index, follow'
    );
  }, [lang, route, projectSlug, data.projects]);

  // Lightweight cookieless internal pageview tracking (excludes /admin)
  useEffect(() => {
    if (route === 'admin' || route === 'not-found') return;
    const activePath = buildPath(route, projectSlug);
    void recordPageView(activePath, lang);
  }, [route, projectSlug, lang]);

  // Upgrade legacy #/... URLs to clean paths and handle browser Back/Forward
  useEffect(() => {
    if (window.location.hash && window.location.hash.startsWith('#/')) {
      const parsed = parseSegment(window.location.hash.slice(2));
      const cleanPath =
        parsed.route === 'not-found'
          ? `/${window.location.hash.slice(2).replace(/^\/+/, '')}`
          : buildPath(parsed.route, parsed.projectSlug);
      window.history.replaceState(null, '', cleanPath);
      setNavState(parsed);
    }

    const onPopState = () => {
      setNavState(parseLocation());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((nextRoute: PageRoute, nextSlug?: string) => {
    const nextPath = buildPath(nextRoute, nextSlug);
    const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
    if (currentPath !== nextPath || window.location.hash) {
      window.history.pushState(null, '', nextPath);
      setNavState(parseSegment(nextPath));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectProject = useCallback((slug: string | null) => {
    const nextPath = slug ? `/projects/${slug}` : '/projects';
    const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
    if (currentPath !== nextPath || window.location.hash) {
      window.history.pushState(null, '', nextPath);
      setNavState(parseSegment(nextPath));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
