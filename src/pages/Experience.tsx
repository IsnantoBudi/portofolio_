import React, { useRef } from 'react';
import * as m from 'motion/react-m';
import { useScroll, useSpring } from 'motion/react';
import { Briefcase, Code } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { RevealMask } from '../components/MotionGraphics';

const VIEWPORT_ONCE = { once: true, margin: '-40px' } as const;
const QUICK_EASE = [0.22, 1, 0.36, 1] as const;

export default function Experience() {
  const { t } = useLanguage();
  const timelineRef = useRef<HTMLDivElement>(null);

  // Scroll-linked orange progress beam along the vertical timeline (0 React re-renders)
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  const experiences = [
    {
      year: t('exp.job1.date'),
      title: 'Full-Stack Developer',
      company: 'PT. Bakti Tekno Mandiri',
      description: t('exp.job1.desc'),
      tags: ['Angular', 'Flutter', 'REST API', 'Git', 'Agile'],
      icon: Briefcase,
      isCurrent: true
    },
    {
      year: t('exp.job2.date'),
      title: 'Freelance Full-Stack Developer',
      company: 'Independent Projects',
      description: t('exp.job2.desc'),
      tags: ['Next.js', 'Go', 'PostgreSQL', 'Java'],
      icon: Code,
      isCurrent: false
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-24">
      {/* Header */}
      <header className="max-w-4xl mb-20">
        <h1 className="text-6xl md:text-8xl font-black text-brand-orange mb-6 leading-[0.88]">
          <RevealMask>{t('exp.title1')}</RevealMask>
          <RevealMask delay={0.08}>{t('exp.title2')}</RevealMask>
        </h1>
        <m.p 
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.45, delay: 0.12, ease: QUICK_EASE }}
          className="text-xl text-on-surface-variant font-medium leading-relaxed"
        >
          {t('exp.subtitle')}
        </m.p>
      </header>

      {/* Timeline */}
      <div ref={timelineRef} className="relative max-w-5xl mx-auto">
        {/* Static track */}
        <div className="timeline-line" />
        {/* Scroll-drawn live orange kinetic beam */}
        <m.div
          className="timeline-line !bg-brand-orange origin-top"
          style={{ scaleY: lineScaleY }}
          aria-hidden="true"
        />

        <div className="space-y-16">
          {experiences.map((exp, index) => (
            <m.div 
              key={exp.title}
              initial={{ opacity: 0, y: 20, x: index % 2 === 0 ? 16 : -16 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ type: 'spring', stiffness: 320, damping: 28, delay: index * 0.1 }}
              className={`relative flex flex-col md:flex-row items-center justify-between w-full ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Timeline Node Dot with live status indicator */}
              <m.div 
                initial={{ scale: 0.6, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ type: 'spring', stiffness: 400, damping: 25, delay: index * 0.12 }}
                className={`absolute left-4 md:left-1/2 -translate-x-1/2 w-6 h-6 rounded-full z-10 flex items-center justify-center ${
                  exp.isCurrent 
                    ? 'bg-brand-orange border-4 border-surface-default shadow-md shadow-brand-orange/30' 
                    : 'bg-on-surface border-4 border-surface-default'
                }`}
              >
                {exp.isCurrent && (
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                )}
              </m.div>

              {/* Elevated Card */}
              <m.div 
                whileHover={{ y: -3, transition: { duration: 0.18, ease: QUICK_EASE } }}
                whileTap={{ scale: 0.99 }}
                className="relative overflow-hidden w-full md:w-[45%] bg-surface-default border border-outline rounded-2xl p-10 hover:border-brand-orange/60 transition-colors ml-12 md:ml-0 shadow-xl shadow-black/[0.02] hover:shadow-2xl hover:shadow-black/[0.05] dark:hover:shadow-brand-orange/5 cursor-default group"
              >
                {/* Hover top kinetic accent bar */}
                <span
                  className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-brand-orange origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                  aria-hidden="true"
                />

                {/* Status & Date Pill with live emerald pulse */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-black text-brand-orange uppercase tracking-widest bg-brand-orange/5 border border-brand-orange/15 px-3 py-1 rounded-full">
                    {exp.isCurrent && (
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                      </span>
                    )}
                    {exp.year}
                  </span>
                </div>

                <div className="flex items-center justify-between mb-1">
                  <h2 className="text-2xl font-black text-on-surface uppercase tracking-tight">{exp.title}</h2>
                  <exp.icon className="w-5 h-5 text-on-surface-variant group-hover:text-brand-orange transition-colors" />
                </div>
                <h3 className="text-sm font-bold text-on-surface-variant mb-6 uppercase tracking-wider">{exp.company}</h3>
                <p className="text-sm text-on-surface-variant mb-8 leading-relaxed">
                  {exp.description}
                </p>

                {/* Interactive Tags */}
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map(tag => (
                    <m.span 
                      key={tag} 
                      whileHover={{ y: -1 }}
                      className="text-[9px] font-black px-3 py-1 border border-outline rounded-full uppercase tracking-widest text-on-surface hover:border-brand-orange/60 hover:text-brand-orange transition-colors cursor-default"
                    >
                      {tag}
                    </m.span>
                  ))}
                </div>
              </m.div>
            </m.div>
          ))}
        </div>
      </div>
    </div>
  );
}
