import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Code } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Experience() {
  const { t } = useLanguage();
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
        <motion.h1 
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 280, damping: 28 }}
          className="text-6xl md:text-8xl font-black text-brand-orange mb-6 leading-[0.85]"
        >
          <span>{t('exp.title1')}</span><br/><span>{t('exp.title2')}</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 280, damping: 28, delay: 0.08 }}
          className="text-xl text-on-surface-variant font-medium leading-relaxed"
        >
          {t('exp.subtitle')}
        </motion.p>
      </header>

      {/* Timeline */}
      <div className="relative max-w-5xl mx-auto">
        <div className="timeline-line absolute h-full w-px bg-outline top-0 left-4 md:left-1/2 md:-translate-x-1/2" />

        <div className="space-y-16">
          {experiences.map((exp, index) => (
            <motion.div 
              key={exp.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ type: 'spring', stiffness: 320, damping: 28, delay: index * 0.12 }}
              className={`relative flex flex-col md:flex-row items-center justify-between w-full ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Timeline Node Dot with live status indicator */}
              <motion.div 
                initial={{ scale: 0.6, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 400, damping: 25, delay: index * 0.15 }}
                className={`absolute left-4 md:left-1/2 md:-translate-x-1/2 w-6 h-6 rounded-full z-10 flex items-center justify-center ${
                  exp.isCurrent 
                    ? 'bg-brand-orange border-4 border-surface-default shadow-md shadow-brand-orange/30' 
                    : 'bg-on-surface border-4 border-surface-default'
                }`}
              >
                {exp.isCurrent && (
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                )}
              </motion.div>

              {/* Elevated Card */}
              <motion.div 
                whileHover={{ y: -3, transition: { duration: 0.18, ease: [0.23, 1, 0.32, 1] } }}
                whileTap={{ scale: 0.99 }}
                className="w-full md:w-[45%] bg-surface-default border border-outline rounded-2xl p-10 hover:border-brand-orange/60 transition-colors ml-12 md:ml-0 shadow-xl shadow-black/[0.02] hover:shadow-2xl hover:shadow-black/[0.05] dark:hover:shadow-brand-orange/5 cursor-default group"
              >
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
                    <motion.span 
                      key={tag} 
                      whileHover={{ y: -1 }}
                      className="text-[9px] font-black px-3 py-1 border border-outline rounded-full uppercase tracking-widest text-on-surface hover:border-brand-orange/60 hover:text-brand-orange transition-colors cursor-default"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
