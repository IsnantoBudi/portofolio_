import React, { useEffect, useRef, useState } from 'react';
import * as m from 'motion/react-m';
import { useInView, useScroll, useSpring, useTransform } from 'motion/react';
import { Code, Mountain } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { ParallaxFloat, RevealMask } from '../components/MotionGraphics';

const SPRING_CARD = { type: 'spring', stiffness: 360, damping: 28 } as const;
const VIEWPORT_ONCE = { once: true, margin: '-40px' } as const;
const QUICK_EASE = [0.22, 1, 0.36, 1] as const;

interface CodeToken {
  text: string;
  className?: string;
}

interface CodeLine {
  indent: 0 | 1 | 2;
  tokens: readonly CodeToken[];
}

const CODE_LINES: readonly CodeLine[] = [
  { indent: 0, tokens: [{ text: '{', className: 'text-white/80' }] },
  {
    indent: 1,
    tokens: [
      { text: '"name"', className: 'text-sky-400' },
      { text: ': ' },
      { text: '"Isnanto Budi N."', className: 'text-orange-300' },
      { text: ',' },
    ],
  },
  {
    indent: 1,
    tokens: [
      { text: '"role"', className: 'text-sky-400' },
      { text: ': ' },
      { text: '"Full-Stack Developer"', className: 'text-orange-300' },
      { text: ',' },
    ],
  },
  {
    indent: 1,
    tokens: [
      { text: '"focus"', className: 'text-sky-400' },
      { text: ': [' },
    ],
  },
  {
    indent: 2,
    tokens: [
      { text: '"Enterprise SaaS"', className: 'text-orange-300' },
      { text: ',' },
    ],
  },
  {
    indent: 2,
    tokens: [
      { text: '"Maintainability"', className: 'text-orange-300' },
      { text: ',' },
    ],
  },
  {
    indent: 2,
    tokens: [{ text: '"Cloud Native"', className: 'text-orange-300' }],
  },
  { indent: 1, tokens: [{ text: '],' }] },
  {
    indent: 1,
    tokens: [
      { text: '"core_stack"', className: 'text-sky-400' },
      { text: ': ' },
      { text: '{', className: 'text-white/80' },
    ],
  },
  {
    indent: 2,
    tokens: [
      { text: '"frontend"', className: 'text-sky-400' },
      { text: ': [' },
      { text: '"Angular"', className: 'text-orange-300' },
      { text: ', ' },
      { text: '"React"', className: 'text-orange-300' },
      { text: '],' },
    ],
  },
  {
    indent: 2,
    tokens: [
      { text: '"backend"', className: 'text-sky-400' },
      { text: ':  [' },
      { text: '"Go"', className: 'text-orange-300' },
      { text: ', ' },
      { text: '"Spring Boot"', className: 'text-orange-300' },
      { text: '],' },
    ],
  },
  {
    indent: 2,
    tokens: [
      { text: '"mobile"', className: 'text-sky-400' },
      { text: ':   [' },
      { text: '"Flutter"', className: 'text-orange-300' },
      { text: ']' },
    ],
  },
  {
    indent: 1,
    tokens: [
      { text: '}', className: 'text-white/80' },
      { text: ',' },
    ],
  },
  {
    indent: 1,
    tokens: [
      { text: '"status"', className: 'text-sky-400' },
      { text: ': ' },
      { text: '"Ready to build"', className: 'text-emerald-400' },
    ],
  },
  { indent: 0, tokens: [{ text: '}', className: 'text-white/80' }] },
];

const INDENT_CLASSES = ['', 'pl-4 sm:pl-8', 'pl-8 sm:pl-16'] as const;

const LINE_LENGTHS = CODE_LINES.map((line) =>
  line.tokens.reduce((acc, token) => acc + token.text.length, 0)
);
const TOTAL_CHARS = LINE_LENGTHS.reduce((acc, len) => acc + len, 0);

const TYPE_SPEED_MS = 22;
const PAUSE_END_MS = 2600;
const PAUSE_RESTART_MS = 380;

