import { motion } from 'motion/react';
import type { BrewMethod } from '../../data/brewing';

interface BrewDiagramSVGProps {
  method: BrewMethod;
}

function EspressoDiagram() {
  return (
    <svg width="140" height="120" viewBox="0 0 140 120" fill="none">
      {/* Portafilter */}
      <rect x="30" y="10" width="80" height="40" rx="4" fill="var(--color-accent-primary)" />
      <ellipse cx="70" cy="50" rx="40" ry="8" fill="var(--color-border)" />
      {/* Espresso drops */}
      {[55, 70, 85].map((x, i) => (
        <motion.path
          key={x}
          d={`M${x} 60 L${x} 85`}
          stroke="var(--color-accent-gold)"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: [0, 1, 0] }}
          transition={{ duration: 1.2, delay: i * 0.3, repeat: Infinity, ease: 'easeIn' }}
        />
      ))}
      {/* Cup */}
      <path d="M50 90 L55 110 Q55 115 60 115 L80 115 Q85 115 85 110 L90 90Z" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1" />
      <ellipse cx="70" cy="90" rx="20" ry="4" fill="var(--color-canvas)" stroke="var(--color-border)" strokeWidth="1" />
      <ellipse cx="70" cy="90" rx="17" ry="3" fill="var(--color-accent-primary)" opacity="0.8" />
    </svg>
  );
}

function V60Diagram() {
  return (
    <svg width="140" height="120" viewBox="0 0 140 120" fill="none">
      {/* Dripper cone */}
      <path d="M30 20 L70 80 L110 20Z" fill="var(--color-tinted)" stroke="var(--color-border)" strokeWidth="1.5" />
      {/* Spiral ribs */}
      {[35, 50, 65, 80, 95].map((x, i) => (
        <line key={i} x1={x} y1={25 + i * 8} x2={x + 10} y2={30 + i * 8} stroke="var(--color-accent-gold)" strokeWidth="0.8" opacity="0.6" />
      ))}
      {/* Pour water */}
      <motion.path
        d="M60 5 Q65 15 70 20"
        stroke="#93C5FD"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: [0, 0.7, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeIn' }}
      />
      {/* Carafe */}
      <path d="M55 85 L60 115 Q60 118 65 118 L75 118 Q80 118 80 115 L85 85Z" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1" />
    </svg>
  );
}

function FrenchPressDiagram() {
  return (
    <svg width="140" height="120" viewBox="0 0 140 120" fill="none">
      {/* Body */}
      <rect x="40" y="20" width="60" height="85" rx="4" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1.5" />
      {/* Coffee */}
      <rect x="41" y="85" width="58" height="20" rx="2" fill="var(--color-accent-primary)" opacity="0.6" />
      {/* Plunger rod */}
      <line x1="70" y1="10" x2="70" y2="85" stroke="var(--color-text-secondary)" strokeWidth="3" strokeLinecap="round" />
      {/* Plunger disk */}
      <motion.rect
        x="45" y="80" width="50" height="5" rx="2" fill="var(--color-accent-primary)"
        initial={{ y: 20 }}
        animate={{ y: 80 }}
        transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut', repeatDelay: 1 }}
      />
      {/* Handle top */}
      <rect x="55" y="8" width="30" height="6" rx="3" fill="var(--color-border)" />
    </svg>
  );
}

function ColdBrewDiagram() {
  return (
    <svg width="140" height="120" viewBox="0 0 140 120" fill="none">
      {/* Mason jar */}
      <rect x="35" y="25" width="70" height="85" rx="6" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1.5" />
      <rect x="45" y="20" width="50" height="10" rx="3" fill="var(--color-tinted)" />
      {/* Coffee liquid */}
      <motion.rect
        x="36" y="60" width="68" height="49" rx="4" fill="var(--color-accent-primary)" opacity="0.5"
        initial={{ height: 0, y: 109 }}
        animate={{ height: 49, y: 60 }}
        transition={{ duration: 2.5, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut', repeatDelay: 2 }}
      />
      {/* Bubbles */}
      {[55, 70, 85].map((x, i) => (
        <motion.circle
          key={x}
          cx={x} cy={90} r="3"
          fill="var(--color-accent-gold)" opacity="0.5"
          initial={{ cy: 100, opacity: 0 }}
          animate={{ cy: 65, opacity: [0, 0.5, 0] }}
          transition={{ duration: 2, delay: i * 0.6, repeat: Infinity, ease: 'easeOut' }}
        />
      ))}
      {/* Ice cubes */}
      <rect x="50" y="30" width="12" height="12" rx="2" fill="#BAE6FD" opacity="0.5" />
      <rect x="68" y="35" width="10" height="10" rx="2" fill="#BAE6FD" opacity="0.4" />
      <rect x="82" y="28" width="11" height="11" rx="2" fill="#BAE6FD" opacity="0.45" />
    </svg>
  );
}

export function BrewDiagramSVG({ method }: BrewDiagramSVGProps) {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 120 }}>
      {method === 'espresso' && <EspressoDiagram />}
      {method === 'v60' && <V60Diagram />}
      {method === 'frenchpress' && <FrenchPressDiagram />}
      {method === 'coldbrew' && <ColdBrewDiagram />}
    </div>
  );
}
