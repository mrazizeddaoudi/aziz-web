import React, { useEffect, useRef, useState } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { LogOut, Plus, Save, Trash2, Database, Mail, ShieldCheck } from 'lucide-react';
import {
  ContactMessage,
  ExperienceItem,
  Language,
  PortfolioData,
  ProjectCategory,
  ProjectItem,
  ProjectStatus,
  SkillGroup,
  SkillItem,
  SocialLink,
  StudioCategory,
  StudioItem,
} from '../types/portfolio';
import { getTranslations } from '../data/translations';
import {
  ADMIN_EMAIL,
  auth,
  deleteContactMessage,
  deleteExperience,
  deleteProject,
  deleteSkill,
  deleteSocialLink,
  deleteStudioItem,
  fetchAllSocialLinksForAdmin,
  fetchContactMessages,
  saveExperience,
  saveProject,
  saveSiteProfile,
  saveSkill,
  saveSocialLink,
  saveStudioItem,
  seedBaselineToFirestore,
  signInAdmin,
  signOutAdmin,
  updateMessageStatus,
} from '../lib/firebase';
import { AzizLogo } from '../components/AzizLogo';

interface AdminPageProps {
  lang: Language;
  data: PortfolioData;
  onRefreshData: () => Promise<void>;
}

type AdminTab =
  | 'profile'
  | 'experiences'
  | 'projects'
  | 'studio'
  | 'skills'
  | 'socials'
  | 'messages';

