import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { CoffeeBeanSVG } from './CoffeeBeanSVG';
import { useApp } from '../../context/AppContext';

const origins = ['Chikmagalur · Karnataka', 'Coorg · Karnataka', 'Ratnagiri · Maharashtra', 'Araku · Andhra Pradesh', 'Wayanad · Kerala'];
const milestones = ['100% Arabica', 'Small-Batch Roasted', 'Ethically Sourced', 'Direct Trade', 'Single-Origin'];

export function HorizontalBeanRibbon() {
  const { darkMode } = useApp();
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Calm, slow spring physics
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 45, damping: 25, mass: 0.8 });

  // Significantly reduced travel distance for slow, calm glide
  const x1 = useTransform(smoothProgress, [0, 1], ['0%', '-12%']);
  const x2 = useTransform(smoothProgress, [0, 1], ['-12%', '0%']);

  const prefersReduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <div
      ref={sectionRef}
      style={{
        width: '100%',
        overflow: 'hidden',
        padding: '2.5rem 0',
        background: 'var(--color-tinted)',
        borderTop: '1px solid var(--color-border)',
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      {/* Track 1 — slides left gently */}
      <motion.div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '3rem',
          width: 'max-content',
          x: prefersReduced ? '0%' : x1,
          marginBottom: '1.25rem',
          paddingLeft: '2rem',
        }}
      >
        {[...Array(3)].fill(null).flatMap((_, rep) =>
          origins.map((origin, i) => (
            <div key={`${rep}-${i}`} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', whiteSpace: 'nowrap' }}>
              <CoffeeBeanSVG size={26} color={darkMode ? '#D4A977' : '#5C3A21'} opacity={0.8} />
              <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.15rem', color: 'var(--color-text-secondary)', letterSpacing: '0.02em' }}>
                {origin}
              </span>
            </div>
          ))
        )}
      </motion.div>

      {/* Track 2 — slides right gently */}
      <motion.div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '3rem',
          width: 'max-content',
          x: prefersReduced ? '-12%' : x2,
          paddingLeft: '2rem',
        }}
      >
        {[...Array(4)].fill(null).flatMap((_, rep) =>
          milestones.map((milestone, i) => (
            <div key={`${rep}-${i}`} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', whiteSpace: 'nowrap' }}>
              <div style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: 'var(--color-accent-gold)',
                flexShrink: 0,
              }} />
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.78rem', color: 'var(--color-text-secondary)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                {milestone}
              </span>
            </div>
          ))
        )}
      </motion.div>
    </div>
  );
}
