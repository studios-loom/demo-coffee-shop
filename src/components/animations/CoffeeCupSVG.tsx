import { SteamWisps } from './SteamWisps';

interface CoffeeCupSVGProps {
  size?: number;
}

export function CoffeeCupSVG({ size = 200 }: CoffeeCupSVGProps) {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: size,
        aspectRatio: '1 / 1',
        margin: '0 auto',
      }}
    >
      <svg
        viewBox="0 0 220 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Coffee cup illustration with gentle rising steam"
        style={{ width: '100%', height: '100%', display: 'block' }}
      >
        {/* Animated steam wisps directly rising from mug rim */}
        <SteamWisps />

        {/* Saucer */}
        <ellipse cx="110" cy="185" rx="78" ry="12" fill="var(--color-border)" />
        <ellipse cx="110" cy="183" rx="68" ry="8" fill="var(--color-tinted)" />

        {/* Cup body */}
        <path
          d="M60 110 L68 178 Q68 185 76 185 L144 185 Q152 185 152 178 L160 110 Z"
          fill="var(--color-surface)"
          stroke="var(--color-border)"
          strokeWidth="1.5"
        />

        {/* Cup top ellipse (opening rim) */}
        <ellipse cx="110" cy="110" rx="50" ry="10" fill="var(--color-canvas)" stroke="var(--color-border)" strokeWidth="1.5" />

        {/* Coffee surface */}
        <ellipse cx="110" cy="110" rx="46" ry="8" fill="#5C3A21" opacity="0.88" />

        {/* Latte art — delicate rosette / heart */}
        <path
          d="M100 108 Q104 104 110 108 Q116 104 120 108 Q120 115 110 120 Q100 115 100 108"
          fill="var(--color-accent-gold)"
          opacity="0.85"
        />

        {/* Handle */}
        <path
          d="M160 125 Q185 125 185 148 Q185 170 160 170"
          stroke="var(--color-border)"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M160 125 Q180 125 180 148 Q180 165 160 165"
          stroke="var(--color-surface)"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />

        {/* Cup logo — subtle roasted bean badge */}
        <ellipse cx="110" cy="150" rx="9" ry="6" fill="var(--color-tinted)" />
        <path d="M104 150 Q110 147 116 150" stroke="var(--color-accent-gold)" strokeWidth="1" fill="none" opacity="0.75" />
      </svg>
    </div>
  );
}
