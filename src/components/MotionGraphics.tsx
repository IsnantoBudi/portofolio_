import React, { useRef } from 'react';
import * as m from 'motion/react-m';
import { useScroll, useTransform } from 'motion/react';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT_ONCE = { once: true, margin: '-40px' } as const;

/**
 * Pure SVG + CSS GPU-composited motion graphics backdrop for the Hero.
 * Zero JS work per frame; automatically pauses under prefers-reduced-motion.
 */
export function HeroMotionBackdrop(): React.JSX.Element {
  return (
    <div
      className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Subtle Swiss Architectural Coordinate Grid */}
      <svg
        className="absolute inset-0 w-full h-full text-on-surface/[0.045] dark:text-on-surface/[0.06]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="mg-swiss-grid"
            width="64"
            height="64"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 64 0 L 0 0 0 64"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#mg-swiss-grid)" />
      </svg>

      {/* Kinetic Editorial Orbit & Crosshair Vector */}
      <svg
        viewBox="0 0 560 560"
        fill="none"
        className="absolute -right-24 -top-24 w-[420px] h-[420px] md:w-[540px] md:h-[540px] opacity-80"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer dashed architectural orbit */}
        <g className="mg-orbit origin-center" style={{ transformOrigin: '280px 280px' }}>
          <circle
            cx="280"
            cy="280"
            r="238"
            className="stroke-on-surface/10"
            strokeWidth="1"
            strokeDasharray="6 10"
          />
          <circle cx="280" cy="42" r="3.5" className="fill-brand-orange" />
          <circle cx="518" cy="280" r="2.5" className="fill-on-surface/40" />
        </g>

        {/* Inner counter-rotating accent arc */}
        <g className="mg-orbit-reverse origin-center" style={{ transformOrigin: '280px 280px' }}>
          <circle
            cx="280"
            cy="280"
            r="176"
            className="stroke-brand-orange/35"
            strokeWidth="1.5"
            strokeDasharray="110 380 40 380"
            strokeLinecap="round"
          />
          <circle
            cx="280"
            cy="280"
            r="118"
            className="stroke-on-surface/10"
            strokeWidth="1"
            strokeDasharray="2 8"
          />
        </g>

        {/* Precision self-drawing crosshair axes */}
        <path
          d="M 280 96 L 280 464 M 96 280 L 464 280"
          className="stroke-on-surface/10 mg-draw-path"
          strokeWidth="1"
          pathLength={1}
        />
        <path
          d="M 264 280 L 296 280 M 280 264 L 280 296"
          className="stroke-brand-orange/70 mg-draw-path"
          strokeWidth="1.5"
          pathLength={1}
        />
      </svg>

      {/* Subtle self-drawing architectural corner bracket (bottom-left) */}
      <svg
        viewBox="0 0 180 180"
        fill="none"
        className="hidden md:block absolute bottom-6 left-6 w-36 h-36 opacity-70"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M 1 120 L 1 179 L 60 179"
          className="stroke-brand-orange/60 mg-draw-path"
          strokeWidth="1.5"
          pathLength={1}
        />
        <path
          d="M 14 140 L 14 166 L 40 166"
          className="stroke-on-surface/15 mg-draw-path"
          strokeWidth="1"
          pathLength={1}
        />
      </svg>

      {/* Lightweight GPU vertical editorial scanline */}
      <div className="mg-scanline absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-orange/35 to-transparent" />
    </div>
  );
}

interface KineticMarqueeProps {
  items: readonly string[];
  reverse?: boolean;
  accent?: boolean;
}

/**
 * Infinite dual-track horizontal running text powered strictly by CSS translate3d.
 * Zero main-thread JS per frame; seamless at any viewport width; pauses on hover.
 */
export function KineticMarquee({
  items,
  reverse = false,
  accent = false,
}: KineticMarqueeProps): React.JSX.Element {
  const trackClass = reverse ? 'mg-marquee-track-reverse' : 'mg-marquee-track';

  const renderTrack = (duplicate: boolean) => (
    <div
      className={`flex shrink-0 min-w-full items-center justify-around gap-8 px-4 ${trackClass}`}
      aria-hidden={duplicate || undefined}
    >
      {items.map((item) => (
        <span
          key={`${duplicate ? 'dup-' : ''}${item}`}
          className="inline-flex items-center gap-8 text-[11px] md:text-xs font-black uppercase tracking-[0.25em] whitespace-nowrap"
        >
          <span
            className={`transition-[color,transform] duration-200 hover:-translate-y-0.5 ${
              accent ? 'hover:text-black/75' : 'hover:text-on-surface'
            }`}
          >
            {item}
          </span>
          <span
            className={`w-1.5 h-1.5 inline-block mg-diamond ${
              accent ? 'bg-black/45' : 'bg-brand-orange'
            }`}
            aria-hidden="true"
          />
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={`w-full overflow-hidden border-y select-none ${
        accent
          ? 'bg-brand-orange text-black border-black/15 py-3.5'
          : 'bg-surface-default text-on-surface-variant border-outline py-4'
      }`}
    >
      <div className="mg-marquee-strip flex w-full overflow-hidden">
        {renderTrack(false)}
        {renderTrack(true)}
      </div>
    </div>
  );
}

interface RevealMaskProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Editorial masked typography reveal using composite-only transform.
 */
export function RevealMask({
  children,
  delay = 0,
  className = '',
}: RevealMaskProps): React.JSX.Element {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <m.span
        className="block"
        initial={{ y: '105%', opacity: 0.01 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.55, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </m.span>
    </span>
  );
}

interface ScrollDrawDividerProps {
  label?: string;
  index?: string;
}

/**
 * Minimal architectural section divider that draws across the viewport once on entry.
 */
export function ScrollDrawDivider({
  label,
  index,
}: ScrollDrawDividerProps): React.JSX.Element {
  return (
    <div
      className="max-w-7xl mx-auto px-6 md:px-12 py-2 flex items-center gap-4 select-none"
      aria-hidden="true"
    >
      {index && (
        <span className="font-mono text-[10px] font-bold tracking-[0.25em] text-brand-orange shrink-0">
          {index}
        </span>
      )}
      <div className="relative h-px flex-1 bg-outline overflow-hidden">
        <m.div
          className="absolute inset-0 bg-brand-orange/70 origin-left"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
        />
      </div>
      {label && (
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-on-surface-variant/70 shrink-0">
          {label}
        </span>
      )}
    </div>
  );
}

interface ParallaxFloatProps {
  children: React.ReactNode;
  distance?: number;
  className?: string;
}

/**
 * Scroll-linked GPU translateY drift using MotionValue directly (0 React re-renders).
 */
export function ParallaxFloat({
  children,
  distance = 28,
  className = '',
}: ParallaxFloatProps): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance]);

  return (
    <div ref={ref} className={className}>
      <m.div style={{ y }}>{children}</m.div>
    </div>
  );
}
