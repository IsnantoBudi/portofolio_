import React, { useState, useEffect } from 'react';
import type { Screen } from '../types';
import * as m from 'motion/react-m';
import { AnimatePresence, useScroll, useSpring } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  Moon, 
  Sun, 
  Menu, 
  X 
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

const NAV_SPRING = { type: 'spring', stiffness: 400, damping: 30 } as const;
const QUICK_EASE = [0.23, 1, 0.32, 1] as const;

const Navbar = ({ 
  currentScreen, 
  onNavigate, 
  isDark, 
  toggleTheme 
}: { 
  currentScreen: Screen; 
  onNavigate: (screen: Screen) => void; 
  isDark: boolean; 
  toggleTheme: () => void; 
}) => {
  const { language, setLanguage, t } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems: { label: string; screen: Screen }[] = [
    { label: t('nav.about'), screen: 'About' },
    { label: t('nav.experience'), screen: 'Experience' },
    { label: t('nav.skills'), screen: 'Skills' },
    { label: t('nav.projects'), screen: 'Projects' },
    { label: t('nav.contact'), screen: 'Contact' },
  ];

  const handleMobileNav = (screen: Screen) => {
    onNavigate(screen);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-surface-default/80 backdrop-blur-md border-b border-outline h-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-full flex items-center justify-between">
        <div className="flex items-center gap-3">
          <m.button 
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('Home')}
            className="text-xl font-black tracking-tighter uppercase text-brand-black hover:text-brand-orange transition-colors cursor-pointer flex items-center gap-1.5 group"
            aria-label="IBN - Go to Home"
          >
            <span>IBN</span>
            <span className="w-1.5 h-1.5 bg-brand-orange inline-block transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
          </m.button>
        </div>

        {/* Desktop Navigation with fluid active underline */}
        <nav className="hidden md:flex items-center gap-8 text-[11px] font-bold uppercase tracking-widest">
          {navItems.map((item) => {
            const isActive = currentScreen === item.screen;
            return (
              <m.button
                key={item.screen}
                whileTap={{ scale: 0.96 }}
                onClick={() => onNavigate(item.screen)}
                className={`hover:text-brand-orange transition-colors relative py-1 cursor-pointer ${
                  isActive ? 'text-brand-orange' : 'text-brand-black'
                }`}
                aria-label={`Go to ${item.label}`}
              >
                {item.label}
                {isActive && (
                  <m.div
                    layoutId="desktop-active-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-brand-orange rounded-full"
                    transition={NAV_SPRING}
                  />
                )}
              </m.button>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          {/* Language Switcher */}
          <m.button
            whileTap={{ scale: 0.92 }}
            onClick={() => setLanguage(language === 'id' ? 'en' : 'id')}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-outline hover:bg-brand-orange hover:text-black transition-colors text-on-surface text-[11px] font-bold uppercase tracking-widest relative overflow-hidden cursor-pointer"
            aria-label={`${language.toUpperCase()} - Toggle language`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <m.span
                key={language}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.15, ease: QUICK_EASE }}
                className="inline-block"
              >
                {language}
              </m.span>
            </AnimatePresence>
          </m.button>

          {/* Theme Toggle */}
          <m.button 
            whileTap={{ scale: 0.92 }}
            onClick={toggleTheme}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-outline hover:bg-brand-orange hover:text-black transition-colors text-on-surface relative overflow-hidden cursor-pointer"
            aria-label="Toggle theme"
          >
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={isDark ? 'dark' : 'light'}
                initial={{ opacity: 0, rotate: -45, scale: 0.85 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 45, scale: 0.85 }}
                transition={{ duration: 0.16, ease: QUICK_EASE }}
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </m.div>
            </AnimatePresence>
          </m.button>

          {/* Resume Action */}
          <m.a 
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.96 }}
            href="https://drive.google.com/file/d/1bf9NY3Fz48YKUiWngK4RkQ72qfOW9l_A/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex bg-brand-black text-background-main px-8 py-3 rounded-button font-bold uppercase text-[10px] tracking-widest hover:bg-brand-orange hover:text-black transition-colors"
          >
            {t('nav.resume')}
          </m.a>

          {/* Mobile Menu Toggle Button */}
          <m.button 
            whileTap={{ scale: 0.92 }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-on-surface p-2 rounded-lg hover:bg-outline/50 transition-colors cursor-pointer" 
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              {isMobileMenuOpen ? (
                <m.div
                  key="close"
                  initial={{ opacity: 0, rotate: -90, scale: 0.85 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.85 }}
                  transition={{ duration: 0.15, ease: QUICK_EASE }}
                >
                  <X className="w-6 h-6" />
                </m.div>
              ) : (
                <m.div
                  key="menu"
                  initial={{ opacity: 0, rotate: 90, scale: 0.85 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -90, scale: 0.85 }}
                  transition={{ duration: 0.15, ease: QUICK_EASE }}
                >
                  <Menu className="w-6 h-6" />
                </m.div>
              )}
            </AnimatePresence>
          </m.button>
        </div>
      </div>

      {/* Mobile Drawer & Backdrop with spring physics */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <m.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 top-20 bg-black/40 backdrop-blur-sm z-30 md:hidden"
              aria-hidden="true"
            />
            <m.div
              key="mobile-drawer"
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={NAV_SPRING}
              className="absolute top-20 left-0 w-full bg-surface-default border-b border-outline shadow-xl md:hidden flex flex-col p-6 gap-6 z-40"
            >
              <nav className="flex flex-col gap-6 text-sm font-bold uppercase tracking-widest">
                {navItems.map((item) => (
                  <m.button
                    key={item.screen}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleMobileNav(item.screen)}
                    className={`text-left transition-colors cursor-pointer ${
                      currentScreen === item.screen
                        ? 'text-brand-orange'
                        : 'text-brand-black hover:text-brand-orange'
                    }`}
                  >
                    {item.label}
                  </m.button>
                ))}
                <m.a 
                  whileTap={{ scale: 0.98 }}
                  href="https://drive.google.com/file/d/1bf9NY3Fz48YKUiWngK4RkQ72qfOW9l_A/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-orange text-left border-t border-outline pt-6"
                >
                  {t('nav.resume')}
                </m.a>
              </nav>
            </m.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

const Footer = ({ onNavigate }: { onNavigate: (screen: Screen) => void }) => {
  return (
    <footer className="h-16 w-full px-6 md:px-12 border-t border-outline flex items-center justify-between text-[9px] font-bold uppercase tracking-[0.2em] text-on-surface-variant bg-surface-default">
      <div>© 2026 Isnanto Budi Nurrahman</div>
      <div className="hidden md:flex gap-8 italic normal-case font-medium">
        <m.button
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => onNavigate('Home')}
          className="hover:text-brand-orange transition-colors cursor-pointer"
        >
          Back to top
        </m.button>
      </div>
    </footer>
  );
};

export default function Layout({ children, currentScreen, onNavigate }: LayoutProps) {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  // ponytail: MotionValue + useSpring eliminates 100% of scroll-driven React re-renders
  const { scrollYProgress } = useScroll();
  const smoothScaleX = useSpring(scrollYProgress, {
    stiffness: 320,
    damping: 36,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <div className="min-h-screen flex flex-col bg-background-main transition-colors duration-300">
      <Navbar 
        currentScreen={currentScreen} 
        onNavigate={onNavigate} 
        isDark={isDark} 
        toggleTheme={toggleTheme} 
      />
      
      {/* GPU-Accelerated Scroll Progress Bar driven by MotionValue (zero re-renders) */}
      <div className="fixed top-20 left-0 w-full h-[2px] z-[49] bg-outline overflow-hidden pointer-events-none">
        <m.div 
          className="w-full h-full bg-brand-orange origin-left"
          style={{ scaleX: smoothScaleX }}
        />
      </div>

      <main className="flex-grow pt-16 md:pt-20">
        {children}
      </main>
      <Footer onNavigate={onNavigate} />
    </div>
  );
}