function DeveloperTerminal(): React.JSX.Element {
  const terminalRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(terminalRef, { amount: 0.25 });
  const [charCount, setCharCount] = useState(0);

  // Scroll-linked 3D tilt, drift & header progress bar (GPU MotionValue, 0 re-renders on scroll)
  const { scrollYProgress } = useScroll({
    target: terminalRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });
  const cardY = useTransform(smoothScroll, [0, 0.5, 1], [28, 0, -24]);
  const cardRotateX = useTransform(smoothScroll, [0, 0.42, 0.72, 1], [7, 0, 0, -4]);
  const cardScale = useTransform(smoothScroll, [0, 0.4, 1], [0.96, 1, 0.99]);
  const scrollBarScaleX = useTransform(smoothScroll, [0.1, 0.85], [0, 1]);

  // Character-by-character typing loop — only ticks while visible in viewport
  useEffect(() => {
    if (!isInView) return;

    const delay =
      charCount === TOTAL_CHARS
        ? PAUSE_END_MS
        : charCount === 0
          ? PAUSE_RESTART_MS
          : TYPE_SPEED_MS;

    const timer = window.setTimeout(() => {
      setCharCount((prev) => (prev >= TOTAL_CHARS ? 0 : prev + 1));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [isInView, charCount]);

  // Slice lines up to charCount and locate active caret line
  let remaining = charCount;
  let activeLineIdx = 0;
  const renderedLines = CODE_LINES.map((line, lineIdx) => {
    if (remaining <= 0) {
      return { lineIdx, indent: line.indent, slices: [] as CodeToken[] };
    }
    activeLineIdx = lineIdx;
    const slices: CodeToken[] = [];
    for (const token of line.tokens) {
      if (remaining <= 0) break;
      const take = Math.min(token.text.length, remaining);
      slices.push({
        text: token.text.slice(0, take),
        className: token.className,
      });
      remaining -= take;
    }
    return { lineIdx, indent: line.indent, slices };
  });

  const isTyping = charCount > 0 && charCount < TOTAL_CHARS;

  return (
    <div
      ref={terminalRef}
      className="lg:col-span-5 relative"
      style={{ perspective: '1000px' }}
    >
      <m.div
        style={{ y: cardY, rotateX: cardRotateX, scale: cardScale }}
        className="bg-[#1e1e1e] rounded-xl overflow-hidden shadow-2xl relative z-10 border border-outline/30 font-mono text-sm lg:text-base"
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#2d2d2d] border-b border-black/40">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-rose-500/90" />
            <div className="w-3 h-3 rounded-full bg-amber-500/90" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/90" />
          </div>
          <div className="text-xs text-white/55 font-semibold select-none">
            developer.json
          </div>
          <div className="text-[10px] uppercase tracking-widest text-white/40 select-none w-14 text-right tabular-nums">
            {isTyping ? 'typing' : 'ready'}
          </div>
        </div>

        {/* Scroll-synced live orange progress hairline */}
        <div className="w-full h-[2px] bg-white/5 overflow-hidden" aria-hidden="true">
          <m.div
            className="w-full h-full bg-brand-orange origin-left"
            style={{ scaleX: scrollBarScaleX }}
          />
        </div>

        {/* Terminal Body — invisible full-text spacer guarantees zero layout shift while typing */}
        <div className="p-4 md:p-8 overflow-hidden text-emerald-400/90 text-[11px] sm:text-xs md:text-sm">
          <div className="grid font-mono leading-relaxed whitespace-pre-wrap break-words">
            {/* Static invisible spacer locks terminal height (CLS = 0) */}
            <div
              className="col-start-1 row-start-1 invisible select-none pointer-events-none"
              aria-hidden="true"
            >
              {CODE_LINES.map((line, idx) => (
                <div key={idx} className={INDENT_CLASSES[line.indent]}>
                  {line.tokens.map((token, tIdx) => (
                    <span key={tIdx}>{token.text}</span>
                  ))}
                </div>
              ))}
            </div>

            {/* Live typed syntax-highlighted output */}
            <div className="col-start-1 row-start-1" aria-label="Developer profile JSON">
              {renderedLines.map(({ lineIdx, indent, slices }) => {
                const showCaret = lineIdx === activeLineIdx;
                if (slices.length === 0 && !showCaret) return null;
                return (
                  <div key={lineIdx} className={INDENT_CLASSES[indent]}>
                    {slices.map((token, tIdx) => (
                      <span key={tIdx} className={token.className}>
                        {token.text}
                      </span>
                    ))}
                    {showCaret && (
                      <span
                        className="inline-block w-2 h-3.5 ml-0.5 align-middle bg-brand-orange mg-caret"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </m.div>

      <ParallaxFloat
        distance={22}
        className="absolute -bottom-10 -right-10 z-0 pointer-events-none select-none"
      >
        <div className="text-[120px] font-black text-on-surface/[0.045]">
          UTDI
        </div>
      </ParallaxFloat>
    </div>
  );
}

export default function About() {
  const { t } = useLanguage();

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-24">
      {/* ── Hero Section ── */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24 items-center">
        <div className="lg:col-span-7 space-y-8">
          <h1 className="text-6xl md:text-8xl font-black text-brand-orange leading-[0.88] flex flex-col items-start py-2">
            <RevealMask>{t('about.title1')}</RevealMask>
            <RevealMask delay={0.08}>{t('about.title2')}</RevealMask>
          </h1>

          <m.p 
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.45, delay: 0.12, ease: QUICK_EASE }}
            className="text-xl md:text-2xl text-on-surface leading-tight font-bold tracking-tight"
          >
            {t('about.p1')}
          </m.p>

          <m.p 
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.45, delay: 0.18, ease: QUICK_EASE }}
            className="text-lg text-on-surface-variant leading-relaxed font-medium"
          >
            {t('about.p2')}
          </m.p>
        </div>

        {/* Code Snippet / Terminal Mockup with typewriter loop & scroll sync */}
        <DeveloperTerminal />
      </section>

      {/* ── Philosophy & Interests ── */}
      <section className="mb-24">
        <div className="text-4xl font-black text-on-surface mb-12 flex items-center gap-4">
          <m.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.4, ease: QUICK_EASE }}
          >
            {t('about.philosophy.title')}
          </m.h2>
          <div className="relative h-px flex-1 bg-outline overflow-hidden" aria-hidden="true">
            <m.span
              className="absolute inset-0 bg-brand-orange/60 origin-left block"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.7, ease: QUICK_EASE }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 — Maintainability */}
          <m.div
            initial={{ opacity: 0, y: 20 }}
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
                <m.span
                  key={tag}
                  whileHover={{ y: -2 }}
                  className="border border-outline text-on-surface-variant px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase hover:border-brand-orange hover:text-brand-orange transition-colors cursor-default"
                >
                  {tag}
                </m.span>
              ))}
            </div>
          </m.div>

          {/* Card 2 — Remote-First (brand-orange bg, high-contrast black text) */}
          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ ...SPRING_CARD, delay: 0.08 }}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.99 }}
            className="bg-brand-orange rounded-2xl p-10 shadow-xl relative overflow-hidden transition-colors cursor-default text-black group"
          >
            <div className="relative z-10 text-black">
              <div className="w-12 h-12 bg-black/10 rounded-full flex items-center justify-center mb-8 transition-transform duration-300 group-hover:scale-110">
                <Mountain className="text-black w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black text-black mb-4">
                {t('about.card2.title')}
              </h3>
              <p className="text-black/80 text-sm font-medium leading-relaxed">
                {t('about.card2.p')}
              </p>
            </div>
            {/* Decorative with gentle scroll parallax */}
            <ParallaxFloat
              distance={18}
              className="absolute -bottom-8 -right-8 select-none pointer-events-none"
            >
              <div className="text-black/10 text-8xl font-black">∞</div>
            </ParallaxFloat>
          </m.div>
        </div>
      </section>
    </div>
  );
}
