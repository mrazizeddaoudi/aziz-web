import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import {
  AnalyticsDevice,
  AnalyticsHit,
  ContactMessage,
  ExperienceItem,
  Language,
  PortfolioData,
  ProjectItem,
  SiteProfile,
  SkillItem,
  SocialLink,
  StudioItem,
} from '../types/portfolio';
import { DEFAULT_PORTFOLIO_DATA, LEGACY_REMOVED_PROJECT_IDS } from '../data/defaultData';
import { isSafeImageDataUrl } from './imageUpload';

export const ADMIN_EMAIL = 'mr.azizeddaoudi@gmail.com';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  if (import.meta.env.DEV) {
    console.error('Firestore Error:', JSON.stringify(errInfo));
  } else {
    console.error('Firestore Error:', operationType, path || '');
  }
  throw new Error(
    import.meta.env.DEV
      ? JSON.stringify(errInfo)
      : errInfo.error || 'Operation could not be completed'
  );
}

export async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'siteConfig', 'main'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

export function isVerifiedAdminUser(): boolean {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return false;
  return user.email === ADMIN_EMAIL;
}

export async function signInAdmin() {
  return signInWithPopup(auth, googleProvider);
}

export async function signOutAdmin() {
  return signOut(auth);
}

function safeId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 100);
  return cleaned.length > 0 ? cleaned : `item-${Date.now()}`;
}

function clampOrder(raw: unknown): number {
  const num = Number(raw);
  if (!Number.isFinite(num)) return 0;
  return Math.min(1000, Math.max(0, Math.round(num)));
}

export function safeHref(raw: string | undefined | null, allowMailto = false): string {
  if (!raw) return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (allowMailto && /^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(trimmed)) {
    return trimmed;
  }
  const hasExplicitScheme = /^[a-z][a-z0-9+.-]*:/i.test(trimmed);
  const candidate = hasExplicitScheme ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return '';
    if (!parsed.hostname || !parsed.hostname.includes('.')) return '';
    return parsed.href;
  } catch {
    return '';
  }
}

export function isSafeImageSrc(raw: string | undefined | null): string {
  if (!raw) return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return trimmed;
  if (isSafeImageDataUrl(trimmed)) return trimmed;
  return safeHref(trimmed);
}

