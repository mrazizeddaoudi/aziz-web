import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  Globe,
  Laptop,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Tablet,
  Trash2,
  Users,
} from 'lucide-react';
import { AnalyticsHit, Language } from '../types/portfolio';

interface AnalyticsPanelProps {
  lang: Language;
  hits: AnalyticsHit[];
  loading: boolean;
  onRefresh: () => void;
  onClearAll: () => Promise<void>;
}

type RangeKey = '7d' | '30d' | 'all';

function friendlyPathLabel(path: string, isRtl: boolean): string {
  const labels: Record<string, { ar: string; en: string }> = {
    '/': { ar: 'الرئيسية', en: 'Home' },
    '/about': { ar: 'من أنا', en: 'About' },
    '/journey': { ar: 'المسيرة', en: 'Journey' },
    '/digital': { ar: 'العالم الرقمي', en: 'Digital World' },
    '/projects': { ar: 'المشاريع', en: 'Projects' },
    '/projects/shubuhat': { ar: 'شُبُهات', en: 'Shubuhat' },
    '/projects/rihlat-al-khulud': { ar: 'كتاب رحلة الخلود', en: 'Rihlat Al-Khulud' },
    '/projects/semdes': { ar: 'Semdes', en: 'Semdes' },
    '/studio': { ar: 'الاستوديو', en: 'Studio' },
    '/skills': { ar: 'المهارات', en: 'Skills' },
    '/vision': { ar: 'الرؤية', en: 'Vision' },
    '/contact': { ar: 'تواصل', en: 'Contact' },
  };
  const found = labels[path];
  if (found) return isRtl ? found.ar : found.en;
  return path;
}

