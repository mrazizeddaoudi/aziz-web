import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, ExternalLink } from 'lucide-react';
import { Language, PageRoute, PortfolioData } from '../types/portfolio';
import { getTranslations } from '../data/translations';
import { safeHref, submitContactMessage } from '../lib/firebase';
import { MoroccanStarIcon } from '../components/MoroccanMotifs';

interface ContactPageProps {
  lang: Language;
  data: PortfolioData;
  onNavigate: (route: PageRoute) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ lang, data, onNavigate }) => {
  const t = getTranslations(lang);
  const isRtl = lang === 'ar';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const confirmedSocials = data.socialLinks
    .filter((s) => s.visible && Boolean(safeHref(s.url, true)))
    .map((s) => ({ ...s, href: safeHref(s.url, true) }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (
      name.trim().length < 2 ||
      !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim()) ||
      subject.trim().length < 2 ||
      body.trim().length < 10
    ) {
      setError(t.contact.errorText);
      return;
    }

    setSubmitting(true);
    try {
      await submitContactMessage({
        senderName: name,
        senderEmail: email,
        subject,
        body,
      });
      setSent(true);
      setName('');
      setEmail('');
      setSubject('');
      setBody('');
    } catch {
      setError(t.contact.errorText);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F5F0E6] pt-28 pb-24 min-h-screen">
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
        <div className="flex items-center gap-2 text-xs text-[#777B78] mb-10">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-[#123C32] cursor-pointer"
          >
            {t.nav.home}
          </button>
          <span>/</span>
          <span className="text-[#123C32]">{t.contact.breadcrumb}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* Left info */}
          <div className="lg:col-span-5">
            <p className="flex items-center gap-2 text-xs tracking-[0.2em] text-[#937A4B] uppercase mb-3">
              <MoroccanStarIcon size={12} />
              <span>{t.contact.kicker}</span>
            </p>
            <h1 className="font-editorial text-[clamp(2.4rem,4.4vw,3.7rem)] leading-[1.08] text-[#123C32]">
              {t.contact.title}
            </h1>
            <p className="mt-5 text-base text-[#525754] leading-relaxed">
              {t.contact.subtitle}
            </p>

            <div className="mt-12 pt-8 border-t border-[#123C32]/15">
              <h2 className="text-xs tracking-[0.16em] text-[#937A4B] uppercase mb-5">
                {t.contact.socialsTitle}
              </h2>
              {confirmedSocials.length === 0 ? (
                <p className="text-sm text-[#777B78] leading-relaxed">
                  {t.contact.noSocialsNote}
                </p>
              ) : (
                <div className="space-y-3">
                  {confirmedSocials.map((s) => {
                    const isMailto = s.href.startsWith('mailto:');
                    return (
                      <a
                        key={s.id}
                        href={s.href}
                        target={isMailto ? undefined : '_blank'}
                        rel={isMailto ? undefined : 'noopener noreferrer'}
                        className="flex items-center justify-between py-2.5 border-b border-[#123C32]/10 text-sm text-[#123C32] hover:text-[#937A4B] transition-colors"
                      >
                        <span>
                          {isRtl ? s.labelAr : s.labelEn}
                          {s.handle ? ` · ${s.handle}` : ''}
                        </span>
                        <ExternalLink size={14} />
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 bg-[#FAF7F1] border border-[#123C32]/15 p-8 sm:p-10"
          >
            {sent ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2 size={40} className="text-[#123C32] mx-auto" />
                <h2 className="font-editorial text-3xl text-[#123C32]">
                  {t.contact.successTitle}
                </h2>
                <p className="text-sm text-[#525754] max-w-md mx-auto">
                  {t.contact.successText}
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-4 px-6 py-2.5 text-sm border border-[#123C32]/30 text-[#123C32] hover:bg-[#123C32] hover:text-[#F5F0E6] transition-colors cursor-pointer"
                >
                  {t.contact.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#123C32] mb-2"
                    >
                      {t.contact.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      maxLength={120}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.contact.namePlaceholder}
                      className="w-full bg-[#F5F0E6] border border-[#123C32]/20 px-4 py-3 text-sm text-[#191D1B] focus:border-[#B99A62] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#123C32] mb-2"
                    >
                      {t.contact.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      maxLength={160}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.contact.emailPlaceholder}
                      className="w-full bg-[#F5F0E6] border border-[#123C32]/20 px-4 py-3 text-sm text-[#191D1B] focus:border-[#B99A62] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-[#123C32] mb-2"
                  >
                    {t.contact.subjectLabel}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    maxLength={200}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={t.contact.subjectPlaceholder}
                    className="w-full bg-[#F5F0E6] border border-[#123C32]/20 px-4 py-3 text-sm text-[#191D1B] focus:border-[#B99A62] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-body"
                    className="block text-xs font-medium text-[#123C32] mb-2"
                  >
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    id="contact-body"
                    required
                    rows={5}
                    maxLength={3000}
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder={t.contact.messagePlaceholder}
                    className="w-full bg-[#F5F0E6] border border-[#123C32]/20 px-4 py-3 text-sm text-[#191D1B] focus:border-[#B99A62] focus:outline-none resize-y"
                  />
                </div>

                {error && <p className="text-xs text-red-700">{error}</p>}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2.5 bg-[#123C32] px-8 py-3.5 text-sm font-medium text-[#F5F0E6] hover:bg-[#1B5245] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  <Send size={15} />
                  <span>{submitting ? t.contact.sendingBtn : t.contact.sendBtn}</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};
