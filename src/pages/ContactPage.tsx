import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, ExternalLink, MessageCircle, Mail } from 'lucide-react';
import { Language, PageRoute, PortfolioData } from '../types/portfolio';
import { getTranslations } from '../data/translations';
import { safeHref, submitContactMessage } from '../lib/firebase';
import { MoroccanStarIcon } from '../components/MoroccanMotifs';
import { InternalLink } from '../components/InternalLink';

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
  const [saveFailed, setSaveFailed] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [lastSubmitted, setLastSubmitted] = useState<{
    name: string;
    email: string;
    subject: string;
    body: string;
  } | null>(null);

  const whatsappLink = data.socialLinks.find(
    (s) => s.platform.toLowerCase() === 'whatsapp' && s.visible && Boolean(safeHref(s.url))
  );
  const emailLink = data.socialLinks.find(
    (s) => s.platform.toLowerCase() === 'email' && s.visible && Boolean(safeHref(s.url, true))
  );

  const whatsappHref = safeHref(whatsappLink?.url) || 'https://wa.me/212650136140';
  const whatsappDisplay = whatsappLink?.handle || '+212 650 136 140';
  const emailHref = safeHref(emailLink?.url, true) || 'mailto:Mr.azizeddaoudi@gmail.com';
  const emailDisplay = emailLink?.handle || 'Mr.azizeddaoudi@gmail.com';

  const rawWhatsappDigits =
    whatsappHref.match(/wa\.me\/(\d+)/i)?.[1] || whatsappDisplay.replace(/\D/g, '');
  const whatsappDigits = /^\d{7,15}$/.test(rawWhatsappDigits)
    ? rawWhatsappDigits
    : '212650136140';
  const rawRecipientEmail = emailHref.replace(/^mailto:/i, '').split('?')[0].trim();
  const recipientEmail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(rawRecipientEmail)
    ? rawRecipientEmail
    : 'Mr.azizeddaoudi@gmail.com';

  const buildFormattedMessage = (payload: {
    name: string;
    email: string;
    subject: string;
    body: string;
  }) => {
    const lines = isRtl
      ? [
          'السلام عليكم، رسالة جديدة من موقعك:',
          payload.name.trim() ? `الاسم: ${payload.name.trim()}` : '',
          payload.email.trim() ? `البريد: ${payload.email.trim()}` : '',
          payload.subject.trim() ? `الموضوع: ${payload.subject.trim()}` : '',
          payload.body.trim() ? `\nالرسالة:\n${payload.body.trim()}` : '',
        ]
      : [
          'Hello, new message from your website:',
          payload.name.trim() ? `Name: ${payload.name.trim()}` : '',
          payload.email.trim() ? `Email: ${payload.email.trim()}` : '',
          payload.subject.trim() ? `Subject: ${payload.subject.trim()}` : '',
          payload.body.trim() ? `\nMessage:\n${payload.body.trim()}` : '',
        ];
    return lines.filter(Boolean).join('\n');
  };

  const buildWhatsAppSendUrl = (payload: {
    name: string;
    email: string;
    subject: string;
    body: string;
  }) => {
    const hasContent =
      payload.name.trim() || payload.subject.trim() || payload.body.trim();
    if (!hasContent) return `https://wa.me/${whatsappDigits}`;
    const text = buildFormattedMessage(payload).slice(0, 1800);
    return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(text)}`;
  };

  const buildEmailSendUrl = (payload: {
    name: string;
    email: string;
    subject: string;
    body: string;
  }) => {
    const mailSubject = payload.subject.trim()
      ? payload.subject.trim()
      : isRtl
      ? 'رسالة جديدة من الموقع'
      : 'New message from website';
    const mailBody = buildFormattedMessage(payload).slice(0, 1800);
    return `mailto:${recipientEmail}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;
  };

  const otherSocials = data.socialLinks
    .filter((s) => {
      const p = s.platform.toLowerCase();
      return p !== 'whatsapp' && p !== 'email' && s.visible && Boolean(safeHref(s.url, true));
    })
    .map((s) => ({ ...s, href: safeHref(s.url, true) }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSaveFailed(false);

    // Silent honeypot drop for automated spam bots
    if (honeypot.trim().length > 0) {
      setSent(true);
      return;
    }

    // Light client-side cooldown (30s) to prevent accidental double-sends or spam floods
    try {
      const lastTs = Number(window.sessionStorage.getItem('aziz_contact_last_sent') || '0');
      if (lastTs > 0 && Date.now() - lastTs < 30_000) {
        setError(
          isRtl
            ? 'يرجى الانتظار قليلاً قبل إرسال رسالة أخرى.'
            : 'Please wait a moment before sending another message.'
        );
        return;
      }
    } catch {
      // sessionStorage unavailable; continue safely
    }

    if (
      name.trim().length < 2 ||
      !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim()) ||
      subject.trim().length < 2 ||
      body.trim().length < 10
    ) {
      setError(t.contact.errorText);
      return;
    }

    const submittedPayload = {
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      body: body.trim(),
    };

    setSubmitting(true);
    try {
      await submitContactMessage({
        senderName: submittedPayload.name,
        senderEmail: submittedPayload.email,
        subject: submittedPayload.subject,
        body: submittedPayload.body,
      });
      try {
        window.sessionStorage.setItem('aziz_contact_last_sent', String(Date.now()));
      } catch {
        // ignore storage errors
      }
      setLastSubmitted(submittedPayload);
      setSent(true);
      setName('');
      setEmail('');
      setSubject('');
      setBody('');
    } catch {
      setSaveFailed(true);
      setError(t.contact.saveErrorFallback);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F5F0E6] pt-28 pb-24 min-h-screen">
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
        <div className="flex items-center gap-2 text-xs text-[#777B78] mb-10">
          <InternalLink
            route="home"
            onNavigate={onNavigate}
            className="hover:text-[#123C32] cursor-pointer"
          >
            {t.nav.home}
          </InternalLink>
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

            <div className="mt-10 space-y-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 bg-[#123C32] px-5 py-4 text-[#F5F0E6] border border-[#123C32] hover:bg-[#1B5245] hover:border-[#B99A62] transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#B99A62]/20 text-[#D4BA87]">
                    <MessageCircle size={19} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold">
                      {isRtl ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}
                    </p>
                    <p dir="ltr" className="text-xs text-[#D4BA87] font-tabular text-start mt-0.5">
                      {whatsappDisplay}
                    </p>
                  </div>
                </div>
                <ExternalLink size={15} className="text-[#D4BA87] shrink-0" />
              </a>

              <a
                href={emailHref}
                className="group flex items-center justify-between gap-4 bg-[#FAF7F1] px-5 py-4 text-[#123C32] border border-[#123C32]/18 hover:border-[#B99A62] transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#123C32]/8 text-[#123C32]">
                    <Mail size={19} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold">
                      {isRtl ? 'البريد الإلكتروني' : 'Email Directly'}
                    </p>
                    <p dir="ltr" className="text-xs text-[#525754] truncate text-start mt-0.5">
                      {emailDisplay}
                    </p>
                  </div>
                </div>
                <ExternalLink size={15} className="text-[#937A4B] shrink-0" />
              </a>
            </div>

            {otherSocials.length > 0 && (
              <div className="mt-10 pt-8 border-t border-[#123C32]/15">
                <h2 className="text-xs tracking-[0.16em] text-[#937A4B] uppercase mb-5">
                  {t.contact.socialsTitle}
                </h2>
                <div className="space-y-3">
                  {otherSocials.map((s) => {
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
              </div>
            )}
          </div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 bg-[#FAF7F1] border border-[#123C32]/15 p-8 sm:p-10"
          >
            {sent ? (
              <div className="py-10 text-center space-y-5">
                <CheckCircle2 size={40} className="text-[#123C32] mx-auto" />
                <h2 className="font-editorial text-3xl text-[#123C32]">
                  {t.contact.successTitle}
                </h2>
                <p className="text-sm text-[#525754] max-w-md mx-auto">
                  {t.contact.successText}
                </p>

                {lastSubmitted && (
                  <div className="mt-6 pt-6 border-t border-[#123C32]/12 max-w-md mx-auto space-y-4">
                    <p className="text-xs text-[#525754] leading-relaxed">
                      {t.contact.instantNotifyHint}
                    </p>
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
                      <a
                        href={buildWhatsAppSendUrl(lastSubmitted)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 bg-[#123C32] px-5 py-3 text-sm font-medium text-[#F5F0E6] hover:bg-[#1B5245] transition-colors"
                      >
                        <MessageCircle size={16} className="text-[#D4BA87]" />
                        <span>{t.contact.sendCopyWhatsapp}</span>
                      </a>
                      <a
                        href={buildEmailSendUrl(lastSubmitted)}
                        className="inline-flex items-center justify-center gap-2 border border-[#123C32]/25 bg-[#F5F0E6] px-5 py-3 text-sm font-medium text-[#123C32] hover:border-[#B99A62] transition-colors"
                      >
                        <Mail size={16} className="text-[#937A4B]" />
                        <span>{t.contact.sendCopyEmail}</span>
                      </a>
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setLastSubmitted(null);
                  }}
                  className="mt-4 px-6 py-2.5 text-sm border border-[#123C32]/30 text-[#123C32] hover:bg-[#123C32] hover:text-[#F5F0E6] transition-colors cursor-pointer"
                >
                  {t.contact.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                {/* Hidden honeypot field against automated spam bots */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-company-website">Website</label>
                  <input
                    id="contact-company-website"
                    name="company_website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>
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

                {error && (
                  <div className="space-y-3 bg-red-50/80 border border-red-200 px-4 py-3">
                    <p className="text-xs text-red-700">{error}</p>
                    {saveFailed && (
                      <div className="flex flex-wrap gap-3 pt-1">
                        <a
                          href={buildWhatsAppSendUrl({ name, email, subject, body })}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#123C32] underline hover:text-[#937A4B]"
                        >
                          <MessageCircle size={13} />
                          <span>{t.contact.sendCopyWhatsapp}</span>
                        </a>
                        <a
                          href={buildEmailSendUrl({ name, email, subject, body })}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#123C32] underline hover:text-[#937A4B]"
                        >
                          <Mail size={13} />
                          <span>{t.contact.sendCopyEmail}</span>
                        </a>
                      </div>
                    )}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2.5 bg-[#123C32] px-8 py-3.5 text-sm font-medium text-[#F5F0E6] hover:bg-[#1B5245] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    <Send size={15} />
                    <span>{submitting ? t.contact.sendingBtn : t.contact.sendBtn}</span>
                  </button>

                  <a
                    href={buildWhatsAppSendUrl({ name, email, subject, body })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-[#123C32]/25 bg-[#F5F0E6] px-6 py-3.5 text-sm font-medium text-[#123C32] hover:border-[#B99A62] hover:text-[#937A4B] transition-colors"
                  >
                    <MessageCircle size={15} className="text-[#123C32]" />
                    <span>{t.contact.sendWhatsappDirectBtn}</span>
                  </a>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};