export async function fetchAllSocialLinksForAdmin(): Promise<SocialLink[]> {
  const path = 'socialLinks';
  try {
    const q = query(collection(db, path), orderBy('order', 'asc'), limit(20));
    const snap = await getDocs(q);
    return snap.empty
      ? DEFAULT_PORTFOLIO_DATA.socialLinks
      : snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<SocialLink, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchPortfolioData(): Promise<PortfolioData> {
  const results = await Promise.allSettled([
    getDoc(doc(db, 'siteConfig', 'main')),
    getDocs(
      query(
        collection(db, 'experiences'),
        where('order', '>=', 0),
        orderBy('order', 'asc'),
        limit(50)
      )
    ),
    getDocs(
      query(
        collection(db, 'projects'),
        where('order', '>=', 0),
        orderBy('order', 'asc'),
        limit(50)
      )
    ),
    getDocs(
      query(
        collection(db, 'studioItems'),
        where('order', '>=', 0),
        orderBy('order', 'asc'),
        limit(60)
      )
    ),
    getDocs(
      query(
        collection(db, 'skills'),
        where('order', '>=', 0),
        orderBy('order', 'asc'),
        limit(80)
      )
    ),
    getDocs(
      query(
        collection(db, 'socialLinks'),
        where('visible', '==', true),
        limit(20)
      )
    ),
  ]);

  const [profileRes, expRes, projRes, studioRes, skillRes, socialRes] = results;

  const profile: SiteProfile =
    profileRes.status === 'fulfilled' && profileRes.value.exists()
      ? ({ ...DEFAULT_PORTFOLIO_DATA.profile, ...profileRes.value.data() } as SiteProfile)
      : DEFAULT_PORTFOLIO_DATA.profile;

  const experiences: ExperienceItem[] =
    expRes.status === 'fulfilled' && !expRes.value.empty
      ? expRes.value.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<ExperienceItem, 'id'>),
        }))
      : DEFAULT_PORTFOLIO_DATA.experiences;

  const loadedProjects: ProjectItem[] =
    projRes.status === 'fulfilled' && !projRes.value.empty
      ? projRes.value.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<ProjectItem, 'id'>),
        }))
      : [];

  const legacyRemovedSet = new Set<string>(LEGACY_REMOVED_PROJECT_IDS);
  const hasShubuhatInFirestore = loadedProjects.some((item) => item.id === 'proj-shubuhat');
  const hasBookInFirestore = loadedProjects.some((item) => item.id === 'proj-rihlat-al-khulud');
  const rawProjects: ProjectItem[] =
    loadedProjects.length === 0
      ? [...DEFAULT_PORTFOLIO_DATA.projects]
      : hasShubuhatInFirestore
      ? loadedProjects.filter((item) => !legacyRemovedSet.has(item.id))
      : [
          ...DEFAULT_PORTFOLIO_DATA.projects.filter((item) => item.id === 'proj-shubuhat'),
          ...loadedProjects.filter((item) => !legacyRemovedSet.has(item.id)),
        ];
  if (loadedProjects.length > 0 && !hasBookInFirestore) {
    const bookDefault = DEFAULT_PORTFOLIO_DATA.projects.find(
      (item) => item.id === 'proj-rihlat-al-khulud'
    );
    if (bookDefault) rawProjects.push(bookDefault);
  }
  if (
    rawProjects.length > 0 &&
    !rawProjects.some((item) => item.id === 'proj-semdes') &&
    !hasShubuhatInFirestore
  ) {
    const semdesDefault = DEFAULT_PORTFOLIO_DATA.projects.find((item) => item.id === 'proj-semdes');
    if (semdesDefault) rawProjects.push(semdesDefault);
  }
  const shubuhatDefaultUrl =
    DEFAULT_PORTFOLIO_DATA.projects.find((item) => item.id === 'proj-shubuhat')?.url || '';
  const bookDefaultUrl =
    DEFAULT_PORTFOLIO_DATA.projects.find((item) => item.id === 'proj-rihlat-al-khulud')?.url || '';
  const projects: ProjectItem[] = rawProjects.map((item) => {
    if (item.id === 'proj-shubuhat' && !item.url?.trim()) {
      return { ...item, url: shubuhatDefaultUrl };
    }
    if (item.id === 'proj-rihlat-al-khulud' && !item.url?.trim()) {
      return { ...item, url: bookDefaultUrl };
    }
    return item;
  });
  projects.sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0));

  const loadedStudioItems: StudioItem[] =
    studioRes.status === 'fulfilled' && !studioRes.value.empty
      ? studioRes.value.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<StudioItem, 'id'>),
        }))
      : [];

  const hasSeededRealFieldPhotos = loadedStudioItems.some((item) =>
    item.id.startsWith('field-real-')
  );
  const studioItems: StudioItem[] =
    loadedStudioItems.length === 0
      ? DEFAULT_PORTFOLIO_DATA.studioItems
      : hasSeededRealFieldPhotos
      ? loadedStudioItems
      : [
          ...DEFAULT_PORTFOLIO_DATA.studioItems.filter((item) =>
            item.id.startsWith('field-real-')
          ),
          ...loadedStudioItems,
        ];

  const skills: SkillItem[] =
    skillRes.status === 'fulfilled' && !skillRes.value.empty
      ? skillRes.value.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<SkillItem, 'id'>),
        }))
      : DEFAULT_PORTFOLIO_DATA.skills;

  const socialLinks: SocialLink[] =
    socialRes.status === 'fulfilled' && !socialRes.value.empty
      ? socialRes.value.docs
          .map((d) => ({
            id: d.id,
            ...(d.data() as Omit<SocialLink, 'id'>),
          }))
          .sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0))
      : DEFAULT_PORTFOLIO_DATA.socialLinks;

  return { profile, experiences, projects, studioItems, skills, socialLinks };
}

