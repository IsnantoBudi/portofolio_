import React, { useState, useCallback } from 'react';
import * as m from 'motion/react-m';
import { AnimatePresence } from 'motion/react';
import { 
  Mail, 
  Linkedin, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  MapPin, 
  Github, 
  Copy, 
  Check, 
  ArrowUpRight 
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { RevealMask } from '../components/MotionGraphics';

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  [key: string]: string;
}

const SPRING_TAP = { type: 'spring', stiffness: 450, damping: 28 } as const;
const VIEWPORT_ONCE = { once: true, margin: '-40px' } as const;
const QUICK_EASE = [0.22, 1, 0.36, 1] as const;

export default function Contact() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = (e: React.MouseEvent, email: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(email).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = t('contact.err.name.req');
    } else if (formData.name.length < 3) {
      newErrors.name = t('contact.err.name.min');
    }

    if (!formData.email.trim()) {
      newErrors.email = t('contact.err.email.req');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t('contact.err.email.inv');
    }

    if (!formData.message.trim()) {
      newErrors.message = t('contact.err.msg.req');
    } else if (formData.message.length < 10) {
      newErrors.message = t('contact.err.msg.min');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
    if (errors[id]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    }
  }, [errors]);

  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      
      // Delay for perceived loading feedback
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const subject = encodeURIComponent(`Pesan dari ${formData.name} via Portofolio`);
      const body = encodeURIComponent(`Nama: ${formData.name}\nEmail: ${formData.email}\n\nPesan:\n${formData.message}`);
      window.location.href = `mailto:isnantobudi0@gmail.com?subject=${subject}&body=${body}`;

      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 5000);
    }
  };

  const contactLinks = [
    {
      icon: Mail,
      label: 'Email',
      value: 'isnantobudi0@gmail.com',
      href: 'mailto:isnantobudi0@gmail.com',
      accent: 'bg-on-surface text-background-main',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: '/in/isnanto-budi',
      href: 'https://www.linkedin.com/in/isnanto-budi/',
      accent: 'bg-brand-orange text-black',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/isnantobudi',
      href: 'https://github.com/isnantobudi',
      accent: 'bg-on-surface text-background-main',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-start">

        {/* Left Column */}
        <div className="lg:col-span-5 flex flex-col gap-10">

          {/* Heading */}
          <div>
            <m.div
              initial={{ opacity: 0, y: -8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.35, ease: QUICK_EASE }}
              className="inline-flex items-center gap-2 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-brand-orange" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-on-surface-variant">
                {t('contact.connect')}
              </span>
            </m.div>

            <h1 className="text-6xl md:text-8xl font-black text-brand-orange leading-[0.88] mb-6">
              <RevealMask>{t('contact.title1')}</RevealMask>
              <RevealMask delay={0.08}>{t('contact.title2')}</RevealMask>
            </h1>

            <m.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ delay: 0.12, duration: 0.4, ease: QUICK_EASE }}
              className="text-base text-on-surface-variant font-medium leading-relaxed max-w-sm"
            >
              {t('contact.subtitle')}
            </m.p>
          </div>

          {/* Location badge */}
          <m.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ delay: 0.15, duration: 0.4, ease: QUICK_EASE }}
            className="inline-flex items-center gap-3 bg-surface-default border border-outline rounded-full px-5 py-3 w-fit"
          >
            <MapPin className="w-4 h-4 text-brand-orange shrink-0" />
            <span className="text-xs font-bold text-on-surface uppercase tracking-wider">{t('contact.location')}</span>
          </m.div>

          {/* Contact links with tactile hover lift, one-click copy on email, and focus rings */}
          <div className="flex flex-col gap-3">
            {contactLinks.map((item, i) => (
              <m.div
                key={item.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ delay: 0.15 + i * 0.055, duration: 0.24, ease: QUICK_EASE }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.99 }}
                className="flex items-center gap-5 p-5 bg-surface-default rounded-2xl border border-outline hover:border-brand-orange group transition-colors duration-200 focus-within:ring-2 focus-within:ring-brand-orange"
              >
                <div className={`w-12 h-12 rounded-xl ${item.accent} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200`}>
                  <item.icon className="w-5 h-5" />
                </div>
                <a 
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="min-w-0 flex-1 focus:outline-none"
                >
                  <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-0.5">{item.label}</p>
                  <p className="text-sm font-bold text-on-surface truncate group-hover:text-brand-orange transition-colors">{item.value}</p>
                </a>
                {item.label === 'Email' ? (
                  <m.button
                    type="button"
                    whileTap={{ scale: 0.92 }}
                    onClick={(e) => handleCopyEmail(e, item.value)}
                    className="p-2.5 rounded-lg bg-surface-default border border-outline hover:border-brand-orange hover:text-brand-orange text-on-surface-variant transition-colors cursor-pointer"
                    title={copied ? "Copied!" : "Copy email address"}
                    aria-label="Copy email address"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {copied ? (
                        <m.span
                          key="copied"
                          initial={{ opacity: 0, scale: 0.7 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.7 }}
                          transition={{ duration: 0.15 }}
                          className="block"
                        >
                          <Check className="w-4 h-4 text-emerald-500" />
                        </m.span>
                      ) : (
                        <m.span
                          key="copy"
                          initial={{ opacity: 0, scale: 0.7 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.7 }}
                          transition={{ duration: 0.15 }}
                          className="block"
                        >
                          <Copy className="w-4 h-4" />
                        </m.span>
                      )}
                    </AnimatePresence>
                  </m.button>
                ) : (
                  <div className="text-on-surface-variant group-hover:text-brand-orange transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                )}
              </m.div>
            ))}
          </div>

          {/* Availability note */}
          <m.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ delay: 0.28 }}
            className="flex items-start gap-3 pt-2"
          >
            <span className="relative flex h-2 w-2 mt-1.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              <span className="font-bold text-on-surface">{t('contact.available1')}</span><br />
              {t('contact.available2')}
            </p>
          </m.div>
        </div>

        {/* Right Column: Form */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ delay: 0.1, duration: 0.45, ease: QUICK_EASE }}
          className="lg:col-span-7"
        >
          <div className="bg-surface-default border border-outline rounded-[32px] overflow-hidden shadow-sm">
            {/* Card header strip */}
            <div className="bg-on-surface px-10 py-6 flex items-center justify-between">
              <h2 className="text-xl font-black text-background-main uppercase tracking-widest">{t('contact.form.title')}</h2>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-background-main/20" />
                <div className="w-2 h-2 rounded-full bg-background-main/40" />
                <div className="w-2 h-2 rounded-full bg-brand-orange" />
              </div>
            </div>

            {/* Form body */}
            <form onSubmit={handleSubmit} className="p-8 md:p-10 flex flex-col gap-7">

              {/* Name + Email row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  id="name"
                  label={t('contact.form.name')}
                  placeholder={t('contact.form.namePlaceholder')}
                  type="text"
                  value={formData.name}
                  error={errors.name}
                  onChange={handleChange}
                />
                <FormField
                  id="email"
                  label={t('contact.form.email')}
                  placeholder={t('contact.form.emailPlaceholder')}
                  type="email"
                  value={formData.email}
                  error={errors.email}
                  onChange={handleChange}
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest" htmlFor="message">
                    {t('contact.form.msg')}
                  </label>
                  <AnimatePresence>
                    {errors.message && (
                      <m.span
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.15 }}
                        className="text-[9px] font-bold text-rose-500 uppercase flex items-center gap-1"
                      >
                        <AlertCircle className="w-3 h-3" /> {errors.message}
                      </m.span>
                    )}
                  </AnimatePresence>
                </div>
                <textarea
                  className={`w-full p-5 rounded-xl bg-background-main font-medium border-2 ${errors.message ? 'border-rose-400' : 'border-outline'} focus:border-brand-orange focus:outline-none resize-none transition-colors duration-200 text-sm text-on-surface placeholder:text-on-surface-variant/50`}
                  id="message"
                  placeholder={t('contact.form.msgPlaceholder')}
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                />
                <div className="flex justify-end">
                  <span className={`text-[10px] font-bold tracking-wide ${formData.message.length < 10 && formData.message.length > 0 ? 'text-rose-400' : 'text-on-surface-variant'}`}>
                    {formData.message.length} / {t('contact.form.min')}
                  </span>
                </div>
              </div>

              {/* Responsive Submit Button with 0.65s black spinner on orange */}
              <div className="relative pt-2">
                <m.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={isSubmitting ? {} : { scale: 1.01 }}
                  whileTap={isSubmitting ? {} : { scale: 0.97 }}
                  transition={SPRING_TAP}
                  className={`group w-full bg-brand-orange text-black h-14 rounded-full text-xs font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 shadow-lg shadow-brand-orange/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 cursor-pointer ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:brightness-105'}`}
                >
                  {isSubmitting ? (
                    <m.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.65, repeat: Infinity, ease: 'linear' }}
                      className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full"
                    />
                  ) : (
                    <>
                      <Send className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      {t('contact.form.submit')}
                    </>
                  )}
                </m.button>

                <AnimatePresence>
                  {isSubmitted && (
                    <m.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.2 }}
                      className="absolute -bottom-14 left-0 right-0 py-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex items-center justify-center gap-2 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold uppercase tracking-widest"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      {t('contact.form.success')}
                    </m.div>
                  )}
                </AnimatePresence>
              </div>

            </form>
          </div>
        </m.div>

      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────
   FormField sub-component (single responsibility)
────────────────────────────────────────────── */
interface FormFieldProps {
  id: string;
  label: string;
  placeholder: string;
  type: string;
  value: string;
  error?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

function FormField({ id, label, placeholder, type, value, error, onChange }: FormFieldProps): React.ReactElement {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between items-center">
        <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest" htmlFor={id}>
          {label}
        </label>
        <AnimatePresence>
          {error && (
            <m.span
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.15 }}
              className="text-[9px] font-bold text-rose-500 uppercase flex items-center gap-1"
            >
              <AlertCircle className="w-3 h-3" /> {error}
            </m.span>
          )}
        </AnimatePresence>
      </div>
      <input
        className={`h-12 px-5 rounded-xl bg-background-main font-medium border-2 ${error ? 'border-rose-400' : 'border-outline'} focus:border-brand-orange focus:outline-none text-sm transition-colors duration-200 text-on-surface placeholder:text-on-surface-variant/50`}
        id={id}
        placeholder={placeholder}
        type={type}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}
