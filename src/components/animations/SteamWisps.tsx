import { motion } from 'motion/react';

interface WispProps {
  delay: number;
  x: number;
}

function Wisp({ delay, x }: WispProps) {
  // Starts directly at the mug's top rim (cy = 104) and gently rises upward
  return (
    <motion.path
      d={`M${x} 104 Q${x + 8} 82 ${x - 6} 60 Q${x + 10} 38 ${x} 20`}
      stroke="var(--color-text-secondary)"
      strokeWidth="1.75"
      strokeLinecap="round"
      fill="none"
      initial={{ pathLength: 0, opacity: 0, y: 0 }}
      animate={{
        pathLength: [0, 1, 1],
        opacity: [0, 0.45, 0],
        y: [0, -10, -22],
      }}
      transition={{
        duration: 2.8,
        delay,
        repeat: Infinity,
        ease: 'easeOut',
        repeatDelay: 0.4,
      }}
    />
  );
}

export function SteamWisps() {
  const prefersReduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return null;

  return (
    <g aria-hidden="true" style={{ pointerEvents: 'none' }}>
      <Wisp delay={0} x={96} />
      <Wisp delay={0.9} x={110} />
      <Wisp delay={1.8} x={124} />
    </g>
  );
}
