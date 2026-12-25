import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { Language, PageRoute, PortfolioData, ProjectCategory, ProjectItem } from '../types/portfolio';
import { getTranslations } from '../data/translations';
import { MoroccanStarIcon, ProjectMockupVisual } from '../components/MoroccanMotifs';
import { safeHref } from '../lib/firebase';

interface ProjectsLabPageProps {
  lang: Language;
  data: PortfolioData;
  selectedSlug?: string | null;
  onSelectProject: (slug: string | null) => void;
  onNavigate: (route: PageRoute) => void;
}

export const ProjectsLabPage: React.FC<ProjectsLabPageProps> = ({
  lang,
  data,
  selectedSlug,
  onSelectProject,
  onNavigate,
}) => {
  const t = getTranslations(lang);
  const isRtl = lang === 'ar';
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');

  const activeProject: ProjectItem | undefined = useMemo(
    () => (selectedSlug ? data.projects.find((p) => p.slug === selectedSlug) : undefined),
    [data.projects, selectedSlug]
  );

  const filteredProjects = useMemo(
    () => (filter === 'all' ? data.projects : data.projects.filter((p) => p.category === filter)),
    [data.projects, filter]
  );

  const categories: ('all' | ProjectCategory)[] = [
    'all',
    'web',
    'ecommerce',
    'ai',
    'digital-products',
    'creative',
    'future-ideas',
  ];

  // Dynamic Project Detail View
  if (activeProject) {
    const confirmedUrl = safeHref(activeProject.url);
    return (
      <div className="bg-[#F5F0E6] pt-28 pb-24 min-h-screen">
        <div className="mx-auto max-w-[1120px] px-6 sm:px-10">
          <button
            type="button"
            onClick={() => onSelectProject(null)}
            className="inline-flex items-center gap-2 text-sm text-[#123C32] hover:text-[#937A4B] mb-10 cursor-pointer"
          >
            <BackIcon size={16} />
            <span>{t.projects.backToLab}</span>
          </button>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
          >
            <div className="lg:col-span-7">
              <div className="border border-[#123C32]/15 bg-[#FAF7F1] p-2">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  {activeProject.imageUrl ? (
                    <img
                      src={activeProject.imageUrl}
                      alt={activeProject.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <ProjectMockupVisual
                      mockupKey={activeProject.mockupKey}
                      name={activeProject.name}
                    />
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs tracking-[0.16em] text-[#937A4B] uppercase">
                  {isRtl ? activeProject.domainLabelAr : activeProject.domainLabelEn}
                </p>
                <h1 className="font-editorial text-4xl text-[#123C32] mt-2 leading-tight">
                  {activeProject.name}
                </h1>
              </div>

              <div className="border-y border-[#123C32]/12 py-4 flex items-center justify-between text-sm">
                <span className="text-[#777B78]">{t.projects.statusHeading}</span>
                <span className="font-semibold text-[#123C32]">
                  {t.projects.statusLabels[activeProject.status]}
                </span>
              </div>

              <p className="text-base text-[#2C3330] leading-relaxed">
                {isRtl ? activeProject.summaryAr : activeProject.summaryEn}
              </p>
              <p className="text-sm text-[#525754] leading-relaxed">
                {(isRtl ? activeProject.detailsAr : activeProject.detailsEn)
                  .replace(
                    /\s*Status can be updated from the Admin Dashboard once public launch is confirmed\.?/gi,
                    ''
                  )
                  .replace(
                    /\s*يمكن تحديث حالتها من لوحة الإدارة فور تأكيد الإطلاق الرسمي\.?/g,
                    ''
                  )}
              </p>

              {activeProject.techStack && activeProject.techStack.length > 0 && (
                <div className="pt-2">
                  <p className="text-xs tracking-[0.14em] text-[#777B78] uppercase mb-2">
                    {t.projects.focusHeading}
                  </p>
                  <p className="text-sm text-[#123C32]">
                    {activeProject.techStack.join(' · ')}
                  </p>
                </div>
              )}

              <div className="pt-4">
                {confirmedUrl ? (
                  <a
                    href={confirmedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#123C32] px-6 py-3 text-sm font-medium text-[#F5F0E6] hover:bg-[#1B5245] transition-colors"
                  >
                    <span>{t.projects.viewProject}</span>
                    <ExternalLink size={15} />
                  </a>
                ) : (
                  <p className="text-xs text-[#777B78] border border-[#123C32]/12 bg-[#FAF7F1] p-4">
                    {t.projects.urlNotice}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F5F0E6] pt-28 pb-24 min-h-screen">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-[#777B78] mb-10">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-[#123C32] cursor-pointer"
          >
            {t.nav.home}
          </button>
          <span>/</span>
          <span className="text-[#123C32]">{t.projects.breadcrumb}</span>
        </div>

        <div className="max-w-3xl mb-12">
          <p className="flex items-center gap-2 text-xs tracking-[0.2em] text-[#937A4B] uppercase mb-3">
            <MoroccanStarIcon size={12} />
            <span>{t.projects.kicker}</span>
          </p>
          <h1 className="font-editorial text-[clamp(2.4rem,4.6vw,3.9rem)] leading-[1.08] text-[#123C32]">
            {t.projects.title}
          </h1>
          <p className="mt-4 text-base text-[#525754] leading-relaxed">
            {t.projects.subtitle}
          </p>
        </div>

        {/* Category Filter Buttons (interactive tabs) */}
        <div className="flex flex-wrap gap-2 pb-10 mb-10 border-b border-[#123C32]/15">
          {categories.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#123C32] text-[#F5F0E6] border-[#123C32]'
                    : 'bg-[#FAF7F1] text-[#4A504C] border-[#123C32]/15 hover:border-[#B99A62] hover:text-[#123C32]'
                }`}
              >
                {t.projects.filters[cat]}
              </button>
            );
          })}
        </div>

        {filteredProjects.length === 0 ? (
          <div className="py-20 text-center border border-[#123C32]/12 bg-[#FAF7F1]">
            <p className="text-sm text-[#777B78]">{t.projects.emptyCategory}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, idx) => {
              const confirmedUrl = safeHref(project.url);
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.25) }}
                  className="group flex flex-col bg-[#FAF7F1] border border-[#123C32]/12 hover:border-[#B99A62] transition-colors overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project.slug)}
                    className="h-52 w-full overflow-hidden text-start cursor-pointer"
                  >
                    {project.imageUrl ? (
                      <img
                        src={project.imageUrl}
                        alt={project.name}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <ProjectMockupVisual mockupKey={project.mockupKey} name={project.name} />
                    )}
                  </button>

                  <div className="p-6 flex flex-1 flex-col">
                    <div className="flex items-center gap-2 text-xs text-[#777B78]">
                      <span>{isRtl ? project.domainLabelAr : project.domainLabelEn}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#937A4B] font-medium">
                        {t.projects.statusLabels[project.status]}
                      </span>
                    </div>

                    <h2 className="font-editorial text-2xl text-[#123C32] mt-2">
                      {project.name}
                    </h2>

                    <p className="mt-2.5 text-sm text-[#525754] leading-relaxed flex-1">
                      {isRtl ? project.summaryAr : project.summaryEn}
                    </p>

                    {project.techStack && project.techStack.length > 0 && (
                      <p className="mt-4 pt-3 border-t border-[#123C32]/10 text-xs text-[#777B78]">
                        {project.techStack.join(' · ')}
                      </p>
                    )}

                    <div className="mt-5 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project.slug)}
                        className="text-xs font-semibold tracking-wide text-[#123C32] border-b border-[#123C32]/35 pb-0.5 hover:border-[#B99A62] hover:text-[#937A4B] transition-colors cursor-pointer"
                      >
                        {t.projects.exploreConcept}
                      </button>

                      {confirmedUrl && (
                        <a
                          href={confirmedUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs text-[#937A4B] hover:text-[#123C32]"
                        >
                          <span>{t.projects.viewProject}</span>
                          <ExternalLink size={13} />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
