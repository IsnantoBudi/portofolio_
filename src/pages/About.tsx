import React from 'react';
import { motion } from 'motion/react';
import { Code, Mountain } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const SPRING_CARD = { type: 'spring', stiffness: 380, damping: 28 } as const;
const VIEWPORT_ONCE = { once: true, margin: '-40px' } as const;
const QUICK_EASE = [0.23, 1, 0.32, 1] as const;

export default function About() {
  const { t } = useLanguage();

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-24">
      {/* ── Hero Section ── */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24 items-center">
        <div className="lg:col-span-7 space-y-8">
          <motion.h1 
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            className="text-6xl md:text-8xl font-black text-brand-orange leading-[0.85] flex flex-col items-start overflow-hidden py-2"
          >
            <span className="inline-block">{t('about.title1')}</span>
            <span className="inline-block">{t('about.title2')}</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ type: 'spring', stiffness: 280, damping: 28, delay: 0.08 }}
            className="text-xl md:text-2xl text-on-surface leading-tight font-bold tracking-tight"
          >
            {t('about.p1')}
          </motion.p>

          <motion.p 
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ type: 'spring', stiffness: 280, damping: 28, delay: 0.14 }}
            className="text-lg text-on-surface-variant leading-relaxed font-medium"
          >
            {t('about.p2')}
          </motion.p>
        </div>

        {/* Code Snippet / Terminal Mockup */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.24, ease: QUICK_EASE }}
          className="lg:col-span-5 relative"
        >
          <div className="bg-[#1e1e1e] rounded-xl overflow-hidden shadow-2xl relative z-10 border border-outline/30 font-mono text-sm lg:text-base">
            {/* Terminal Header */}
            <div className="flex items-center px-4 py-3 bg-[#2d2d2d] border-b border-black/40">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/90" />
                <div className="w-3 h-3 rounded-full bg-amber-500/90" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/90" />
              </div>
              <div className="mx-auto text-xs text-white/50 font-semibold select-none">
                developer.json
              </div>
            </div>
            {/* Terminal Body */}
            <div className="p-4 md:p-8 overflow-hidden text-emerald-400/90 text-[11px] sm:text-xs md:text-sm">
              <div className="font-mono leading-relaxed whitespace-pre-wrap break-words">
                <div>
                  <span className="text-white/80">{"{"}</span>
                </div>
                <div className="pl-4 sm:pl-8">
                  <span className="text-sky-400">"name"</span>: <span className="text-orange-300">"Isnanto Budi N."</span>,
                </div>
                <div className="pl-4 sm:pl-8">
                  <span className="text-sky-400">"role"</span>: <span className="text-orange-300">"Full-Stack Developer"</span>,
                </div>
                <div className="pl-4 sm:pl-8">
                  <span className="text-sky-400">"focus"</span>: [
                </div>
                <div className="pl-8 sm:pl-16">
                  <span className="text-orange-300">"Enterprise SaaS"</span>,
                </div>
                <div className="pl-8 sm:pl-16">
                  <span className="text-orange-300">"Maintainability"</span>,
                </div>
                <div className="pl-8 sm:pl-16">
                  <span className="text-orange-300">"Cloud Native"</span>
                </div>
                <div className="pl-4 sm:pl-8">
                  ],
                </div>
                <div className="pl-4 sm:pl-8">
                  <span className="text-sky-400">"core_stack"</span>: <span className="text-white/80">{"{"}</span>
                </div>
                <div className="pl-8 sm:pl-16">
                  <span className="text-sky-400">"frontend"</span>: [<span className="text-orange-300">"Angular"</span>, <span className="text-orange-300">"React"</span>],
                </div>
                <div className="pl-8 sm:pl-16">
                  <span className="text-sky-400">"backend"</span>:  [<span className="text-orange-300">"Go"</span>, <span className="text-orange-300">"Spring Boot"</span>],
                </div>
                <div className="pl-8 sm:pl-16">
                  <span className="text-sky-400">"mobile"</span>:   [<span className="text-orange-300">"Flutter"</span>]
                </div>
                <div className="pl-4 sm:pl-8">
                  <span className="text-white/80">{"}"}</span>,
                </div>
                <div className="pl-4 sm:pl-8">
                  <span className="text-sky-400">"status"</span>: <span className="text-emerald-400">"Ready to build"</span>
                </div>
                <div>
                  <span className="text-white/80">{"}"}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-10 -right-10 text-[120px] font-black text-on-surface/[0.04] select-none z-0 hover:text-brand-orange/10 transition-colors pointer-events-none">
            UTDI
          </div>
        </motion.div>
      </section>

      {/* ── Philosophy & Interests ── */}
      <section className="mb-24">
        <motion.h2 
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ type: 'spring', stiffness: 280, damping: 28 }}
          className="text-4xl font-black text-on-surface mb-12 flex items-center gap-4"
        >
          {t('about.philosophy.title')} <span className="h-px flex-1 bg-outline" />
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 — Maintainability */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={SPRING_CARD}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.99 }}
            className="bg-surface-default rounded-2xl p-10 border border-outline hover:border-brand-orange shadow-xl shadow-black/[0.02] md:col-span-2 flex flex-col justify-between group transition-colors cursor-default"
          >
            <div>
              {/* Icon */}
              <div className="w-16 h-16 bg-brand-orange/10 rounded-2xl flex items-center justify-center mb-8 rotate-3 group-hover:rotate-0 group-hover:bg-brand-orange/20 transition-transform duration-200">
                <Code className="text-brand-orange w-8 h-8" />
              </div>
              <h3 className="text-3xl font-black text-on-surface mb-4">
                {t('about.card1.title')}
              </h3>
              <p className="text-on-surface-variant leading-relaxed mb-8 font-medium">
                {t('about.card1.p')}
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-3">
              {[
                "CLEAN CODE",
                "SOLID",
                "API-FIRST",
                "SDLC",
                "DOMAIN-DRIVEN",
              ].map((tag) => (
                <motion.span
                  key={tag}
                  whileHover={{ y: -1 }}
                  className="border border-outline text-on-surface-variant px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase hover:border-brand-orange hover:text-brand-orange transition-colors cursor-default"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Card 2 — Remote-First (brand-orange bg, high-contrast black text) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={SPRING_CARD}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.99 }}
            className="bg-brand-orange rounded-2xl p-10 shadow-xl relative overflow-hidden transition-colors cursor-default text-black"
          >
            <div className="relative z-10 text-black">
              <div className="w-12 h-12 bg-black/10 rounded-full flex items-center justify-center mb-8">
                <Mountain className="text-black w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black text-black mb-4">
                {t('about.card2.title')}
              </h3>
              <p className="text-black/80 text-sm font-medium leading-relaxed">
                {t('about.card2.p')}
              </p>
            </div>
            {/* Decorative */}
            <div className="absolute -bottom-8 -right-8 text-black/5 text-8xl font-black select-none pointer-events-none">
              ∞
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