export const AdminPage: React.FC<AdminPageProps> = ({ lang, data, onRefreshData }) => {
  const t = getTranslations(lang);
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [authReady, setAuthReady] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('profile');
  const [notice, setNotice] = useState('');
  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [busy, setBusy] = useState(false);
  const signInInFlightRef = useRef(false);
  const noticeTimerRef = useRef<number | null>(null);

  // Local drafts synced cleanly on data load
  const [profileDraft, setProfileDraft] = useState(data.profile);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [adminSocials, setAdminSocials] = useState<SocialLink[]>(data.socialLinks);

  // Quick-add states
  const [newExp, setNewExp] = useState<ExperienceItem>({
    id: '',
    company: '',
    roleEn: 'Excavator Operator',
    roleAr: 'سائق حفارة',
    durationEn: '',
    durationAr: '',
    periodLabelEn: '',
    periodLabelAr: '',
    summaryEn: '',
    summaryAr: '',
    sectorEn: '',
    sectorAr: '',
    order: data.experiences.length + 1,
  });

  const [newProject, setNewProject] = useState<ProjectItem>({
    id: '',
    slug: '',
    name: '',
    category: 'web',
    status: 'Idea',
    domainLabelEn: '',
    domainLabelAr: '',
    summaryEn: '',
    summaryAr: '',
    detailsEn: '',
    detailsAr: '',
    url: '',
    imageUrl: '',
    mockupKey: 'heavymarket',
    techStack: [],
    featured: false,
    order: data.projects.length + 1,
  });

  const [newStudio, setNewStudio] = useState<StudioItem>({
    id: '',
    titleEn: '',
    titleAr: '',
    category: 'field-media',
    mediaType: 'image',
    mediaUrl: '',
    captionEn: '',
    captionAr: '',
    studyKey: '',
    featured: false,
    order: data.studioItems.length + 1,
  });

  const [newSkill, setNewSkill] = useState<SkillItem>({
    id: '',
    group: 'digital',
    labelEn: '',
    labelAr: '',
    noteEn: '',
    noteAr: '',
    order: data.skills.length + 1,
  });

  useEffect(() => {
    setProfileDraft(data.profile);
  }, [data.profile]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      if (!currentUser) {
        setMessages([]);
        setAdminSocials([]);
        setActiveTab('profile');
      }
    });
    return unsub;
  }, []);

  const isAuthorized = Boolean(
    user && user.emailVerified && user.email === ADMIN_EMAIL
  );

  useEffect(() => {
    if (!authReady || !isAuthorized) return;
    if (activeTab === 'messages') {
      fetchContactMessages()
        .then(setMessages)
        .catch(() => setMessages([]));
    }
    if (activeTab === 'socials') {
      fetchAllSocialLinksForAdmin()
        .then(setAdminSocials)
        .catch(() => setAdminSocials(data.socialLinks));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authReady, isAuthorized, activeTab]);

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current !== null) {
        window.clearTimeout(noticeTimerRef.current);
      }
    };
  }, []);

  const showNotice = (msg: string) => {
    if (noticeTimerRef.current !== null) {
      window.clearTimeout(noticeTimerRef.current);
    }
    setNotice(msg);
    noticeTimerRef.current = window.setTimeout(() => {
      setNotice('');
      noticeTimerRef.current = null;
    }, 3500);
  };

  const handleSignIn = async () => {
    if (signInInFlightRef.current) return;
    signInInFlightRef.current = true;
    setSigningIn(true);
    setAuthError('');
    try {
      await signInAdmin();
    } catch (error) {
      const code =
        typeof error === 'object' && error !== null && 'code' in error
          ? String((error as { code?: unknown }).code)
          : '';
      if (code === 'auth/popup-blocked') {
        setAuthError(
          lang === 'ar'
            ? 'حظر المتصفح نافذة تسجيل الدخول المنبثقة. يرجى السماح بالنوافذ المنبثقة لهذا الموقع أو فتحه في تبويب مستقل ثم المحاولة مجدداً.'
            : 'Your browser blocked the sign-in popup. Please allow pop-ups for this site or open it in a standalone tab, then try again.'
        );
      } else if (
        code === 'auth/cancelled-popup-request' ||
        code === 'auth/popup-closed-by-user'
      ) {
        setAuthError(
          lang === 'ar'
            ? 'تم إلغاء نافذة تسجيل الدخول قبل إتمامها. يمكنك المحاولة مرة أخرى.'
            : 'The sign-in popup was closed before completing. You can try again.'
        );
      } else if (code === 'auth/unauthorized-domain') {
        setAuthError(
          lang === 'ar'
            ? 'هذا النطاق غير مصرّح له في إعدادات مصادقة Firebase حالياً.'
            : 'This domain is not authorized in Firebase Authentication settings yet.'
        );
      } else if (code === 'auth/network-request-failed') {
        setAuthError(
          lang === 'ar'
            ? 'تعذّر الاتصال بخدمة تسجيل الدخول. تحقق من اتصالك بالإنترنت وأعد المحاولة.'
            : 'Could not reach the sign-in service. Check your connection and try again.'
        );
      } else {
        setAuthError(
          lang === 'ar'
            ? 'تعذّر إتمام تسجيل الدخول. يرجى المحاولة مرة أخرى.'
            : 'Could not complete sign-in. Please try again.'
        );
      }
    } finally {
      signInInFlightRef.current = false;
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    if (signingOut) return;
    setSigningOut(true);
    setAuthError('');
    try {
      await signOutAdmin();
      setMessages([]);
      setAdminSocials([]);
      setNotice('');
      setActiveTab('profile');
    } catch {
      showNotice(
        lang === 'ar'
          ? 'تعذّر تسجيل الخروج. يرجى المحاولة مرة أخرى.'
          : 'Failed to sign out. Please try again.'
      );
    } finally {
      setSigningOut(false);
    }
  };

  const handleSeed = async () => {
    setBusy(true);
    try {
      await seedBaselineToFirestore();
      await onRefreshData();
      showNotice(t.admin.seeded);
    } catch {
      showNotice('Failed to sync baseline data.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await saveSiteProfile(profileDraft);
      await onRefreshData();
      showNotice(t.admin.saved);
    } catch {
      showNotice('Error saving profile.');
    } finally {
      setBusy(false);
    }
  };

  const nextOrder = (items: { order?: number }[]) =>
    Math.min(1000, items.reduce((max, item) => Math.max(max, Number(item.order) || 0), 0) + 1);

  const handleAddExperience = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExp.company.trim() || !newExp.durationEn.trim()) return;
    setBusy(true);
    try {
      await saveExperience({
        ...newExp,
        id: `exp-${Date.now()}`,
        durationAr: newExp.durationAr || newExp.durationEn,
        order: nextOrder(data.experiences),
      });
      setNewExp({
        ...newExp,
        company: '',
        durationEn: '',
        durationAr: '',
        periodLabelEn: '',
        periodLabelAr: '',
        summaryEn: '',
        summaryAr: '',
        sectorEn: '',
        sectorAr: '',
        order: nextOrder(data.experiences) + 1,
      });
      await onRefreshData();
      showNotice(t.admin.saved);
    } catch {
      showNotice(lang === 'ar' ? 'تعذر حفظ الخبرة.' : 'Failed to save experience.');
    } finally {
      setBusy(false);
    }
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject.name.trim()) return;
    setBusy(true);
    try {
      const cleanedSlug = (newProject.slug || newProject.name)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      const slug = cleanedSlug || `project-${Date.now().toString(36)}`;
      await saveProject({
        ...newProject,
        id: `proj-${slug}-${Date.now().toString(36)}`,
        slug,
        summaryAr: newProject.summaryAr || newProject.summaryEn,
        order: nextOrder(data.projects),
      });
      setNewProject({
        ...newProject,
        name: '',
        slug: '',
        domainLabelEn: '',
        domainLabelAr: '',
        summaryEn: '',
        summaryAr: '',
        detailsEn: '',
        detailsAr: '',
        url: '',
        imageUrl: '',
        order: nextOrder(data.projects) + 1,
      });
      await onRefreshData();
      showNotice(t.admin.saved);
    } catch {
      showNotice(lang === 'ar' ? 'تعذر حفظ المشروع.' : 'Failed to save project.');
    } finally {
      setBusy(false);
    }
  };

  const handleQuickProjectUpdate = async (
    proj: ProjectItem,
    patch: Partial<ProjectItem>
  ) => {
    setBusy(true);
    try {
      await saveProject({ ...proj, ...patch });
      await onRefreshData();
      showNotice(t.admin.saved);
    } catch {
      showNotice(lang === 'ar' ? 'تعذر تحديث المشروع.' : 'Failed to update project.');
    } finally {
      setBusy(false);
    }
  };

  const handleAddStudio = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudio.titleEn.trim()) return;
    setBusy(true);
    try {
      await saveStudioItem({
        ...newStudio,
        id: `studio-${Date.now()}`,
        titleAr: newStudio.titleAr || newStudio.titleEn,
        order: nextOrder(data.studioItems),
      });
      setNewStudio({
        ...newStudio,
        titleEn: '',
        titleAr: '',
        mediaUrl: '',
        captionEn: '',
        captionAr: '',
        order: nextOrder(data.studioItems) + 1,
      });
      await onRefreshData();
      showNotice(t.admin.saved);
    } catch {
      showNotice(lang === 'ar' ? 'تعذر حفظ العنصر.' : 'Failed to save studio item.');
    } finally {
      setBusy(false);
    }
  };

  const handleAddSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkill.labelEn.trim()) return;
    setBusy(true);
    try {
      await saveSkill({
        ...newSkill,
        id: `sk-${Date.now()}`,
        labelAr: newSkill.labelAr || newSkill.labelEn,
        order: nextOrder(data.skills),
      });
      setNewSkill({
        ...newSkill,
        labelEn: '',
        labelAr: '',
        noteEn: '',
        noteAr: '',
        order: nextOrder(data.skills) + 1,
      });
      await onRefreshData();
      showNotice(t.admin.saved);
    } catch {
      showNotice(lang === 'ar' ? 'تعذر حفظ المهارة.' : 'Failed to save skill.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveSocial = async (item: SocialLink) => {
    setBusy(true);
    try {
      await saveSocialLink(item);
      await onRefreshData();
      const freshAdminSocials = await fetchAllSocialLinksForAdmin();
      setAdminSocials(freshAdminSocials);
      showNotice(t.admin.saved);
    } catch {
      showNotice(lang === 'ar' ? 'تعذر حفظ الرابط.' : 'Failed to save link.');
    } finally {
      setBusy(false);
    }
  };

  if (!authReady) {
    return (
      <div className="min-h-[80vh] bg-[#F5F0E6] flex items-center justify-center pt-24">
        <p className="text-sm text-[#777B78]">Loading authentication...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[85vh] bg-[#F5F0E6] flex items-center justify-center px-6 pt-24 pb-20">
        <div className="w-full max-w-md bg-[#FAF7F1] border border-[#123C32]/15 p-10 text-center">
          <AzizLogo size={56} variant="dark" className="mx-auto mb-5" />
          <h1 className="font-editorial text-3xl text-[#123C32]">{t.admin.title}</h1>
          <p className="mt-3 text-sm text-[#5E635F] leading-relaxed">
            {t.admin.subtitle}
          </p>
          <button
            type="button"
            disabled={signingIn}
            onClick={handleSignIn}
            className="mt-8 w-full inline-flex items-center justify-center gap-2.5 bg-[#123C32] px-6 py-3.5 text-sm font-medium text-[#F5F0E6] hover:bg-[#1B5245] disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ShieldCheck size={16} />
            <span>
              {signingIn
                ? lang === 'ar'
                  ? 'جارٍ فتح نافذة الدخول...'
                  : 'Opening sign-in...'
                : t.admin.signInBtn}
            </span>
          </button>
          {authError && (
            <p
              role="alert"
              className="mt-4 border border-red-200 bg-red-50 px-4 py-3 text-xs leading-relaxed text-red-800"
            >
              {authError}
            </p>
          )}
        </div>
      </div>
    );
  }

  if (!isAuthorized) {
    return (
      <div className="min-h-[85vh] bg-[#F5F0E6] flex items-center justify-center px-6 pt-24 pb-20">
        <div className="w-full max-w-md bg-[#FAF7F1] border border-red-200 p-10 text-center">
          <h1 className="font-editorial text-3xl text-[#123C32]">
            {t.admin.unauthorizedTitle}
          </h1>
          <p className="mt-3 text-sm text-[#5E635F] leading-relaxed">
            {t.admin.unauthorizedText}
          </p>
          <p className="mt-2 text-xs text-[#777B78]">{user.email}</p>
          <button
            type="button"
            disabled={signingOut}
            onClick={handleSignOut}
            className="mt-6 px-6 py-2.5 text-sm border border-[#123C32]/25 text-[#123C32] hover:bg-[#123C32] hover:text-[#F5F0E6] disabled:opacity-60 transition-colors cursor-pointer"
          >
            {signingOut
              ? lang === 'ar'
                ? 'جارٍ الخروج...'
                : 'Signing out...'
              : t.admin.signOutBtn}
          </button>
        </div>
      </div>
    );
  }

  const tabs: { key: AdminTab; label: string }[] = [
    { key: 'profile', label: t.admin.tabs.profile },
    { key: 'experiences', label: t.admin.tabs.experiences },
    { key: 'projects', label: t.admin.tabs.projects },
    { key: 'studio', label: t.admin.tabs.studio },
    { key: 'skills', label: t.admin.tabs.skills },
    { key: 'socials', label: t.admin.tabs.socials },
    { key: 'messages', label: t.admin.tabs.messages },
  ];

  return (
    <div className="bg-[#F5F0E6] min-h-screen pt-28 pb-24">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
        {/* Admin Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[#123C32]/15">
          <div>
            <h1 className="font-editorial text-3xl sm:text-4xl text-[#123C32]">
              {t.admin.title}
            </h1>
            <p className="text-xs text-[#777B78] mt-1">{user.email}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              disabled={busy}
              onClick={handleSeed}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs border border-[#B99A62] text-[#123C32] bg-[#FAF7F1] hover:bg-[#B99A62] hover:text-[#123C32] transition-colors cursor-pointer"
            >
              <Database size={14} />
              <span>{busy ? t.admin.seeding : t.admin.seedBtn}</span>
            </button>
            <button
              type="button"
              disabled={signingOut}
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs bg-[#123C32] text-[#F5F0E6] hover:bg-[#1B5245] disabled:opacity-60 transition-colors cursor-pointer"
            >
              <LogOut size={14} />
              <span>
                {signingOut
                  ? lang === 'ar'
                    ? 'جارٍ الخروج...'
                    : 'Signing out...'
                  : t.admin.signOutBtn}
              </span>
            </button>
          </div>
        </div>

        {notice && (
          <div className="mt-6 bg-[#123C32] text-[#F5F0E6] px-5 py-3 text-sm">
            {notice}
          </div>
        )}

        {/* Tab Strip */}
        <div className="mt-8 flex flex-wrap gap-2 border-b border-[#123C32]/12 pb-4">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === tab.key
                  ? 'bg-[#123C32] text-[#F5F0E6] border-[#123C32]'
                  : 'bg-[#FAF7F1] text-[#4A504C] border-[#123C32]/15 hover:border-[#B99A62]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="mt-8">
          {/* PROFILE */}
          {activeTab === 'profile' && (
            <form
              onSubmit={handleSaveProfile}
              className="bg-[#FAF7F1] border border-[#123C32]/12 p-8 space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <label className="block text-xs">
                  <span className="text-[#123C32] font-medium block mb-1.5">Full Name (EN)</span>
                  <input
                    value={profileDraft.fullNameEn}
                    onChange={(e) =>
                      setProfileDraft({ ...profileDraft, fullNameEn: e.target.value })
                    }
                    className="w-full bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm"
                  />
                </label>
                <label className="block text-xs">
                  <span className="text-[#123C32] font-medium block mb-1.5">Full Name (AR)</span>
                  <input
                    dir="rtl"
                    value={profileDraft.fullNameAr}
                    onChange={(e) =>
                      setProfileDraft({ ...profileDraft, fullNameAr: e.target.value })
                    }
                    className="w-full bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm"
                  />
                </label>
                <label className="block text-xs">
                  <span className="text-[#123C32] font-medium block mb-1.5">Hero Headline (EN)</span>
                  <input
                    value={profileDraft.heroTitleEn}
                    onChange={(e) =>
                      setProfileDraft({ ...profileDraft, heroTitleEn: e.target.value })
                    }
                    className="w-full bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm"
                  />
                </label>
                <label className="block text-xs">
                  <span className="text-[#123C32] font-medium block mb-1.5">Hero Headline (AR)</span>
                  <input
                    dir="rtl"
                    value={profileDraft.heroTitleAr}
                    onChange={(e) =>
                      setProfileDraft({ ...profileDraft, heroTitleAr: e.target.value })
                    }
                    className="w-full bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <label className="block text-xs">
                  <span className="text-[#123C32] font-medium block mb-1.5">About Bio (EN)</span>
                  <textarea
                    rows={6}
                    value={profileDraft.aboutBioEn}
                    onChange={(e) =>
                      setProfileDraft({ ...profileDraft, aboutBioEn: e.target.value })
                    }
                    className="w-full bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm"
                  />
                </label>
                <label className="block text-xs">
                  <span className="text-[#123C32] font-medium block mb-1.5">About Bio (AR)</span>
                  <textarea
                    dir="rtl"
                    rows={6}
                    value={profileDraft.aboutBioAr}
                    onChange={(e) =>
                      setProfileDraft({ ...profileDraft, aboutBioAr: e.target.value })
                    }
                    className="w-full bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <label className="block text-xs">
                  <span className="text-[#123C32] font-medium block mb-1.5">Uploaded CV PDF URL (EN)</span>
                  <input
                    placeholder="https://..."
                    value={profileDraft.cvUrlEn}
                    onChange={(e) =>
                      setProfileDraft({ ...profileDraft, cvUrlEn: e.target.value })
                    }
                    className="w-full bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm"
                  />
                </label>
                <label className="block text-xs">
                  <span className="text-[#123C32] font-medium block mb-1.5">Uploaded CV PDF URL (AR)</span>
                  <input
                    placeholder="https://..."
                    value={profileDraft.cvUrlAr}
                    onChange={(e) =>
                      setProfileDraft({ ...profileDraft, cvUrlAr: e.target.value })
                    }
                    className="w-full bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm"
                  />
                </label>
              </div>

              <button
                type="submit"
                disabled={busy}
                className="inline-flex items-center gap-2 bg-[#123C32] px-6 py-3 text-sm text-[#F5F0E6] cursor-pointer"
              >
                <Save size={15} />
                <span>{t.admin.saveBtn}</span>
              </button>
            </form>
          )}

          {/* EXPERIENCES */}
          {activeTab === 'experiences' && (
            <div className="space-y-8">
              <form
                onSubmit={handleAddExperience}
                className="bg-[#FAF7F1] border border-[#123C32]/12 p-6 grid grid-cols-1 md:grid-cols-3 gap-4"
              >
                <input
                  required
                  placeholder="Company name"
                  value={newExp.company}
                  onChange={(e) => setNewExp({ ...newExp, company: e.target.value })}
                  className="bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm"
                />
                <input
                  required
                  placeholder="Duration (EN) e.g. 6 months"
                  value={newExp.durationEn}
                  onChange={(e) => setNewExp({ ...newExp, durationEn: e.target.value })}
                  className="bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm"
                />
                <input
                  placeholder="Duration (AR)"
                  dir="rtl"
                  value={newExp.durationAr}
                  onChange={(e) => setNewExp({ ...newExp, durationAr: e.target.value })}
                  className="bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm"
                />
                <input
                  placeholder="Exact date label (optional)"
                  value={newExp.periodLabelEn}
                  onChange={(e) => setNewExp({ ...newExp, periodLabelEn: e.target.value })}
                  className="bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm"
                />
                <input
                  placeholder="Summary (EN)"
                  value={newExp.summaryEn}
                  onChange={(e) => setNewExp({ ...newExp, summaryEn: e.target.value })}
                  className="bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm"
                />
                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex items-center justify-center gap-2 bg-[#123C32] text-[#F5F0E6] px-4 py-2 text-sm cursor-pointer"
                >
                  <Plus size={15} />
                  <span>{t.admin.addBtn}</span>
                </button>
              </form>

              <div className="space-y-3">
                {data.experiences.map((exp) => (
                  <div
                    key={exp.id}
                    className="bg-[#FAF7F1] border border-[#123C32]/12 p-5 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-editorial text-xl text-[#123C32]">{exp.company}</p>
                      <p className="text-xs text-[#777B78]">
                        {exp.durationEn} · {exp.periodLabelEn}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          await deleteExperience(exp.id);
                          await onRefreshData();
                          showNotice(t.admin.saved);
                        } catch {
                          showNotice(lang === 'ar' ? 'تعذر حذف الخبرة.' : 'Failed to delete experience.');
                        }
                      }}
                      className="text-xs text-red-700 hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 size={14} />
                      <span>{t.admin.deleteBtn}</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PROJECTS */}
          {activeTab === 'projects' && (
            <div className="space-y-8">
              <form
                onSubmit={handleAddProject}
                className="bg-[#FAF7F1] border border-[#123C32]/12 p-6 grid grid-cols-1 md:grid-cols-3 gap-4"
              >
                <input
                  required
                  placeholder="Project Name"
                  value={newProject.name}
                  onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                  className="bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm"
                />
                <select
                  value={newProject.category}
                  onChange={(e) =>
                    setNewProject({
                      ...newProject,
                      category: e.target.value as ProjectCategory,
                    })
                  }
                  className="bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm"
                >
                  <option value="web">Web Projects</option>
                  <option value="ecommerce">E-commerce</option>
                  <option value="ai">AI Experiments</option>
                  <option value="digital-products">Digital Products</option>
                  <option value="creative">Creative Projects</option>
                  <option value="future-ideas">Future Ideas</option>
                </select>
                <select
                  value={newProject.status}
                  onChange={(e) =>
                    setNewProject({
                      ...newProject,
                      status: e.target.value as ProjectStatus,
                    })
                  }
                  className="bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm"
                >
                  <option value="Idea">Idea</option>
                  <option value="In Development">In Development</option>
                  <option value="Launched">Launched</option>
                </select>
                <input
                  placeholder="Summary (EN)"
                  value={newProject.summaryEn}
                  onChange={(e) => setNewProject({ ...newProject, summaryEn: e.target.value })}
                  className="bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm"
                />
                <input
                  placeholder="Confirmed URL (https://...)"
                  value={newProject.url}
                  onChange={(e) => setNewProject({ ...newProject, url: e.target.value })}
                  className="bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm"
                />
                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex items-center justify-center gap-2 bg-[#123C32] text-[#F5F0E6] px-4 py-2 text-sm cursor-pointer"
                >
                  <Plus size={15} />
                  <span>{t.admin.addBtn}</span>
                </button>
              </form>

              <div className="space-y-3">
                {data.projects.map((proj) => (
                  <ProjectRowEditor
                    key={proj.id}
                    project={proj}
                    busy={busy}
                    deleteLabel={t.admin.deleteBtn}
                    onUpdate={handleQuickProjectUpdate}
                    onDelete={async (id) => {
                      try {
                        await deleteProject(id);
                        await onRefreshData();
                        showNotice(t.admin.saved);
                      } catch {
                        showNotice(lang === 'ar' ? 'تعذر حذف المشروع.' : 'Failed to delete project.');
                      }
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* STUDIO MEDIA */}
          {activeTab === 'studio' && (
            <div className="space-y-8">
              <form
                onSubmit={handleAddStudio}
                className="bg-[#FAF7F1] border border-[#123C32]/12 p-6 grid grid-cols-1 md:grid-cols-3 gap-4"
              >
                <input
                  required
                  placeholder="Title (EN)"
                  value={newStudio.titleEn}
                  onChange={(e) => setNewStudio({ ...newStudio, titleEn: e.target.value })}
                  className="bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm"
                />
                <input
                  placeholder="Title (AR)"
                  dir="rtl"
                  value={newStudio.titleAr}
                  onChange={(e) => setNewStudio({ ...newStudio, titleAr: e.target.value })}
                  className="bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm"
                />
                <select
                  value={newStudio.category}
                  onChange={(e) =>
                    setNewStudio({
                      ...newStudio,
                      category: e.target.value as StudioCategory,
                    })
                  }
                  className="bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm"
                >
                  <option value="field-media">Field Media</option>
                  <option value="digital-design">Digital Design</option>
                  <option value="apparel">Apparel &amp; Prints</option>
                  <option value="branding">Branding &amp; Logos</option>
                  <option value="moroccan-geometry">Moroccan Geometry</option>
                  <option value="poetry">Poetry &amp; Notes</option>
                </select>
                <input
                  placeholder="Image / Video URL"
                  value={newStudio.mediaUrl}
                  onChange={(e) => setNewStudio({ ...newStudio, mediaUrl: e.target.value })}
                  className="bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm md:col-span-2"
                />
                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex items-center justify-center gap-2 bg-[#123C32] text-[#F5F0E6] px-4 py-2 text-sm cursor-pointer"
                >
                  <Plus size={15} />
                  <span>{t.admin.addBtn}</span>
                </button>
              </form>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.studioItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-[#FAF7F1] border border-[#123C32]/12 p-5 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-editorial text-xl text-[#123C32]">{item.titleEn}</p>
                      <p className="text-xs text-[#777B78]">
                        {item.category} · {item.mediaType}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          await deleteStudioItem(item.id);
                          await onRefreshData();
                          showNotice(t.admin.saved);
                        } catch {
                          showNotice(lang === 'ar' ? 'تعذر حذف العنصر.' : 'Failed to delete studio item.');
                        }
                      }}
                      className="text-xs text-red-700 hover:underline cursor-pointer"
                    >
                      {t.admin.deleteBtn}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SKILLS */}
          {activeTab === 'skills' && (
            <div className="space-y-8">
              <form
                onSubmit={handleAddSkill}
                className="bg-[#FAF7F1] border border-[#123C32]/12 p-6 grid grid-cols-1 md:grid-cols-4 gap-4"
              >
                <select
                  value={newSkill.group}
                  onChange={(e) =>
                    setNewSkill({ ...newSkill, group: e.target.value as SkillGroup })
                  }
                  className="bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm"
                >
                  <option value="professional">Professional</option>
                  <option value="digital">Digital</option>
                  <option value="exploration">Exploration</option>
                </select>
                <input
                  required
                  placeholder="Skill label (EN)"
                  value={newSkill.labelEn}
                  onChange={(e) => setNewSkill({ ...newSkill, labelEn: e.target.value })}
                  className="bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm"
                />
                <input
                  placeholder="Skill label (AR)"
                  dir="rtl"
                  value={newSkill.labelAr}
                  onChange={(e) => setNewSkill({ ...newSkill, labelAr: e.target.value })}
                  className="bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm"
                />
                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex items-center justify-center gap-2 bg-[#123C32] text-[#F5F0E6] px-4 py-2 text-sm cursor-pointer"
                >
                  <Plus size={15} />
                  <span>{t.admin.addBtn}</span>
                </button>
              </form>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {data.skills.map((sk) => (
                  <div
                    key={sk.id}
                    className="bg-[#FAF7F1] border border-[#123C32]/12 p-4 flex items-center justify-between gap-2"
                  >
                    <div>
                      <p className="text-sm font-medium text-[#123C32]">{sk.labelEn}</p>
                      <p className="text-xs text-[#777B78]">{sk.group}</p>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          await deleteSkill(sk.id);
                          await onRefreshData();
                          showNotice(t.admin.saved);
                        } catch {
                          showNotice(lang === 'ar' ? 'تعذر حذف المهارة.' : 'Failed to delete skill.');
                        }
                      }}
                      className="text-xs text-red-700 hover:underline cursor-pointer"
                    >
                      {t.admin.deleteBtn}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SOCIAL LINKS */}
          {activeTab === 'socials' && (
            <div className="space-y-4">
              {adminSocials.map((social) => (
                <SocialLinkEditor
                  key={social.id}
                  item={social}
                  onSave={handleSaveSocial}
                  onDelete={async (id) => {
                    try {
                      await deleteSocialLink(id);
                      await onRefreshData();
                      setAdminSocials(await fetchAllSocialLinksForAdmin());
                      showNotice(t.admin.saved);
                    } catch {
                      showNotice(lang === 'ar' ? 'تعذر حذف الرابط.' : 'Failed to delete link.');
                    }
                  }}
                />
              ))}
            </div>
          )}

          {/* INBOX */}
          {activeTab === 'messages' && (
            <div className="space-y-4">
              {messages.length === 0 ? (
                <div className="bg-[#FAF7F1] border border-[#123C32]/12 p-12 text-center">
                  <Mail size={28} className="text-[#B99A62] mx-auto mb-3" />
                  <p className="text-sm text-[#777B78]">{t.admin.emptyInbox}</p>
                </div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className="bg-[#FAF7F1] border border-[#123C32]/12 p-6 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="font-editorial text-xl text-[#123C32]">{msg.subject}</p>
                        <p className="text-xs text-[#777B78]">
                          {msg.senderName} · {msg.senderEmail} · {msg.status}
                        </p>
                      </div>
                      <div className="flex gap-3 text-xs">
                        <button
                          type="button"
                          onClick={async () => {
                            try {
                              await updateMessageStatus(msg.id, 'read');
                              setMessages(await fetchContactMessages());
                              showNotice(t.admin.saved);
                            } catch {
                              showNotice(lang === 'ar' ? 'تعذر تحديث الرسالة.' : 'Failed to update message.');
                            }
                          }}
                          className="text-[#123C32] underline cursor-pointer"
                        >
                          Mark read
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            try {
                              await deleteContactMessage(msg.id);
                              setMessages(await fetchContactMessages());
                              showNotice(t.admin.saved);
                            } catch {
                              showNotice(lang === 'ar' ? 'تعذر حذف الرسالة.' : 'Failed to delete message.');
                            }
                          }}
                          className="text-red-700 underline cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-[#2C3330] whitespace-pre-line">{msg.body}</p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const SocialLinkEditor: React.FC<{
  item: SocialLink;
  onSave: (s: SocialLink) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}> = ({ item, onSave, onDelete }) => {
  const [url, setUrl] = useState(item.url);
  const [handle, setHandle] = useState(item.handle);
  const [visible, setVisible] = useState(item.visible);

  useEffect(() => {
    setUrl(item.url);
    setHandle(item.handle);
    setVisible(item.visible);
  }, [item.url, item.handle, item.visible]);

  return (
    <div className="bg-[#FAF7F1] border border-[#123C32]/12 p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
      <div className="md:col-span-2">
        <p className="font-medium text-sm text-[#123C32]">{item.labelEn}</p>
      </div>
      <input
        placeholder="https://..."
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        className="md:col-span-4 bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-xs"
      />
      <input
        placeholder="@handle"
        value={handle}
        onChange={(e) => setHandle(e.target.value)}
        className="md:col-span-2 bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-xs"
      />
      <label className="md:col-span-2 inline-flex items-center gap-2 text-xs text-[#123C32]">
        <input
          type="checkbox"
          checked={visible}
          onChange={(e) => setVisible(e.target.checked)}
        />
        <span>Visible</span>
      </label>
      <div className="md:col-span-2 flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={() => onSave({ ...item, url, handle, visible })}
          className="px-3 py-1.5 text-xs bg-[#123C32] text-[#F5F0E6] cursor-pointer"
        >
          Save
        </button>
        <button
          type="button"
          onClick={() => onDelete(item.id)}
          className="text-xs text-red-700 cursor-pointer"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

const ProjectRowEditor: React.FC<{
  project: ProjectItem;
  busy: boolean;
  deleteLabel: string;
  onUpdate: (proj: ProjectItem, patch: Partial<ProjectItem>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}> = ({ project, busy, deleteLabel, onUpdate, onDelete }) => {
  const [urlDraft, setUrlDraft] = useState(project.url || '');

  useEffect(() => {
    setUrlDraft(project.url || '');
  }, [project.url]);

  return (
    <div className="bg-[#FAF7F1] border border-[#123C32]/12 p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
      <div className="lg:col-span-4">
        <p className="font-editorial text-xl text-[#123C32]">{project.name}</p>
        <p className="text-xs text-[#777B78]">{project.category}</p>
      </div>
      <div className="lg:col-span-4 flex gap-2">
        <input
          placeholder="https://confirmed-project-url.com"
          value={urlDraft}
          onChange={(e) => setUrlDraft(e.target.value)}
          className="flex-1 bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-1.5 text-xs"
        />
        <button
          type="button"
          disabled={busy}
          onClick={() => onUpdate(project, { url: urlDraft.trim() })}
          className="px-3 py-1.5 text-xs bg-[#123C32] text-[#F5F0E6] cursor-pointer whitespace-nowrap"
        >
          Save URL
        </button>
      </div>
      <div className="lg:col-span-4 flex flex-wrap items-center justify-end gap-3">
        <select
          value={project.status}
          onChange={(e) =>
            onUpdate(project, {
              status: e.target.value as ProjectStatus,
            })
          }
          className="bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-1.5 text-xs"
        >
          <option value="Idea">Idea</option>
          <option value="In Development">In Development</option>
          <option value="Launched">Launched</option>
        </select>
        <button
          type="button"
          onClick={() => onDelete(project.id)}
          className="text-xs text-red-700 hover:underline cursor-pointer"
        >
          {deleteLabel}
        </button>
      </div>
    </div>
  );
};
