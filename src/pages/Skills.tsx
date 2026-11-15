import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Code, Database, Lightbulb, Cpu } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

type SkillTab = 'all' | 'frontend' | 'backend' | 'concept' | 'tools';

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
        <motion.h1 
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 280, damping: 28 }}
          className="text-6xl md:text-8xl font-black text-brand-orange mb-6 leading-[0.85]"
        >
          <span>{t('skills.title1')}</span><br/><span>{t('skills.title2')}</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 280, damping: 28, delay: 0.08 }}
          className="text-xl text-on-surface-variant font-medium leading-relaxed"
        >
          {t('skills.subtitle')}
        </motion.p>
      </header>

      {/* Filter Tabs matching Projects.tsx pattern */}
      <div className="mb-12 flex justify-start md:justify-center overflow-x-auto pb-4 scrollbar-hide -mx-6 px-6 md:mx-0 md:px-0">
        <div className="flex gap-2 p-1.5 bg-surface-default border border-outline rounded-full backdrop-blur-md">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <motion.button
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
                  <motion.div
                    layoutId="activeSkillTab"
                    className="absolute inset-0 bg-brand-orange rounded-full z-0"
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Animated Grid Container with popLayout mode */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
        <AnimatePresence mode="popLayout">
          {filteredGroups.map((group) => (
            <motion.div 
              layout
              key={group.id}
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{
                type: 'spring',
                stiffness: 350,
                damping: 28,
                opacity: { duration: 0.18, ease: 'easeOut' }
              }}
              whileHover={{ y: -3, transition: { duration: 0.18, ease: [0.23, 1, 0.32, 1] } }}
              className="bg-surface-default rounded-2xl p-10 border border-outline shadow-xl shadow-black/[0.02] flex flex-col h-full hover:border-brand-orange/60 transition-colors group cursor-default"
            >
              {/* Icon + Title */}
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-brand-orange/10 rounded-xl flex items-center justify-center transition-transform group-hover:rotate-6 group-hover:bg-brand-orange/20">
                  <group.icon className="w-6 h-6 text-brand-orange" />
                </div>
                <h2 className="text-3xl font-black text-on-surface tracking-tight">{group.title}</h2>
              </div>

              {/* Description */}
              <p className="text-on-surface-variant mb-10 flex-grow leading-relaxed font-medium">
                {group.description}
              </p>

              {/* Skill Badges with smooth reveal & tactile hover (never scale(0)) */}
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, sIdx) => (
                  <motion.span
                    key={skill}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.18, delay: sIdx * 0.02, ease: [0.23, 1, 0.32, 1] }}
                    whileHover={{ scale: 1.04, y: -1 }}
                    whileTap={{ scale: 0.96 }}
                    className="border border-outline text-on-surface-variant px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest hover:border-brand-orange hover:text-brand-orange transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}

          {/* Tools Card */}
          {showTools && (
            <motion.div 
              layout
              key="tools-card"
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{
                type: 'spring',
                stiffness: 350,
                damping: 28,
                opacity: { duration: 0.18, ease: 'easeOut' }
              }}
              whileHover={{ y: -3, transition: { duration: 0.18, ease: [0.23, 1, 0.32, 1] } }}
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
                  <motion.span
                    key={tool}
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.96 }}
                    className="bg-black/10 text-black border border-black/20 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-brand-orange transition-colors cursor-default"
                  >
                    {tool}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