function getDayOffsetString(daysAgo: number): string {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - daysAgo);
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(
    d.getUTCDate()
  ).padStart(2, '0')}`;
}

export const AnalyticsPanel: React.FC<AnalyticsPanelProps> = ({
  lang,
  hits,
  loading,
  onRefresh,
  onClearAll,
}) => {
  const isRtl = lang === 'ar';
  const [range, setRange] = useState<RangeKey>('30d');
  const [clearing, setClearing] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  const filteredHits = useMemo(() => {
    if (range === 'all') return hits;
    const cutoff = getDayOffsetString(range === '7d' ? 6 : 29);
    return hits.filter((h) => h.day >= cutoff);
  }, [hits, range]);

  const stats = useMemo(() => {
    const totalViews = filteredHits.length;
    const uniqueVisits = filteredHits.filter((h) => h.isNewSession).length;

    const byPage = new Map<string, number>();
    const byReferrer = new Map<string, number>();
    const byDay = new Map<string, number>();
    let mobile = 0;
    let desktop = 0;
    let tablet = 0;
    let arCount = 0;
    let enCount = 0;

    for (const hit of filteredHits) {
      byPage.set(hit.path, (byPage.get(hit.path) || 0) + 1);
      byReferrer.set(hit.referrer || 'direct', (byReferrer.get(hit.referrer || 'direct') || 0) + 1);
      byDay.set(hit.day, (byDay.get(hit.day) || 0) + 1);
      if (hit.device === 'mobile') mobile += 1;
      else if (hit.device === 'tablet') tablet += 1;
      else desktop += 1;
      if (hit.lang === 'ar') arCount += 1;
      else enCount += 1;
    }

    const topPages = Array.from(byPage.entries())
      .map(([path, count]) => ({ path, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);

    const topReferrers = Array.from(byReferrer.entries())
      .map(([host, count]) => ({ host, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);

    const seriesDays = range === '7d' ? 7 : 14;
    const dailySeries = Array.from({ length: seriesDays }, (_, idx) => {
      const day = getDayOffsetString(seriesDays - 1 - idx);
      return { day, count: byDay.get(day) || 0 };
    });
    const maxDaily = Math.max(1, ...dailySeries.map((d) => d.count));

    return {
      totalViews,
      uniqueVisits,
      topPage: topPages[0] || null,
      mobilePct: totalViews > 0 ? Math.round((mobile / totalViews) * 100) : 0,
      devices: { mobile, desktop, tablet },
      langs: { ar: arCount, en: enCount },
      topPages,
      topReferrers,
      dailySeries,
      maxDaily,
    };
  }, [filteredHits, range]);

  const handleClear = async () => {
    setClearing(true);
    try {
      await onClearAll();
      setConfirmClear(false);
    } finally {
      setClearing(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#FAF7F1] border border-[#123C32]/12 p-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[#123C32]">
            <BarChart3 size={18} className="text-[#B99A62]" />
            <h2 className="font-editorial text-2xl">
              {isRtl ? 'إحصائيات الزيارات الداخلية' : 'Internal Web Analytics'}
            </h2>
          </div>
          <p className="flex items-center gap-1.5 text-xs text-[#777B78]">
            <ShieldCheck size={13} className="text-[#123C32]" />
            <span>
              {isRtl
                ? 'قياس خفيف بدون ملفات تعريف ارتباط أو تخزين بيانات شخصية.'
                : 'Lightweight, cookieless analytics with zero personal data stored.'}
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { key: '7d', label: isRtl ? '7 أيام' : '7 days' },
              { key: '30d', label: isRtl ? '30 يوماً' : '30 days' },
              { key: 'all', label: isRtl ? 'الكل' : 'All' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => setRange(opt.key)}
              className={`px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                range === opt.key
                  ? 'bg-[#123C32] text-[#F5F0E6] border-[#123C32]'
                  : 'bg-[#F5F0E6] text-[#4A504C] border-[#123C32]/15 hover:border-[#B99A62]'
              }`}
            >
              {opt.label}
            </button>
          ))}

          <button
            type="button"
            disabled={loading}
            onClick={onRefresh}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[#123C32]/20 bg-[#FAF7F1] text-[#123C32] hover:border-[#B99A62] disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
            <span>{isRtl ? 'تحديث' : 'Refresh'}</span>
          </button>

          {hits.length > 0 && !confirmClear && (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs text-red-700 border border-red-200 bg-red-50 hover:bg-red-100 cursor-pointer"
            >
              <Trash2 size={13} />
              <span>{isRtl ? 'مسح السجل' : 'Reset'}</span>
            </button>
          )}

          {confirmClear && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={clearing}
                onClick={() => void handleClear()}
                className="px-3 py-2 text-xs bg-red-700 text-white hover:bg-red-800 disabled:opacity-50 cursor-pointer"
              >
                {clearing
                  ? isRtl
                    ? 'جارٍ المسح...'
                    : 'Clearing...'
                  : isRtl
                  ? 'تأكيد المسح'
                  : 'Confirm'}
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="px-3 py-2 text-xs border border-[#123C32]/20 text-[#525754] cursor-pointer"
              >
                {isRtl ? 'إلغاء' : 'Cancel'}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#FAF7F1] border border-[#123C32]/12 p-6">
          <div className="flex items-center justify-between text-[#777B78] text-xs mb-3">
            <span>{isRtl ? 'إجمالي المشاهدات' : 'Total Pageviews'}</span>
            <BarChart3 size={15} className="text-[#B99A62]" />
          </div>
          <p className="font-editorial text-4xl text-[#123C32] tabular-nums">
            {stats.totalViews}
          </p>
        </div>

        <div className="bg-[#FAF7F1] border border-[#123C32]/12 p-6">
          <div className="flex items-center justify-between text-[#777B78] text-xs mb-3">
            <span>{isRtl ? 'الزيارات الفريدة' : 'Unique Visits'}</span>
            <Users size={15} className="text-[#B99A62]" />
          </div>
          <p className="font-editorial text-4xl text-[#123C32] tabular-nums">
            {stats.uniqueVisits}
          </p>
        </div>

        <div className="bg-[#FAF7F1] border border-[#123C32]/12 p-6">
          <div className="flex items-center justify-between text-[#777B78] text-xs mb-3">
            <span>{isRtl ? 'الصفحة الأكثر زيارة' : 'Top Page'}</span>
            <Globe size={15} className="text-[#B99A62]" />
          </div>
          <p className="font-editorial text-2xl text-[#123C32] truncate">
            {stats.topPage ? friendlyPathLabel(stats.topPage.path, isRtl) : '—'}
          </p>
          {stats.topPage && (
            <p className="text-xs text-[#777B78] mt-1 font-tabular">
              {stats.topPage.count} {isRtl ? 'مشاهدة' : 'views'}
            </p>
          )}
        </div>

        <div className="bg-[#FAF7F1] border border-[#123C32]/12 p-6">
          <div className="flex items-center justify-between text-[#777B78] text-xs mb-3">
            <span>{isRtl ? 'زوار الهاتف' : 'Mobile Share'}</span>
            <Smartphone size={15} className="text-[#B99A62]" />
          </div>
          <p className="font-editorial text-4xl text-[#123C32] tabular-nums">
            {stats.mobilePct}%
          </p>
        </div>
      </div>

      {/* Daily Trend Bar Chart */}
      <div className="bg-[#FAF7F1] border border-[#123C32]/12 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-editorial text-xl text-[#123C32]">
            {isRtl
              ? range === '7d'
                ? 'المشاهدات خلال آخر 7 أيام'
                : 'المشاهدات خلال آخر 14 يوماً'
              : range === '7d'
              ? 'Pageviews — Last 7 Days'
              : 'Pageviews — Last 14 Days'}
          </h3>
          <span className="text-xs text-[#777B78] font-tabular">
            {isRtl ? 'الحد الأقصى:' : 'Peak:'} {stats.maxDaily}
          </span>
        </div>

        <div className="h-44 flex items-end gap-2 sm:gap-3 pt-4 border-b border-[#123C32]/12">
          {stats.dailySeries.map((entry) => {
            const pct = entry.count === 0 ? 3 : Math.max(8, Math.round((entry.count / stats.maxDaily) * 100));
            return (
              <div
                key={entry.day}
                className="flex-1 h-full flex flex-col justify-end items-center gap-1.5 group"
                title={`${entry.day}: ${entry.count}`}
              >
                <span className="text-[10px] font-tabular text-[#123C32] opacity-0 group-hover:opacity-100 transition-opacity">
                  {entry.count}
                </span>
                <div
                  className={`w-full transition-all duration-300 ${
                    entry.count > 0
                      ? 'bg-[#123C32] group-hover:bg-[#B99A62]'
                      : 'bg-[#123C32]/10'
                  }`}
                  style={{ height: `${pct}%` }}
                />
              </div>
            );
          })}
        </div>
        <div className="flex items-center justify-between mt-2 text-[10px] font-tabular text-[#777B78]" dir="ltr">
          <span>{stats.dailySeries[0]?.day}</span>
          <span>{stats.dailySeries[stats.dailySeries.length - 1]?.day}</span>
        </div>
      </div>

      {/* Empty State or Detailed Breakdowns */}
      {stats.totalViews === 0 ? (
        <div className="bg-[#FAF7F1] border border-[#123C32]/12 p-10 text-center space-y-2">
          <BarChart3 size={28} className="text-[#B99A62] mx-auto" />
          <p className="text-sm text-[#123C32] font-medium">
            {loading
              ? isRtl
                ? 'جارٍ تحميل الإحصائيات...'
                : 'Loading analytics...'
              : isRtl
              ? 'لا توجد زيارات مسجلة في هذه الفترة بعد.'
              : 'No pageviews recorded in this period yet.'}
          </p>
          <p className="text-xs text-[#777B78]">
            {isRtl
              ? 'تُحسب تلقائياً زيارات جميع الصفحات العامة (مع استبعاد لوحة الإدارة).'
              : 'Visits to all public pages are recorded automatically (excluding Admin).'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Top Pages */}
          <div className="lg:col-span-6 bg-[#FAF7F1] border border-[#123C32]/12 p-6 space-y-4">
            <h3 className="font-editorial text-xl text-[#123C32]">
              {isRtl ? 'أكثر الصفحات زيارة' : 'Top Pages'}
            </h3>
            <div className="space-y-3">
              {stats.topPages.map((row) => {
                const share = Math.round((row.count / stats.totalViews) * 100);
                return (
                  <div key={row.path} className="space-y-1">
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <div className="min-w-0 truncate">
                        <span className="font-medium text-[#123C32]">
                          {friendlyPathLabel(row.path, isRtl)}
                        </span>
                        <span dir="ltr" className="text-[11px] text-[#777B78] ms-2">
                          {row.path}
                        </span>
                      </div>
                      <span className="font-tabular text-xs text-[#123C32] shrink-0">
                        {row.count} ({share}%)
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-[#123C32]/8 overflow-hidden">
                      <div className="h-full bg-[#B99A62]" style={{ width: `${share}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sources + Devices + Languages */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-[#FAF7F1] border border-[#123C32]/12 p-6 space-y-4">
              <h3 className="font-editorial text-xl text-[#123C32]">
                {isRtl ? 'مصادر الزيارات' : 'Referrers'}
              </h3>
              <div className="space-y-2.5">
                {stats.topReferrers.map((ref) => {
                  const share = Math.round((ref.count / stats.totalViews) * 100);
                  return (
                    <div
                      key={ref.host}
                      className="flex items-center justify-between text-sm border-b border-[#123C32]/8 pb-2 last:border-b-0 last:pb-0"
                    >
                      <span dir={ref.host === 'direct' ? undefined : 'ltr'} className="text-[#123C32]">
                        {ref.host === 'direct'
                          ? isRtl
                            ? 'دخول مباشر'
                            : 'Direct'
                          : ref.host}
                      </span>
                      <span className="font-tabular text-xs text-[#777B78]">
                        {ref.count} · {share}%
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#FAF7F1] border border-[#123C32]/12 p-5 space-y-3">
                <h3 className="text-xs tracking-[0.14em] text-[#937A4B] uppercase">
                  {isRtl ? 'الأجهزة' : 'Devices'}
                </h3>
                <div className="space-y-2 text-xs text-[#123C32]">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5">
                      <Smartphone size={13} />
                      {isRtl ? 'هاتف' : 'Mobile'}
                    </span>
                    <span className="font-tabular">{stats.devices.mobile}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5">
                      <Laptop size={13} />
                      {isRtl ? 'حاسوب' : 'Desktop'}
                    </span>
                    <span className="font-tabular">{stats.devices.desktop}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5">
                      <Tablet size={13} />
                      {isRtl ? 'لوحي' : 'Tablet'}
                    </span>
                    <span className="font-tabular">{stats.devices.tablet}</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#FAF7F1] border border-[#123C32]/12 p-5 space-y-3">
                <h3 className="text-xs tracking-[0.14em] text-[#937A4B] uppercase">
                  {isRtl ? 'اللغة' : 'Language'}
                </h3>
                <div className="space-y-2 text-xs text-[#123C32]">
                  <div className="flex items-center justify-between">
                    <span>{isRtl ? 'العربية' : 'Arabic'}</span>
                    <span className="font-tabular">
                      {stats.langs.ar} (
                      {Math.round((stats.langs.ar / stats.totalViews) * 100)}%)
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>English</span>
                    <span className="font-tabular">
                      {stats.langs.en} (
                      {Math.round((stats.langs.en / stats.totalViews) * 100)}%)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Subtle Cloudflare Web Analytics tip */}
      <p className="text-xs text-[#777B78] border-t border-[#123C32]/12 pt-4 leading-relaxed">
        {isRtl
          ? 'تُعرض هنا آخر 500 زيارة مسجلة مباشرة في قاعدة البيانات بدون استخدام كوكيز. وإذا أردت لاحقاً إحصائيات الدول وسرعة التحميل على مستوى الخادم، يمكنك ربط النطاق مجاناً بخدمة Cloudflare Web Analytics.'
          : 'Shows up to the latest 500 cookieless pageviews stored directly in your database. For edge-level country and speed metrics, you can optionally link your domain with free Cloudflare Web Analytics.'}
      </p>
    </div>
  );
};
