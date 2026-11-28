import { motion } from 'motion/react';
import { useApp } from '../../context/AppContext';

export function ThemeToggle() {
  const { darkMode, toggleDarkMode } = useApp();

  return (
    <button
      onClick={toggleDarkMode}
      type="button"
      role="switch"
      aria-checked={darkMode}
      aria-label={`Switch to ${darkMode ? 'light' : 'dark'} mode`}
      title={`Switch to ${darkMode ? 'light' : 'dark'} mode`}
      style={{
        position: 'relative',
        width: 54,
        height: 28,
        borderRadius: 999,
        background: darkMode ? '#261B15' : '#F3EDE6',
        border: `1.5px solid ${darkMode ? '#36271F' : '#E8DFD5'}`,
        cursor: 'pointer',
        padding: 2,
        display: 'flex',
        alignItems: 'center',
        justifyContent: darkMode ? 'flex-end' : 'flex-start',
        outline: 'none',
        transition: 'background 0.25s, border-color 0.25s',
      }}
    >
      {/* Background hint markings */}
      <span
        style={{
          position: 'absolute',
          left: 7,
          fontSize: '0.65rem',
          color: '#C69C6D',
          opacity: darkMode ? 0.35 : 0.85,
          userSelect: 'none',
          pointerEvents: 'none',
          lineHeight: 1,
        }}
      >
        ☼
      </span>
      <span
        style={{
          position: 'absolute',
          right: 8,
          fontSize: '0.65rem',
          color: '#D4A977',
          opacity: darkMode ? 0.9 : 0.35,
          userSelect: 'none',
          pointerEvents: 'none',
          lineHeight: 1,
        }}
      >
        ☾
      </span>

      {/* Tactile Coffee Bean Thumb */}
      <motion.div
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 28 }}
        style={{
          width: 22,
          height: 22,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <motion.svg
          width="20"
          height="14"
          viewBox="0 0 48 31"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          animate={{
            rotate: darkMode ? 180 : 0,
            scale: [1, 0.9, 1],
          }}
          transition={{ duration: 0.35 }}
        >
          {/* Bean Body */}
          <ellipse
            cx="24"
            cy="15.5"
            rx="22"
            ry="14"
            fill={darkMode ? '#D4A977' : '#5C3A21'}
          />
          {/* Highlight */}
          <ellipse
            cx="16"
            cy="9"
            rx="6"
            ry="3.5"
            fill="white"
            opacity={darkMode ? 0.35 : 0.2}
            transform="rotate(-20 16 9)"
          />
          {/* Curved Center Seam */}
          <path
            d="M6 15.5 Q14 8 24 15.5 Q34 23 42 15.5"
            stroke={darkMode ? '#1E1511' : '#FAF8F5'}
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
            opacity={0.8}
          />
        </motion.svg>
      </motion.div>
    </button>
  );
}
