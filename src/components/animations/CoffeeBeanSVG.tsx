interface CoffeeBeanSVGProps {
  size?: number;
  color?: string;
  opacity?: number;
  className?: string;
}

export function CoffeeBeanSVG({ size = 48, color = '#5C3A21', opacity = 1, className = '' }: CoffeeBeanSVGProps) {
  return (
    <svg
      width={size}
      height={size * 0.65}
      viewBox="0 0 48 31"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ opacity }}
      aria-hidden="true"
    >
      {/* Bean body */}
      <ellipse cx="24" cy="15.5" rx="22" ry="14" fill={color} />
      {/* Highlight */}
      <ellipse cx="16" cy="9" rx="6" ry="3.5" fill="white" opacity="0.12" transform="rotate(-20 16 9)" />
      {/* Center seam */}
      <path
        d="M6 15.5 Q14 8 24 15.5 Q34 23 42 15.5"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.35"
      />
      {/* Shadow edge */}
      <ellipse cx="24" cy="15.5" rx="22" ry="14" stroke={color} strokeWidth="0" fill="none" />
    </svg>
  );
}
