import React, { useState } from 'react';
import * as m from 'motion/react-m';
import { AnimatePresence } from 'motion/react';
import { Code, Database, Lightbulb, Cpu } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { RevealMask } from '../components/MotionGraphics';

type SkillTab = 'all' | 'frontend' | 'backend' | 'concept' | 'tools';

const VIEWPORT_ONCE = { once: true, margin: '-40px' } as const;
const QUICK_EASE = [0.22, 1, 0.36, 1] as const;

export default function Skills() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<SkillTab>('all');

  const tabs: { id: SkillTab; label: string }[] = [
    { id: 'all', label: t('proj.filter.all') || 'Semua' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'concept', label: t('skills.concept.title') || 'Konsep' },
    { id: 'tools', label: t('skills.tools.title') || 'Tools' }
  ];

  const skillGroups = [
    {
      id: 'frontend',
      title: 'Frontend',
      description: t('skills.frontend.desc'),
      icon: Code,
      accent: 'text-brand-orange',
      skills: ['Angular', 'Flutter', 'Next.js', 'Vue.js', 'React', 'TypeScript', 'Tailwind CSS']
    },
    {
      id: 'backend',
      title: 'Backend',
      description: t('skills.backend.desc'),
      icon: Database,
      accent: 'text-brand-orange',
      skills: ['Java', 'Golang (Go)', 'Node.js', 'REST API', 'Apache Tapestry']
    },
    {
      id: 'concept',
      title: t('skills.concept.title'),
      description: t('skills.concept.desc'),
      icon: Lightbulb,
      accent: 'text-brand-orange',
      skills: ['Microservices', 'Multi-tenant', 'RBAC', 'SDLC', 'OOP', 'API-First']
    }
  ];

  const tools = ['Git', 'GitHub', 'Android Studio', 'VS Code', 'IntelliJ', 'Postman'];

  const filteredGroups = activeTab === 'all' 
    ? skillGroups 
    : skillGroups.filter(g => g.id === activeTab);

  const showTools = activeTab === 'all' || activeTab === 'tools';

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-24">
      {/* Header */}
      <header className="max-w-4xl mb-14">
        <h1 className="text-6xl md:text-8xl font-black text-brand-orange mb-6 leading-[0.88]">
          <RevealMask>{t('skills.title1')}</RevealMask>
          <RevealMask delay={0.08}>{t('skills.title2')}</RevealMask>
        </h1>
        <m.p 
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.45, delay: 0.12, ease: QUICK_EASE }}
          className="text-xl text-on-surface-variant font-medium leading-relaxed"
        >
          {t('skills.subtitle')}
        </m.p>
      </header>

      {/* Filter Tabs matching Projects.tsx pattern */}
      <div className="mb-12 flex justify-start md:justify-center overflow-x-auto pb-4 scrollbar-hide -mx-6 px-6 md:mx-0 md:px-0">
        <div className="flex gap-2 p-1.5 bg-surface-default border border-outline rounded-full backdrop-blur-md">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <m.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                whileTap={{ scale: 0.96 }}
                className={`relative rounded-full px-5 py-2 text-xs font-black uppercase tracking-wider cursor-pointer transition-colors ${
                  isActive
                    ? 'text-black font-black'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {isActive && (
                  <m.div
                    layoutId="activeSkillTab"
                    className="absolute inset-0 bg-brand-orange rounded-full z-0"
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </m.button>
            );
          })}
        </div>
      </div>

      {/* Animated Grid Container with popLayout mode */}
      <m.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
        <AnimatePresence mode="popLayout">
          {filteredGroups.map((group) => (
            <m.div 
              layout
              key={group.id}
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{
                type: 'spring',
                stiffness: 350,
                damping: 28,
                opacity: { duration: 0.18, ease: 'easeOut' }
              }}
              whileHover={{ y: -4, transition: { duration: 0.18, ease: QUICK_EASE } }}
              className="relative overflow-hidden bg-surface-default rounded-2xl p-10 border border-outline shadow-xl shadow-black/[0.02] flex flex-col h-full hover:border-brand-orange/60 transition-colors group cursor-default"
            >
              {/* Hover top kinetic bar */}
              <span
                className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-brand-orange origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                aria-hidden="true"
              />

              {/* Icon + Title */}
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-brand-orange/10 rounded-xl flex items-center justify-center transition-transform duration-200 group-hover:rotate-6 group-hover:bg-brand-orange/20">
                  <group.icon className="w-6 h-6 text-brand-orange" />
                </div>
                <h2 className="text-3xl font-black text-on-surface tracking-tight">{group.title}</h2>
              </div>

              {/* Description */}
              <p className="text-on-surface-variant mb-10 flex-grow leading-relaxed font-medium">
                {group.description}
              </p>

              {/* Skill Badges — removed inner layout projection for lighter tab switches */}
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, sIdx) => (
                  <m.span
                    key={skill}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18, delay: Math.min(sIdx * 0.02, 0.12), ease: QUICK_EASE }}
                    whileHover={{ scale: 1.04, y: -1 }}
                    whileTap={{ scale: 0.96 }}
                    className="border border-outline text-on-surface-variant px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest hover:border-brand-orange hover:text-brand-orange transition-colors cursor-default"
                  >
                    {skill}
                  </m.span>
                ))}
              </div>
            </m.div>
          ))}

          {/* Tools Card */}
          {showTools && (
            <m.div 
              layout
              key="tools-card"
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{
                type: 'spring',
                stiffness: 350,
                damping: 28,
                opacity: { duration: 0.18, ease: 'easeOut' }
              }}
              whileHover={{ y: -3, transition: { duration: 0.18, ease: QUICK_EASE } }}
              className="col-span-1 md:col-span-2 lg:col-span-3 bg-brand-orange rounded-2xl p-10 flex flex-col md:flex-row items-center justify-between gap-10 shadow-xl shadow-brand-orange/10 cursor-default"
            >
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-6">
                  <Cpu className="w-8 h-8 text-black" />
                  <h2 className="text-3xl font-black text-black uppercase tracking-tight">{t('skills.tools.title')}</h2>
                </div>
                <p className="text-black/85 font-medium max-w-xl text-lg leading-relaxed">
                  {t('skills.tools.desc')}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 justify-center md:justify-end md:max-w-md">
                {tools.map(tool => (
                  <m.span
                    key={tool}
                    whileHover={{ scale: 1.04, y: -1 }}
                    whileTap={{ scale: 0.96 }}
                    className="bg-black/10 text-black border border-black/20 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-brand-orange transition-colors cursor-default"
                  >
                    {tool}
                  </m.span>
                ))}
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </m.div>
    </div>
  );
}
