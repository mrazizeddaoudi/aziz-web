import React from 'react';
import { Language, PageRoute } from '../types/portfolio';
import { getTranslations } from '../data/translations';
import { AzizLogo } from '../components/AzizLogo';

interface NotFoundPageProps {
  lang: Language;
  onNavigate: (route: PageRoute) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ lang, onNavigate }) => {
  const t = getTranslations(lang);
  return (
    <div className="min-h-[82vh] bg-[#F5F0E6] flex flex-col items-center justify-center px-6 py-24 text-center">
      <AzizLogo size={76} variant="dark" />
      <p className="font-tabular text-xs tracking-[0.25em] text-[#B99A62] mt-8">
        {t.notFound.code}
      </p>
      <h1 className="font-editorial text-3xl sm:text-5xl text-[#123C32] mt-3 max-w-xl">
        {t.notFound.title}
      </h1>
      <p className="mt-4 text-sm text-[#5E635F]">{t.notFound.subtitle}</p>
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className="mt-8 px-7 py-3 bg-[#123C32] text-[#F5F0E6] text-sm font-medium hover:bg-[#1B5245] transition-colors cursor-pointer"
      >
        {t.notFound.homeBtn}
      </button>
    </div>
  );
};