export async function saveSiteProfile(profile: SiteProfile) {
  const path = 'siteConfig/main';
  try {
    await setDoc(doc(db, 'siteConfig', 'main'), {
      fullNameEn: profile.fullNameEn.slice(0, 120),
      fullNameAr: profile.fullNameAr.slice(0, 120),
      sloganEn: profile.sloganEn.slice(0, 200),
      sloganAr: profile.sloganAr.slice(0, 200),
      heroTitleEn: (profile.heroTitleEn || '').slice(0, 200),
      heroTitleAr: (profile.heroTitleAr || '').slice(0, 200),
      heroSubtitleEn: (profile.heroSubtitleEn || '').slice(0, 600),
      heroSubtitleAr: (profile.heroSubtitleAr || '').slice(0, 600),
      aboutTitleEn: (profile.aboutTitleEn || '').slice(0, 200),
      aboutTitleAr: (profile.aboutTitleAr || '').slice(0, 200),
      aboutBioEn: (profile.aboutBioEn || '').slice(0, 4000),
      aboutBioAr: (profile.aboutBioAr || '').slice(0, 4000),
      quoteEn: (profile.quoteEn || '').slice(0, 500),
      quoteAr: (profile.quoteAr || '').slice(0, 500),
      locationEn: (profile.locationEn || '').slice(0, 120),
      locationAr: (profile.locationAr || '').slice(0, 120),
      cvUrlEn: safeHref(profile.cvUrlEn).slice(0, 500),
      cvUrlAr: safeHref(profile.cvUrlAr).slice(0, 500),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

function experiencePayload(item: ExperienceItem, orderOverride?: number) {
  return {
    company: item.company.slice(0, 160),
    roleEn: item.roleEn.slice(0, 160),
    roleAr: item.roleAr.slice(0, 160),
    durationEn: item.durationEn.slice(0, 80),
    durationAr: item.durationAr.slice(0, 80),
    periodLabelEn: (item.periodLabelEn || '').slice(0, 100),
    periodLabelAr: (item.periodLabelAr || '').slice(0, 100),
    summaryEn: (item.summaryEn || '').slice(0, 1200),
    summaryAr: (item.summaryAr || '').slice(0, 1200),
    sectorEn: (item.sectorEn || '').slice(0, 120),
    sectorAr: (item.sectorAr || '').slice(0, 120),
    order: clampOrder(orderOverride ?? item.order),
    updatedAt: serverTimestamp(),
  };
}

export async function saveExperience(item: ExperienceItem) {
  const id = safeId(item.id);
  const path = `experiences/${id}`;
  try {
    await setDoc(doc(db, 'experiences', id), experiencePayload(item));
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteExperience(id: string) {
  const cleanId = safeId(id);
  try {
    await deleteDoc(doc(db, 'experiences', cleanId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `experiences/${cleanId}`);
  }
}

function projectPayload(item: ProjectItem, orderOverride?: number) {
  return {
    slug: safeId(item.slug || item.name.toLowerCase()),
    name: item.name.slice(0, 160),
    category: item.category,
    status: item.status,
    domainLabelEn: (item.domainLabelEn || '').slice(0, 120),
    domainLabelAr: (item.domainLabelAr || '').slice(0, 120),
    summaryEn: item.summaryEn.slice(0, 600),
    summaryAr: item.summaryAr.slice(0, 600),
    detailsEn: (item.detailsEn || '').slice(0, 3000),
    detailsAr: (item.detailsAr || '').slice(0, 3000),
    url: safeHref(item.url).slice(0, 400),
    imageUrl: (() => {
      const safeImg = isSafeImageSrc(item.imageUrl);
      return safeImg.length <= 700000 ? safeImg : '';
    })(),
    mockupKey: (item.mockupKey || '').slice(0, 80),
    techStack: (item.techStack || []).slice(0, 12).map((s) => String(s).slice(0, 50)),
    featured: Boolean(item.featured),
    order: clampOrder(orderOverride ?? item.order),
    updatedAt: serverTimestamp(),
  };
}

export async function saveProject(item: ProjectItem) {
  const id = safeId(item.id);
  const path = `projects/${id}`;
  try {
    await setDoc(doc(db, 'projects', id), projectPayload(item));
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteProject(id: string) {
  const cleanId = safeId(id);
  try {
    await deleteDoc(doc(db, 'projects', cleanId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `projects/${cleanId}`);
  }
}

function studioItemPayload(item: StudioItem, orderOverride?: number) {
  return {
    titleEn: item.titleEn.slice(0, 160),
    titleAr: item.titleAr.slice(0, 160),
    category: item.category,
    mediaType: item.mediaType,
    mediaUrl: (() => {
      const raw = (item.mediaUrl || '').trim();
      if (!raw) return '';
      if (item.mediaType === 'image') {
        const safeImg = isSafeImageSrc(raw);
        return safeImg.length <= 700000 ? safeImg : '';
      }
      if (item.mediaType === 'video') {
        return safeHref(raw).slice(0, 500);
      }
      return '';
    })(),
    captionEn: (item.captionEn || '').slice(0, 1500),
    captionAr: (item.captionAr || '').slice(0, 1500),
    studyKey: (item.studyKey || '').slice(0, 80),
    featured: Boolean(item.featured),
    order: clampOrder(orderOverride ?? item.order),
    updatedAt: serverTimestamp(),
  };
}

export async function saveStudioItem(item: StudioItem) {
  const id = safeId(item.id);
  const path = `studioItems/${id}`;
  try {
    await setDoc(doc(db, 'studioItems', id), studioItemPayload(item));
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteStudioItem(id: string) {
  const cleanId = safeId(id);
  try {
    await deleteDoc(doc(db, 'studioItems', cleanId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `studioItems/${cleanId}`);
  }
}

function skillPayload(item: SkillItem, orderOverride?: number) {
  return {
    group: item.group,
    labelEn: item.labelEn.slice(0, 120),
    labelAr: item.labelAr.slice(0, 120),
    noteEn: (item.noteEn || '').slice(0, 400),
    noteAr: (item.noteAr || '').slice(0, 400),
    order: clampOrder(orderOverride ?? item.order),
    updatedAt: serverTimestamp(),
  };
}

export async function saveSkill(item: SkillItem) {
  const id = safeId(item.id);
  const path = `skills/${id}`;
  try {
    await setDoc(doc(db, 'skills', id), skillPayload(item));
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteSkill(id: string) {
  const cleanId = safeId(id);
  try {
    await deleteDoc(doc(db, 'skills', cleanId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `skills/${cleanId}`);
  }
}

function socialLinkPayload(item: SocialLink, orderOverride?: number) {
  return {
    platform: item.platform.slice(0, 60),
    labelEn: item.labelEn.slice(0, 80),
    labelAr: item.labelAr.slice(0, 80),
    url: safeHref(item.url, true).slice(0, 400),
    handle: (item.handle || '').slice(0, 120),
    visible: Boolean(item.visible),
    order: clampOrder(orderOverride ?? item.order),
    updatedAt: serverTimestamp(),
  };
}

export async function saveSocialLink(item: SocialLink) {
  const id = safeId(item.id);
  const path = `socialLinks/${id}`;
  try {
    await setDoc(doc(db, 'socialLinks', id), socialLinkPayload(item));
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

async function commitOrderedBatch<T extends { id: string }>(
  collectionName: string,
  items: T[],
  buildPayload: (item: T, nextOrder: number) => Record<string, unknown>
) {
  try {
    const batch = writeBatch(db);
    items.forEach((item, index) => {
      const id = safeId(item.id);
      batch.set(doc(db, collectionName, id), buildPayload(item, index + 1));
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, collectionName);
  }
}

export async function reorderExperiences(items: ExperienceItem[]) {
  await commitOrderedBatch('experiences', items, experiencePayload);
}

export async function reorderProjects(items: ProjectItem[]) {
  await commitOrderedBatch('projects', items, projectPayload);
}

export async function reorderStudioItems(items: StudioItem[]) {
  await commitOrderedBatch('studioItems', items, studioItemPayload);
}

export async function reorderSkills(items: SkillItem[]) {
  await commitOrderedBatch('skills', items, skillPayload);
}

export async function reorderSocialLinks(items: SocialLink[]) {
  await commitOrderedBatch('socialLinks', items, socialLinkPayload);
}

export async function deleteSocialLink(id: string) {
  const cleanId = safeId(id);
  try {
    await deleteDoc(doc(db, 'socialLinks', cleanId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `socialLinks/${cleanId}`);
  }
}

export async function submitContactMessage(payload: {
  senderName: string;
  senderEmail: string;
  subject: string;
  body: string;
}) {
  const id = `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const path = `messages/${id}`;
  try {
    await setDoc(doc(db, 'messages', id), {
      senderName: payload.senderName.trim().slice(0, 120),
      senderEmail: payload.senderEmail.trim().slice(0, 160),
      subject: payload.subject.trim().slice(0, 200),
      body: payload.body.trim().slice(0, 3000),
      status: 'unread',
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchContactMessages(): Promise<ContactMessage[]> {
  const path = 'messages';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        senderName: String(data.senderName || ''),
        senderEmail: String(data.senderEmail || ''),
        subject: String(data.subject || ''),
        body: String(data.body || ''),
        status: (data.status || 'unread') as 'unread' | 'read' | 'archived',
        createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : null,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateMessageStatus(id: string, status: 'unread' | 'read' | 'archived') {
  const cleanId = safeId(id);
  try {
    await updateDoc(doc(db, 'messages', cleanId), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `messages/${cleanId}`);
  }
}

export async function deleteContactMessage(id: string) {
  const cleanId = safeId(id);
  try {
    await deleteDoc(doc(db, 'messages', cleanId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `messages/${cleanId}`);
  }
}

function detectDeviceType(): AnalyticsDevice {
  const width = window.innerWidth || 1200;
  if (width < 768) return 'mobile';
  if (width < 1024) return 'tablet';
  return 'desktop';
}

function safeReferrerHost(): string {
  try {
    const raw = document.referrer;
    if (!raw) return 'direct';
    const parsed = new URL(raw);
    const host = parsed.hostname.replace(/^www\./i, '').toLowerCase();
    if (!host || host === window.location.hostname.replace(/^www\./i, '').toLowerCase()) {
      return 'direct';
    }
    const cleaned = host.replace(/[^a-z0-9.-]/g, '').slice(0, 80);
    return cleaned || 'direct';
  } catch {
    return 'direct';
  }
}

function safeAnalyticsPath(rawPath: string): string {
  const normalized = (rawPath || '/').replace(/^\/+|\/+$/g, '');
  const candidate = normalized ? `/${normalized}` : '/';
  const cleaned = candidate.replace(/[^a-zA-Z0-9_\-/]/g, '-').slice(0, 120);
  return cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
}

export async function recordPageView(rawPath: string, lang: Language): Promise<void> {
  try {
    if (typeof window === 'undefined' || typeof navigator === 'undefined') return;
    if (navigator.webdriver) return;
    if (/bot|crawler|spider|lighthouse|preview/i.test(navigator.userAgent || '')) return;

    const path = safeAnalyticsPath(rawPath);
    if (path === '/admin' || path.startsWith('/admin/')) return;

    const now = new Date();
    const day = `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, '0')}-${String(
      now.getUTCDate()
    ).padStart(2, '0')}`;

    let isNewSession = true;
    try {
      const sessionKey = 'aziz_va_session';
      const seenPathsKey = 'aziz_va_paths';
      if (window.sessionStorage.getItem(sessionKey) === '1') {
        isNewSession = false;
      } else {
        window.sessionStorage.setItem(sessionKey, '1');
      }
      const seenRaw = window.sessionStorage.getItem(seenPathsKey) || '';
      const seenSet = new Set(seenRaw.split(',').filter(Boolean));
      const dedupeKey = `${day}:${path}`;
      if (seenSet.has(dedupeKey)) return;
      seenSet.add(dedupeKey);
      window.sessionStorage.setItem(seenPathsKey, Array.from(seenSet).slice(-40).join(','));
    } catch {
      // sessionStorage unavailable; still record safely without cookies
    }

    const id = `hit-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    await setDoc(doc(db, 'analyticsHits', id), {
      day,
      path,
      device: detectDeviceType(),
      lang,
      referrer: safeReferrerHost(),
      isNewSession,
      createdAt: serverTimestamp(),
    });
  } catch {
    // Analytics must never interrupt the visitor experience
  }
}

export async function fetchAnalyticsHits(maxItems = 500): Promise<AnalyticsHit[]> {
  const path = 'analyticsHits';
  try {
    const q = query(
      collection(db, path),
      orderBy('createdAt', 'desc'),
      limit(Math.min(500, Math.max(1, maxItems)))
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        day: String(data.day || ''),
        path: String(data.path || '/'),
        device: (data.device === 'mobile' || data.device === 'tablet'
          ? data.device
          : 'desktop') as AnalyticsDevice,
        lang: (data.lang === 'ar' ? 'ar' : 'en') as Language,
        referrer: String(data.referrer || 'direct'),
        isNewSession: Boolean(data.isNewSession),
        createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : null,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function deleteAnalyticsHitsBatch(ids: string[]): Promise<void> {
  if (ids.length === 0) return;
  try {
    const batch = writeBatch(db);
    ids.slice(0, 400).forEach((id) => {
      batch.delete(doc(db, 'analyticsHits', safeId(id)));
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, 'analyticsHits');
  }
}

export async function seedBaselineToFirestore() {
  await saveSiteProfile(DEFAULT_PORTFOLIO_DATA.profile);
  await Promise.all([
    ...DEFAULT_PORTFOLIO_DATA.experiences.map((item) => saveExperience(item)),
    ...DEFAULT_PORTFOLIO_DATA.projects.map((item) => saveProject(item)),
    ...DEFAULT_PORTFOLIO_DATA.studioItems.map((item) => saveStudioItem(item)),
    ...DEFAULT_PORTFOLIO_DATA.skills.map((item) => saveSkill(item)),
    ...DEFAULT_PORTFOLIO_DATA.socialLinks.map((item) => saveSocialLink(item)),
  ]);
  await Promise.allSettled(LEGACY_REMOVED_PROJECT_IDS.map((id) => deleteProject(id)));
}
