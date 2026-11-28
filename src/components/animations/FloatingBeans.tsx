import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { CoffeeBeanSVG } from './CoffeeBeanSVG';
import { useApp } from '../../context/AppContext';

interface BeanConfig {
  id: number;
  x: string; // CSS percent
  initialY: number;
  size: number;
  color: string;
  darkColor: string;
  opacity: number;
  depth: number; // 1=foreground, 2=mid, 3=background
  rotateStart: number;
  rotateEnd: number;
  xDrift: number; // how much to drift horizontally
  scrollMultiplier: number;
}

const beanConfigs: BeanConfig[] = [
  { id: 1, x: '8%', initialY: 120, size: 52, color: '#5C3A21', darkColor: '#D4A977', opacity: 0.85, depth: 1, rotateStart: -15, rotateEnd: 45, xDrift: 20, scrollMultiplier: 0.4 },
  { id: 2, x: '22%', initialY: 280, size: 36, color: '#6B5446', darkColor: '#C69C6D', opacity: 0.65, depth: 2, rotateStart: 20, rotateEnd: -60, xDrift: -30, scrollMultiplier: 0.25 },
  { id: 3, x: '38%', initialY: 80, size: 28, color: '#5C3A21', darkColor: '#B88B58', opacity: 0.45, depth: 3, rotateStart: -35, rotateEnd: 90, xDrift: 15, scrollMultiplier: 0.15 },
  { id: 4, x: '55%', initialY: 350, size: 44, color: '#5C3A21', darkColor: '#D4A977', opacity: 0.75, depth: 1, rotateStart: 10, rotateEnd: 140, xDrift: -20, scrollMultiplier: 0.35 },
  { id: 5, x: '68%', initialY: 180, size: 32, color: '#6B5446', darkColor: '#C69C6D', opacity: 0.55, depth: 2, rotateStart: -20, rotateEnd: 70, xDrift: 25, scrollMultiplier: 0.2 },
  { id: 6, x: '78%', initialY: 60, size: 24, color: '#5C3A21', darkColor: '#B88B58', opacity: 0.4, depth: 3, rotateStart: 35, rotateEnd: -40, xDrift: -15, scrollMultiplier: 0.12 },
  { id: 7, x: '88%', initialY: 220, size: 48, color: '#5C3A21', darkColor: '#D4A977', opacity: 0.8, depth: 1, rotateStart: -10, rotateEnd: 110, xDrift: 30, scrollMultiplier: 0.38 },
  { id: 8, x: '15%', initialY: 480, size: 30, color: '#6B5446', darkColor: '#C69C6D', opacity: 0.6, depth: 2, rotateStart: 25, rotateEnd: -80, xDrift: -18, scrollMultiplier: 0.22 },
  { id: 9, x: '48%', initialY: 540, size: 20, color: '#5C3A21', darkColor: '#B88B58', opacity: 0.35, depth: 3, rotateStart: -40, rotateEnd: 60, xDrift: 10, scrollMultiplier: 0.1 },
  { id: 10, x: '92%', initialY: 400, size: 38, color: '#5C3A21', darkColor: '#D4A977', opacity: 0.7, depth: 1, rotateStart: 15, rotateEnd: -30, xDrift: -25, scrollMultiplier: 0.3 },
];

function Bean({ config, scrollY, darkMode }: { config: BeanConfig; scrollY: ReturnType<typeof useSpring>; darkMode: boolean }) {
  const y = useTransform(scrollY, [0, 1], [config.initialY, config.initialY - 300 * config.scrollMultiplier]);
  const rotate = useTransform(scrollY, [0, 1], [config.rotateStart, config.rotateEnd]);
  const x = useTransform(scrollY, [0, 1], [0, config.xDrift]);

  const springY = useSpring(y, { stiffness: 80, damping: 24 });
  const springRotate = useSpring(rotate, { stiffness: 60, damping: 20 });
  const springX = useSpring(x, { stiffness: 70, damping: 22 });

  return (
    <motion.div
      style={{
        position: 'absolute',
        left: config.x,
        top: 0,
        y: springY,
        x: springX,
        rotate: springRotate,
        zIndex: 4 - config.depth,
      }}
      aria-hidden="true"
    >
      <CoffeeBeanSVG
        size={config.size}
        color={darkMode ? config.darkColor : config.color}
        opacity={config.opacity}
      />
    </motion.div>
  );
}

export function FloatingBeans() {
  const { darkMode } = useApp();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });

  // Check prefers-reduced-motion safely
  const prefersReduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return null;

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
        overflow: 'hidden',
      }}
      aria-hidden="true"
    >
      {beanConfigs.map(config => (
        <Bean key={config.id} config={config} scrollY={smoothProgress} darkMode={darkMode} />
      ))}
    </div>
  );
}
