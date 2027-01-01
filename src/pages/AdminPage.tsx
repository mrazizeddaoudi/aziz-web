import React, { useEffect, useRef, useState } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import {
  ArrowDown,
  ArrowUp,
  Database,
  GripVertical,
  LogOut,
  Mail,
  Pencil,
  Plus,
  Save,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import {
  AnalyticsHit,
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
  deleteAnalyticsHitsBatch,
  fetchAllSocialLinksForAdmin,
  fetchAnalyticsHits,
  fetchContactMessages,
  reorderExperiences,
  reorderProjects,
  reorderSkills,
  reorderSocialLinks,
  reorderStudioItems,
  isSafeImageSrc,
  safeHref,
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
import { isSafeImageDataUrl } from '../lib/imageUpload';
import { ImageUploadButton } from '../components/ImageUploadButton';
import { AnalyticsPanel } from '../components/AnalyticsPanel';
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
  | 'messages'
  | 'analytics';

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
  const [dragState, setDragState] = useState<{
    tab: AdminTab;
    fromIndex: number;
    overIndex: number | null;
  } | null>(null);
  const signInInFlightRef = useRef(false);
  const noticeTimerRef = useRef<number | null>(null);

  // Local drafts synced cleanly on data load
  const [profileDraft, setProfileDraft] = useState(data.profile);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [analyticsHits, setAnalyticsHits] = useState<AnalyticsHit[]>([]);
  const [analyticsLoading, setAnalyticsLoading] = useState(false);
  const [adminSocials, setAdminSocials] = useState<SocialLink[]>(data.socialLinks);
  const [studioFilter, setStudioFilter] = useState<'all' | StudioCategory>('all');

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
        setAnalyticsHits([]);
        setAdminSocials([]);
        setActiveTab('profile');
      }
    });
    return unsub;
  }, []);

  const isAuthorized = Boolean(
    user && user.emailVerified && user.email === ADMIN_EMAIL
  );

  const loadAnalytics = async () => {
    setAnalyticsLoading(true);
    try {
      const hits = await fetchAnalyticsHits(500);
      setAnalyticsHits(hits);
    } catch {
      setAnalyticsHits([]);
    } finally {
      setAnalyticsLoading(false);
    }
  };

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
    if (activeTab === 'analytics') {
      void loadAnalytics();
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
      const rawUrl = newProject.url.trim();
      const normalizedUrl = rawUrl ? safeHref(rawUrl) : '';
      if (rawUrl && !normalizedUrl) {
        showNotice(
          lang === 'ar'
            ? 'يرجى إدخال رابط موقع صحيح مثل https://shubohat.com.'
            : 'Please enter a valid URL such as https://shubohat.com.'
        );
        setBusy(false);
        return;
      }
      await saveProject({
        ...newProject,
        id: `proj-${slug}-${Date.now().toString(36)}`,
        slug,
        url: normalizedUrl,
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
    const nextPatch = { ...patch };
    if (typeof nextPatch.url === 'string') {
      const rawUrl = nextPatch.url.trim();
      const normalizedUrl = rawUrl ? safeHref(rawUrl) : '';
      if (rawUrl && !normalizedUrl) {
        showNotice(
          lang === 'ar'
            ? 'يرجى إدخال رابط موقع صحيح مثل https://shubohat.com.'
            : 'Please enter a valid URL such as https://shubohat.com.'
        );
        return;
      }
      nextPatch.url = normalizedUrl;
    }
    setBusy(true);
    try {
      await saveProject({ ...proj, ...nextPatch });
      await onRefreshData();
      showNotice(t.admin.saved);
    } catch {
      showNotice(lang === 'ar' ? 'تعذر تحديث المشروع.' : 'Failed to update project.');
    } finally {
      setBusy(false);
    }
  };

  const normalizeStudioMediaUrl = (raw: string): { url: string; invalid: boolean } => {
    const trimmed = raw.trim();
    if (!trimmed) return { url: '', invalid: false };
    if (isSafeImageDataUrl(trimmed)) return { url: trimmed, invalid: false };
    if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
      return { url: trimmed, invalid: false };
    }
    const normalized = safeHref(trimmed);
    return normalized ? { url: normalized, invalid: false } : { url: '', invalid: true };
  };

  const handleAddStudio = async (e: React.FormEvent) => {
    e.preventDefault();
    const titleEn = newStudio.titleEn.trim() || newStudio.titleAr.trim();
    const titleAr = newStudio.titleAr.trim() || newStudio.titleEn.trim();
    if (!titleEn) return;
    const { url: mediaUrl, invalid } = normalizeStudioMediaUrl(newStudio.mediaUrl);
    if (invalid) {
      showNotice(
        lang === 'ar'
          ? 'يرجى إدخال رابط صورة أو فيديو صحيح (مثل https://... أو مسار محلي يبدأ بـ /).'
          : 'Please enter a valid image or video URL (https://... or local path starting with /).'
      );
      return;
    }
    setBusy(true);
    try {
      await saveStudioItem({
        ...newStudio,
        id: `studio-${Date.now()}`,
        titleEn,
        titleAr,
        mediaUrl,
        captionEn: newStudio.captionEn.trim(),
        captionAr: newStudio.captionAr.trim(),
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

  const handleUpdateStudio = async (item: StudioItem): Promise<boolean> => {
    const titleEn = item.titleEn.trim() || item.titleAr.trim();
    const titleAr = item.titleAr.trim() || item.titleEn.trim();
    if (!titleEn) {
      showNotice(lang === 'ar' ? 'يرجى إدخال عنوان للعنصر.' : 'Please enter a title.');
      return false;
    }
    const { url: mediaUrl, invalid } = normalizeStudioMediaUrl(item.mediaUrl);
    if (invalid) {
      showNotice(
        lang === 'ar'
          ? 'يرجى إدخال رابط صورة أو فيديو صحيح (مثل https://... أو مسار محلي يبدأ بـ /).'
          : 'Please enter a valid image or video URL (https://... or local path starting with /).'
      );
      return false;
    }
    setBusy(true);
    try {
      await saveStudioItem({
        ...item,
        titleEn,
        titleAr,
        mediaUrl,
        captionEn: item.captionEn.trim(),
        captionAr: item.captionAr.trim(),
      });
      await onRefreshData();
      showNotice(t.admin.saved);
      return true;
    } catch {
      showNotice(lang === 'ar' ? 'تعذر تحديث العنصر.' : 'Failed to update studio item.');
      return false;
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

  const moveItem = <T,>(list: T[], fromIndex: number, toIndex: number): T[] => {
    if (toIndex < 0 || toIndex >= list.length || fromIndex === toIndex) return list;
    const next = [...list];
    const [moved] = next.splice(fromIndex, 1);
    next.splice(toIndex, 0, moved);
    return next;
  };

  const handleReorder = async <T extends { id: string }>(
    list: T[],
    fromIndex: number,
    toIndex: number,
    saver: (reordered: T[]) => Promise<void>,
    afterSave?: (reordered: T[]) => void
  ) => {
    if (busy || toIndex < 0 || toIndex >= list.length || fromIndex === toIndex) return;
    const reordered = moveItem(list, fromIndex, toIndex);
    setBusy(true);
    try {
      await saver(reordered);
      if (afterSave) afterSave(reordered);
      await onRefreshData();
      showNotice(lang === 'ar' ? 'تم حفظ الترتيب الجديد.' : 'New order saved.');
    } catch {
      showNotice(lang === 'ar' ? 'تعذر حفظ الترتيب.' : 'Failed to save order.');
    } finally {
      setBusy(false);
      setDragState(null);
    }
  };

  const makeDragProps = <T extends { id: string }>(
    tab: AdminTab,
    index: number,
    list: T[],
    saver: (reordered: T[]) => Promise<void>,
    afterSave?: (reordered: T[]) => void
  ) => ({
    draggable: !busy,
    onDragStart: (e: React.DragEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('input, textarea, select, button')) {
        e.preventDefault();
        return;
      }
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', String(index));
      setDragState({ tab, fromIndex: index, overIndex: index });
    },
    onDragOver: (e: React.DragEvent) => {
      if (!dragState || dragState.tab !== tab) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      if (dragState.overIndex !== index) {
        setDragState({ ...dragState, overIndex: index });
      }
    },
    onDrop: (e: React.DragEvent) => {
      e.preventDefault();
      if (!dragState || dragState.tab !== tab) {
        setDragState(null);
        return;
      }
      const fromIndex = dragState.fromIndex;
      setDragState(null);
      void handleReorder(list, fromIndex, index, saver, afterSave);
    },
    onDragEnd: () => {
      setDragState(null);
    },
    isDropTarget:
      dragState !== null &&
      dragState.tab === tab &&
      dragState.overIndex === index &&
      dragState.fromIndex !== index,
  });

  const reorderHint =
    lang === 'ar'
      ? 'اسحب العناصر أو استخدم الأسهم لإعادة الترتيب — يُحفظ الترتيب تلقائياً.'
      : 'Drag items or use arrows to reorder — order saves automatically.';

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
    { key: 'analytics', label: t.admin.tabs.analytics },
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

              <p className="text-xs text-[#777B78]">{reorderHint}</p>

              <div className="space-y-3">
                {data.experiences.map((exp, idx) => {
                  const { isDropTarget, ...dragProps } = makeDragProps(
                    'experiences',
                    idx,
                    data.experiences,
                    reorderExperiences
                  );
                  return (
                    <div
                      key={exp.id}
                      {...dragProps}
                      className={`bg-[#FAF7F1] border p-5 flex flex-wrap items-center justify-between gap-4 transition-colors ${
                        isDropTarget ? 'border-[#B99A62] ring-1 ring-[#B99A62]/40' : 'border-[#123C32]/12'
                      }`}
                    >
                      <div className="flex items-center gap-4 min-w-0 flex-1">
                        <OrderControls
                          index={idx}
                          total={data.experiences.length}
                          busy={busy}
                          lang={lang}
                          onMoveUp={() =>
                            void handleReorder(data.experiences, idx, idx - 1, reorderExperiences)
                          }
                          onMoveDown={() =>
                            void handleReorder(data.experiences, idx, idx + 1, reorderExperiences)
                          }
                        />
                        <div className="min-w-0">
                          <p className="font-editorial text-xl text-[#123C32] truncate">{exp.company}</p>
                          <p className="text-xs text-[#777B78]">
                            {exp.durationEn}
                            {exp.periodLabelEn ? ` · ${exp.periodLabelEn}` : ''}
                          </p>
                        </div>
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
                        className="text-xs text-red-700 hover:underline inline-flex items-center gap-1 cursor-pointer shrink-0"
                      >
                        <Trash2 size={14} />
                        <span>{t.admin.deleteBtn}</span>
                      </button>
                    </div>
                  );
                })}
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
                  dir="ltr"
                  placeholder="Project URL (https://...)"
                  value={newProject.url}
                  onChange={(e) => setNewProject({ ...newProject, url: e.target.value })}
                  className="bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm"
                />
                <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-center gap-3">
                  <ImageUploadButton
                    lang={lang}
                    value={newProject.imageUrl}
                    disabled={busy}
                    onChange={(nextUrl) => setNewProject({ ...newProject, imageUrl: nextUrl })}
                  />
                  <input
                    dir="ltr"
                    disabled={isSafeImageDataUrl(newProject.imageUrl)}
                    placeholder={
                      isSafeImageDataUrl(newProject.imageUrl)
                        ? lang === 'ar'
                          ? 'تم إرفاق صورة غلاف من الجهاز'
                          : 'Cover image attached from device'
                        : lang === 'ar'
                        ? 'أو رابط صورة الغلاف (https://...)'
                        : 'Or cover image URL (https://...)'
                    }
                    value={isSafeImageDataUrl(newProject.imageUrl) ? '' : newProject.imageUrl}
                    onChange={(e) => setNewProject({ ...newProject, imageUrl: e.target.value })}
                    className="flex-1 bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm disabled:opacity-65"
                  />
                </div>
                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex items-center justify-center gap-2 bg-[#123C32] text-[#F5F0E6] px-4 py-2 text-sm cursor-pointer disabled:opacity-60"
                >
                  <Plus size={15} />
                  <span>{t.admin.addBtn}</span>
                </button>
              </form>

              <p className="text-xs text-[#777B78]">{reorderHint}</p>

              <div className="space-y-3">
                {data.projects.map((proj, idx) => {
                  const { isDropTarget, ...dragProps } = makeDragProps(
                    'projects',
                    idx,
                    data.projects,
                    reorderProjects
                  );
                  return (
                    <ProjectRowEditor
                      key={proj.id}
                      project={proj}
                      index={idx}
                      total={data.projects.length}
                      busy={busy}
                      lang={lang}
                      isDropTarget={isDropTarget}
                      dragProps={dragProps}
                      deleteLabel={t.admin.deleteBtn}
                      onMoveUp={() =>
                        void handleReorder(data.projects, idx, idx - 1, reorderProjects)
                      }
                      onMoveDown={() =>
                        void handleReorder(data.projects, idx, idx + 1, reorderProjects)
                      }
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
                  );
                })}
              </div>
            </div>
          )}

          {/* STUDIO MEDIA */}
          {activeTab === 'studio' && (() => {
            const studioFilterCategories: ('all' | StudioCategory)[] = [
              'all',
              'cameraman',
              'field-media',
              'digital-design',
              'apparel',
              'branding',
              'moroccan-geometry',
              'poetry',
            ];
            const visibleStudioItems =
              studioFilter === 'all'
                ? data.studioItems
                : data.studioItems.filter((item) => item.category === studioFilter);
            const canReorderStudio = studioFilter === 'all';

            return (
              <div className="space-y-8">
                <form
                  onSubmit={handleAddStudio}
                  className="bg-[#FAF7F1] border border-[#123C32]/12 p-6 grid grid-cols-1 md:grid-cols-4 gap-4"
                >
                  <input
                    placeholder={lang === 'ar' ? 'العنوان (عربي)' : 'Title (AR)'}
                    dir="rtl"
                    value={newStudio.titleAr}
                    onChange={(e) => setNewStudio({ ...newStudio, titleAr: e.target.value })}
                    className="bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm"
                  />
                  <input
                    placeholder={lang === 'ar' ? 'العنوان (إنجليزي)' : 'Title (EN)'}
                    dir="ltr"
                    value={newStudio.titleEn}
                    onChange={(e) => setNewStudio({ ...newStudio, titleEn: e.target.value })}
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
                    <option value="cameraman">{t.studio.filters.cameraman}</option>
                    <option value="field-media">{t.studio.filters['field-media']}</option>
                    <option value="digital-design">{t.studio.filters['digital-design']}</option>
                    <option value="apparel">{t.studio.filters.apparel}</option>
                    <option value="branding">{t.studio.filters.branding}</option>
                    <option value="moroccan-geometry">{t.studio.filters['moroccan-geometry']}</option>
                    <option value="poetry">{t.studio.filters.poetry}</option>
                  </select>
                  <select
                    value={newStudio.mediaType}
                    onChange={(e) =>
                      setNewStudio({
                        ...newStudio,
                        mediaType: e.target.value as StudioItem['mediaType'],
                      })
                    }
                    className="bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm"
                  >
                    <option value="image">{lang === 'ar' ? 'صورة' : 'Image'}</option>
                    <option value="video">{lang === 'ar' ? 'فيديو' : 'Video'}</option>
                    <option value="text">{lang === 'ar' ? 'نص / خاطرة' : 'Text / Note'}</option>
                    <option value="svg-study">{lang === 'ar' ? 'دراسة هندسية' : 'SVG Study'}</option>
                  </select>
                  <div className="md:col-span-4 flex flex-col sm:flex-row sm:items-center gap-3">
                    <ImageUploadButton
                      lang={lang}
                      value={newStudio.mediaUrl}
                      disabled={busy}
                      onChange={(nextUrl) =>
                        setNewStudio({
                          ...newStudio,
                          mediaType: nextUrl ? 'image' : newStudio.mediaType,
                          mediaUrl: nextUrl,
                        })
                      }
                    />
                    <input
                      dir="ltr"
                      disabled={isSafeImageDataUrl(newStudio.mediaUrl)}
                      placeholder={
                        isSafeImageDataUrl(newStudio.mediaUrl)
                          ? lang === 'ar'
                            ? 'تم إرفاق صورة من الجهاز — اضغط × لإزالتها'
                            : 'Photo attached from device — click × to clear'
                          : lang === 'ar'
                          ? 'أو الصق رابط الصورة / الفيديو (https://... أو /assets/...)'
                          : 'Or paste image / video URL (https://... or /assets/...)'
                      }
                      value={isSafeImageDataUrl(newStudio.mediaUrl) ? '' : newStudio.mediaUrl}
                      onChange={(e) => setNewStudio({ ...newStudio, mediaUrl: e.target.value })}
                      className="flex-1 bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm disabled:opacity-65"
                    />
                  </div>
                  <textarea
                    rows={2}
                    dir="rtl"
                    placeholder={lang === 'ar' ? 'وصف أو قصة المغامرة (عربي)' : 'Caption / Adventure Story (AR)'}
                    value={newStudio.captionAr}
                    onChange={(e) => setNewStudio({ ...newStudio, captionAr: e.target.value })}
                    className="bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm md:col-span-2"
                  />
                  <textarea
                    rows={2}
                    dir="ltr"
                    placeholder={lang === 'ar' ? 'وصف أو قصة المغامرة (إنجليزي)' : 'Caption / Adventure Story (EN)'}
                    value={newStudio.captionEn}
                    onChange={(e) => setNewStudio({ ...newStudio, captionEn: e.target.value })}
                    className="bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm md:col-span-2"
                  />
                  <div className="md:col-span-4 flex justify-end">
                    <button
                      type="submit"
                      disabled={busy}
                      className="inline-flex items-center justify-center gap-2 bg-[#123C32] text-[#F5F0E6] px-6 py-2 text-sm cursor-pointer disabled:opacity-60"
                    >
                      <Plus size={15} />
                      <span>{t.admin.addBtn}</span>
                    </button>
                  </div>
                </form>

                {/* Admin Studio Category Filter */}
                <div className="flex flex-wrap gap-2">
                  {studioFilterCategories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setStudioFilter(cat)}
                      className={`px-3.5 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                        studioFilter === cat
                          ? 'bg-[#123C32] text-[#F5F0E6] border-[#123C32]'
                          : 'bg-[#FAF7F1] text-[#4A504C] border-[#123C32]/15 hover:border-[#B99A62]'
                      }`}
                    >
                      {t.studio.filters[cat]}
                    </button>
                  ))}
                </div>

                {canReorderStudio ? (
                  <p className="text-xs text-[#777B78]">{reorderHint}</p>
                ) : (
                  <p className="text-xs text-[#777B78]">
                    {lang === 'ar'
                      ? 'لإعادة الترتيب بالسحب أو الأسهم، اختر تصنيف «جميع الأعمال».'
                      : 'Select "All Works" to reorder items with drag-and-drop or arrows.'}
                  </p>
                )}

                {visibleStudioItems.length === 0 ? (
                  <div className="py-12 px-6 text-center bg-[#FAF7F1] border border-[#123C32]/12">
                    <p className="text-sm text-[#777B78]">
                      {studioFilter === 'cameraman'
                        ? lang === 'ar'
                          ? 'لا توجد صور أو مغامرات في قسم الكاميرا مان بعد — استخدم النموذج أعلاه لإضافة أول صورة.'
                          : 'No Cameraman photos yet — use the form above to add your first adventure.'
                        : lang === 'ar'
                        ? 'لا توجد عناصر في هذا التصنيف حالياً.'
                        : 'No items in this category yet.'}
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {visibleStudioItems.map((item, idx) => {
                      const dragPropsData = canReorderStudio
                        ? makeDragProps('studio', idx, data.studioItems, reorderStudioItems)
                        : { isDropTarget: false };
                      const { isDropTarget, ...dragProps } = dragPropsData;
                      return (
                        <StudioItemRowEditor
                          key={item.id}
                          item={item}
                          index={idx}
                          total={data.studioItems.length}
                          canReorder={canReorderStudio}
                          busy={busy}
                          lang={lang}
                          isDropTarget={isDropTarget}
                          dragProps={dragProps}
                          deleteLabel={t.admin.deleteBtn}
                          saveLabel={t.admin.saveBtn}
                          categoryLabels={t.studio.filters}
                          onMoveUp={() =>
                            void handleReorder(data.studioItems, idx, idx - 1, reorderStudioItems)
                          }
                          onMoveDown={() =>
                            void handleReorder(data.studioItems, idx, idx + 1, reorderStudioItems)
                          }
                          onUpdate={handleUpdateStudio}
                          onDelete={async (id) => {
                            try {
                              await deleteStudioItem(id);
                              await onRefreshData();
                              showNotice(t.admin.saved);
                            } catch {
                              showNotice(
                                lang === 'ar' ? 'تعذر حذف العنصر.' : 'Failed to delete studio item.'
                              );
                            }
                          }}
                        />
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })()}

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

              <p className="text-xs text-[#777B78]">{reorderHint}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.skills.map((sk, idx) => {
                  const { isDropTarget, ...dragProps } = makeDragProps(
                    'skills',
                    idx,
                    data.skills,
                    reorderSkills
                  );
                  return (
                    <div
                      key={sk.id}
                      {...dragProps}
                      className={`bg-[#FAF7F1] border p-4 flex items-center justify-between gap-3 transition-colors ${
                        isDropTarget ? 'border-[#B99A62] ring-1 ring-[#B99A62]/40' : 'border-[#123C32]/12'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <OrderControls
                          index={idx}
                          total={data.skills.length}
                          busy={busy}
                          lang={lang}
                          onMoveUp={() =>
                            void handleReorder(data.skills, idx, idx - 1, reorderSkills)
                          }
                          onMoveDown={() =>
                            void handleReorder(data.skills, idx, idx + 1, reorderSkills)
                          }
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#123C32] truncate">
                            {lang === 'ar' ? sk.labelAr : sk.labelEn}
                          </p>
                          <p className="text-xs text-[#777B78]">{sk.group}</p>
                        </div>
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
                        className="text-xs text-red-700 hover:underline cursor-pointer shrink-0"
                      >
                        {t.admin.deleteBtn}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* SOCIAL LINKS */}
          {activeTab === 'socials' && (
            <div className="space-y-4">
              <p className="text-xs text-[#777B78]">{reorderHint}</p>
              {adminSocials.map((social, idx) => {
                const { isDropTarget, ...dragProps } = makeDragProps(
                  'socials',
                  idx,
                  adminSocials,
                  reorderSocialLinks,
                  (reordered) => setAdminSocials(reordered)
                );
                return (
                  <SocialLinkEditor
                    key={social.id}
                    item={social}
                    index={idx}
                    total={adminSocials.length}
                    busy={busy}
                    lang={lang}
                    isDropTarget={isDropTarget}
                    dragProps={dragProps}
                    onMoveUp={() =>
                      void handleReorder(
                        adminSocials,
                        idx,
                        idx - 1,
                        reorderSocialLinks,
                        (reordered) => setAdminSocials(reordered)
                      )
                    }
                    onMoveDown={() =>
                      void handleReorder(
                        adminSocials,
                        idx,
                        idx + 1,
                        reorderSocialLinks,
                        (reordered) => setAdminSocials(reordered)
                      )
                    }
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
                );
              })}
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

          {/* ANALYTICS */}
          {activeTab === 'analytics' && (
            <AnalyticsPanel
              lang={lang}
              hits={analyticsHits}
              loading={analyticsLoading}
              onRefresh={() => void loadAnalytics()}
              onClearAll={async () => {
                try {
                  await deleteAnalyticsHitsBatch(analyticsHits.map((h) => h.id));
                  setAnalyticsHits([]);
                  showNotice(lang === 'ar' ? 'تم مسح سجل الإحصائيات.' : 'Analytics log cleared.');
                } catch {
                  showNotice(
                    lang === 'ar' ? 'تعذر مسح الإحصائيات.' : 'Failed to clear analytics.'
                  );
                }
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};

interface DragHandlers {
  draggable: boolean;
  onDragStart: (e: React.DragEvent) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onDragEnd: () => void;
}

const OrderControls: React.FC<{
  index: number;
  total: number;
  busy: boolean;
  lang: Language;
  onMoveUp: () => void;
  onMoveDown: () => void;
}> = ({ index, total, busy, lang, onMoveUp, onMoveDown }) => (
  <div className="flex items-center gap-1.5 shrink-0">
    <span
      className="text-[#937A4B] cursor-grab active:cursor-grabbing"
      aria-hidden="true"
      title={lang === 'ar' ? 'اسحب لإعادة الترتيب' : 'Drag to reorder'}
    >
      <GripVertical size={15} />
    </span>
    <span className="font-tabular text-[11px] text-[#777B78] w-5 text-center">
      {String(index + 1).padStart(2, '0')}
    </span>
    <div className="flex flex-col gap-0.5">
      <button
        type="button"
        disabled={busy || index === 0}
        onClick={onMoveUp}
        aria-label={lang === 'ar' ? 'نقل للأعلى' : 'Move up'}
        className="p-0.5 border border-[#123C32]/15 text-[#123C32] hover:border-[#B99A62] hover:text-[#937A4B] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
      >
        <ArrowUp size={12} />
      </button>
      <button
        type="button"
        disabled={busy || index === total - 1}
        onClick={onMoveDown}
        aria-label={lang === 'ar' ? 'نقل للأسفل' : 'Move down'}
        className="p-0.5 border border-[#123C32]/15 text-[#123C32] hover:border-[#B99A62] hover:text-[#937A4B] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
      >
        <ArrowDown size={12} />
      </button>
    </div>
  </div>
);

const SocialLinkEditor: React.FC<{
  item: SocialLink;
  index: number;
  total: number;
  busy: boolean;
  lang: Language;
  isDropTarget: boolean;
  dragProps: DragHandlers;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onSave: (s: SocialLink) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}> = ({
  item,
  index,
  total,
  busy,
  lang,
  isDropTarget,
  dragProps,
  onMoveUp,
  onMoveDown,
  onSave,
  onDelete,
}) => {
  const [url, setUrl] = useState(item.url);
  const [handle, setHandle] = useState(item.handle);
  const [visible, setVisible] = useState(item.visible);

  useEffect(() => {
    setUrl(item.url);
    setHandle(item.handle);
    setVisible(item.visible);
  }, [item.url, item.handle, item.visible]);

  return (
    <div
      {...dragProps}
      className={`bg-[#FAF7F1] border p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center transition-colors ${
        isDropTarget ? 'border-[#B99A62] ring-1 ring-[#B99A62]/40' : 'border-[#123C32]/12'
      }`}
    >
      <div className="md:col-span-3 flex items-center gap-3 min-w-0">
        <OrderControls
          index={index}
          total={total}
          busy={busy}
          lang={lang}
          onMoveUp={onMoveUp}
          onMoveDown={onMoveDown}
        />
        <p className="font-medium text-sm text-[#123C32] truncate">{item.labelEn}</p>
      </div>
      <input
        placeholder="https://..."
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        className="md:col-span-3 bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-xs"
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
          disabled={busy}
          onClick={() => onSave({ ...item, url, handle, visible })}
          className="px-3 py-1.5 text-xs bg-[#123C32] text-[#F5F0E6] cursor-pointer disabled:opacity-60"
        >
          Save
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => onDelete(item.id)}
          className="text-xs text-red-700 cursor-pointer disabled:opacity-60"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

const ProjectRowEditor: React.FC<{
  project: ProjectItem;
  index: number;
  total: number;
  busy: boolean;
  lang: Language;
  isDropTarget: boolean;
  dragProps: DragHandlers;
  deleteLabel: string;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onUpdate: (proj: ProjectItem, patch: Partial<ProjectItem>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}> = ({
  project,
  index,
  total,
  busy,
  lang,
  isDropTarget,
  dragProps,
  deleteLabel,
  onMoveUp,
  onMoveDown,
  onUpdate,
  onDelete,
}) => {
  const [urlDraft, setUrlDraft] = useState(project.url || '');

  useEffect(() => {
    setUrlDraft(project.url || '');
  }, [project.url]);

  return (
    <div
      {...dragProps}
      className={`bg-[#FAF7F1] border p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center transition-colors ${
        isDropTarget ? 'border-[#B99A62] ring-1 ring-[#B99A62]/40' : 'border-[#123C32]/12'
      }`}
    >
      <div className="lg:col-span-4 flex items-center gap-3 min-w-0">
        <OrderControls
          index={index}
          total={total}
          busy={busy}
          lang={lang}
          onMoveUp={onMoveUp}
          onMoveDown={onMoveDown}
        />
        <div className="min-w-0">
          <p className="font-editorial text-xl text-[#123C32] truncate">{project.name}</p>
          <p className="text-xs text-[#777B78]">{project.category}</p>
        </div>
      </div>
      <div className="lg:col-span-4 flex gap-2">
        <input
          dir="ltr"
          placeholder="https://shubohat.com"
          value={urlDraft}
          onChange={(e) => setUrlDraft(e.target.value)}
          className="flex-1 bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-1.5 text-xs"
        />
        <button
          type="button"
          disabled={busy}
          onClick={() => onUpdate(project, { url: urlDraft.trim() })}
          className="px-3 py-1.5 text-xs bg-[#123C32] text-[#F5F0E6] cursor-pointer whitespace-nowrap disabled:opacity-60"
        >
          {lang === 'ar' ? 'حفظ الرابط' : 'Save URL'}
        </button>
      </div>
      <div className="lg:col-span-4 flex flex-wrap items-center justify-end gap-3">
        <select
          value={project.status}
          disabled={busy}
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
          disabled={busy}
          onClick={() => onDelete(project.id)}
          className="text-xs text-red-700 hover:underline cursor-pointer disabled:opacity-60"
        >
          {deleteLabel}
        </button>
      </div>
      <div className="lg:col-span-12 pt-3 border-t border-[#123C32]/10 flex flex-wrap items-center gap-3">
        <span className="text-[11px] text-[#777B78]">
          {lang === 'ar' ? 'صورة المشروع:' : 'Cover photo:'}
        </span>
        <ImageUploadButton
          lang={lang}
          value={project.imageUrl}
          disabled={busy}
          compact
          onChange={(nextUrl) => void onUpdate(project, { imageUrl: nextUrl })}
        />
      </div>
    </div>
  );
};

const StudioItemRowEditor: React.FC<{
  item: StudioItem;
  index: number;
  total: number;
  canReorder: boolean;
  busy: boolean;
  lang: Language;
  isDropTarget: boolean;
  dragProps: Partial<DragHandlers>;
  deleteLabel: string;
  saveLabel: string;
  categoryLabels: Record<StudioCategory | 'all', string>;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onUpdate: (item: StudioItem) => Promise<boolean>;
  onDelete: (id: string) => Promise<void>;
}> = ({
  item,
  index,
  total,
  canReorder,
  busy,
  lang,
  isDropTarget,
  dragProps,
  deleteLabel,
  saveLabel,
  categoryLabels,
  onMoveUp,
  onMoveDown,
  onUpdate,
  onDelete,
}) => {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<StudioItem>(item);

  useEffect(() => {
    setDraft(item);
  }, [item]);

  if (editing) {
    return (
      <div className="md:col-span-2 bg-[#FAF7F1] border border-[#B99A62] p-5 space-y-4">
        <div className="flex items-center justify-between">
          <p className="font-editorial text-lg text-[#123C32]">
            {lang === 'ar' ? 'تعديل مادة الاستوديو' : 'Edit Studio Item'}
          </p>
          <button
            type="button"
            onClick={() => {
              setDraft(item);
              setEditing(false);
            }}
            className="text-[#777B78] hover:text-[#123C32] cursor-pointer"
            aria-label={lang === 'ar' ? 'إلغاء' : 'Cancel'}
          >
            <X size={18} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <input
            dir="rtl"
            placeholder={lang === 'ar' ? 'العنوان (عربي)' : 'Title (AR)'}
            value={draft.titleAr}
            onChange={(e) => setDraft({ ...draft, titleAr: e.target.value })}
            className="bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm"
          />
          <input
            dir="ltr"
            placeholder={lang === 'ar' ? 'العنوان (إنجليزي)' : 'Title (EN)'}
            value={draft.titleEn}
            onChange={(e) => setDraft({ ...draft, titleEn: e.target.value })}
            className="bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm"
          />
          <select
            value={draft.category}
            onChange={(e) =>
              setDraft({ ...draft, category: e.target.value as StudioCategory })
            }
            className="bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm"
          >
            <option value="cameraman">{categoryLabels.cameraman}</option>
            <option value="field-media">{categoryLabels['field-media']}</option>
            <option value="digital-design">{categoryLabels['digital-design']}</option>
            <option value="apparel">{categoryLabels.apparel}</option>
            <option value="branding">{categoryLabels.branding}</option>
            <option value="moroccan-geometry">{categoryLabels['moroccan-geometry']}</option>
            <option value="poetry">{categoryLabels.poetry}</option>
          </select>
          <select
            value={draft.mediaType}
            onChange={(e) =>
              setDraft({ ...draft, mediaType: e.target.value as StudioItem['mediaType'] })
            }
            className="bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm"
          >
            <option value="image">{lang === 'ar' ? 'صورة' : 'Image'}</option>
            <option value="video">{lang === 'ar' ? 'فيديو' : 'Video'}</option>
            <option value="text">{lang === 'ar' ? 'نص / خاطرة' : 'Text / Note'}</option>
            <option value="svg-study">{lang === 'ar' ? 'دراسة هندسية' : 'SVG Study'}</option>
          </select>
          <div className="md:col-span-4 flex flex-col sm:flex-row sm:items-center gap-3">
            <ImageUploadButton
              lang={lang}
              value={draft.mediaUrl}
              disabled={busy}
              onChange={(nextUrl) =>
                setDraft({
                  ...draft,
                  mediaType: nextUrl ? 'image' : draft.mediaType,
                  mediaUrl: nextUrl,
                })
              }
            />
            <input
              dir="ltr"
              disabled={isSafeImageDataUrl(draft.mediaUrl)}
              placeholder={
                isSafeImageDataUrl(draft.mediaUrl)
                  ? lang === 'ar'
                    ? 'تم إرفاق صورة من الجهاز — اضغط × لإزالتها'
                    : 'Photo attached from device — click × to clear'
                  : 'https://... or /assets/...'
              }
              value={isSafeImageDataUrl(draft.mediaUrl) ? '' : draft.mediaUrl}
              onChange={(e) => setDraft({ ...draft, mediaUrl: e.target.value })}
              className="flex-1 bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm disabled:opacity-65"
            />
          </div>
          <textarea
            rows={2}
            dir="rtl"
            placeholder={lang === 'ar' ? 'الوصف أو قصة المغامرة (عربي)' : 'Caption (AR)'}
            value={draft.captionAr}
            onChange={(e) => setDraft({ ...draft, captionAr: e.target.value })}
            className="bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm md:col-span-2"
          />
          <textarea
            rows={2}
            dir="ltr"
            placeholder={lang === 'ar' ? 'الوصف أو قصة المغامرة (إنجليزي)' : 'Caption (EN)'}
            value={draft.captionEn}
            onChange={(e) => setDraft({ ...draft, captionEn: e.target.value })}
            className="bg-[#F5F0E6] border border-[#123C32]/20 px-3 py-2 text-sm md:col-span-2"
          />
        </div>

        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            disabled={busy}
            onClick={() => {
              setDraft(item);
              setEditing(false);
            }}
            className="px-4 py-2 text-xs border border-[#123C32]/20 text-[#525754] hover:border-[#123C32] cursor-pointer disabled:opacity-60"
          >
            {lang === 'ar' ? 'إلغاء' : 'Cancel'}
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={async () => {
              const ok = await onUpdate(draft);
              if (ok) setEditing(false);
            }}
            className="inline-flex items-center gap-1.5 px-5 py-2 text-xs bg-[#123C32] text-[#F5F0E6] hover:bg-[#1B5245] cursor-pointer disabled:opacity-60"
          >
            <Save size={13} />
            <span>{saveLabel}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      {...dragProps}
      className={`bg-[#FAF7F1] border p-4 flex items-center justify-between gap-3 transition-colors ${
        isDropTarget ? 'border-[#B99A62] ring-1 ring-[#B99A62]/40' : 'border-[#123C32]/12'
      }`}
    >
      <div className="flex items-center gap-3 min-w-0 flex-1">
        {canReorder && (
          <OrderControls
            index={index}
            total={total}
            busy={busy}
            lang={lang}
            onMoveUp={onMoveUp}
            onMoveDown={onMoveDown}
          />
        )}
        {item.mediaType === 'image' && isSafeImageSrc(item.mediaUrl) && (
          <img
            src={isSafeImageSrc(item.mediaUrl)}
            alt={lang === 'ar' ? item.titleAr : item.titleEn}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-12 w-12 object-cover border border-[#123C32]/15 shrink-0 bg-[#191D1B]"
          />
        )}
        <div className="min-w-0">
          <p className="font-editorial text-lg text-[#123C32] truncate">
            {lang === 'ar' ? item.titleAr : item.titleEn}
          </p>
          <p className="text-xs text-[#777B78]">
            {categoryLabels[item.category]} · {item.mediaType}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        <button
          type="button"
          disabled={busy}
          onClick={() => setEditing(true)}
          className="inline-flex items-center gap-1 text-xs text-[#123C32] hover:text-[#937A4B] cursor-pointer disabled:opacity-60"
        >
          <Pencil size={13} />
          <span>{lang === 'ar' ? 'تعديل' : 'Edit'}</span>
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => void onDelete(item.id)}
          className="text-xs text-red-700 hover:underline cursor-pointer disabled:opacity-60"
        >
          {deleteLabel}
        </button>
      </div>
    </div>
  );
};
