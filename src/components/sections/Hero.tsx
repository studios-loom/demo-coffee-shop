import { useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { ArrowRight, Coffee } from 'lucide-react';
import { CoffeeCupSVG } from '../animations/CoffeeCupSVG';
import { useApp } from '../../context/AppContext';

function AnimatedHeadline() {
  const words = ['Slow', 'Coffee.', 'Quiet', 'Craft.'];
  return (
    <div style={{ overflow: 'hidden', width: '100%', maxWidth: '100%' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0 0.5rem', justifyContent: 'center' }}>
        {words.map((word, i) => (
          <motion.span
            key={word}
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{
              display: 'block',
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(2.2rem, 7.5vw, 6.5rem)',
              fontWeight: 300,
              lineHeight: 1.05,
              color: 'var(--color-text-primary)',
              letterSpacing: '-0.02em',
            }}
          >
            {word}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  const { activeBranch } = useApp();
  const heroRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      mouseX.set(((e.clientX - rect.left - rect.width / 2) / rect.width) * 18);
      mouseY.set(((e.clientY - rect.top - rect.height / 2) / rect.height) * 18);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="w-full max-w-full px-4 sm:px-6"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: '7.5rem',
        paddingBottom: '3.5rem',
        position: 'relative',
        background: 'var(--color-canvas)',
        textAlign: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Subtle radial gradient background */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse 60% 60% at 50% 40%, rgba(198,156,109,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Branch wait time indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.4rem 1rem',
          borderRadius: 999,
          border: '1px solid var(--color-border)',
          background: 'var(--color-surface)',
          marginBottom: '2rem',
          fontSize: '0.78rem',
          color: 'var(--color-text-secondary)',
          fontFamily: 'JetBrains Mono, monospace',
          letterSpacing: '0.04em',
        }}
      >
        <span style={{
          width: 7, height: 7, borderRadius: '50%',
          background: activeBranch.crowdLevel === 'quiet' ? '#22c55e' : activeBranch.crowdLevel === 'moderate' ? '#f59e0b' : '#ef4444',
          animation: 'pulse 2s infinite',
        }} />
        {activeBranch.shortName} · {activeBranch.waitTime} min wait · Now Open
      </motion.div>

      {/* Main Headline */}
      <AnimatedHeadline />

      {/* Sub-tagline */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        style={{
          fontFamily: 'Plus Jakarta Sans, sans-serif',
          fontSize: 'clamp(0.95rem, 2.2vw, 1.1rem)',
          color: 'var(--color-text-secondary)',
          maxWidth: 480,
          lineHeight: 1.7,
          margin: '1.25rem auto 2.25rem',
          fontWeight: 300,
        }}
      >
        Single-origin Indian estates. La Marzocco precision. Unhurried spaces.
        Coffee made the way it deserves to be.
      </motion.p>

      {/* CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.75, duration: 0.5 }}
        style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}
      >
        <button
          onClick={() => { document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' }); }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.85rem 1.75rem',
            borderRadius: 999,
            background: 'var(--color-accent-primary)',
            color: 'var(--color-canvas)',
            border: 'none',
            fontSize: '0.9rem',
            fontWeight: 600,
            cursor: 'pointer',
            fontFamily: 'Plus Jakarta Sans, sans-serif',
            letterSpacing: '0.01em',
            transition: 'transform 0.2s, opacity 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; }}
        >
          <Coffee size={16} />
          Pre-Order Coffee
          <ArrowRight size={15} />
        </button>

        <button
          onClick={() => document.getElementById('seat-booking')?.scrollIntoView({ behavior: 'smooth' })}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.85rem 1.75rem',
            borderRadius: 999,
            background: 'var(--color-surface)',
            color: 'var(--color-text-primary)',
            border: '1px solid var(--color-border)',
            fontSize: '0.9rem',
            fontWeight: 500,
            cursor: 'pointer',
            fontFamily: 'Plus Jakarta Sans, sans-serif',
            transition: 'border-color 0.2s, transform 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--color-accent-gold)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.transform = 'translateY(0)'; }}
        >
          Book a Chair
        </button>
      </motion.div>

      {/* Coffee Cup Visual with parallax & cohesive spring hover lift */}
      <motion.div
        style={{ marginTop: '3.5rem', width: '100%', maxWidth: 220, x: springX, y: springY }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          whileHover={{ y: -12 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          style={{ width: '100%', cursor: 'pointer' }}
          title="Roast & Still Handcrafted Pour"
        >
          <CoffeeCupSVG size={200} />
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.4rem',
        }}
      >
        <span style={{ fontSize: '0.68rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-text-secondary)', fontFamily: 'JetBrains Mono, monospace' }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ width: 1, height: 28, background: 'var(--color-border)' }}
        />
      </motion.div>
    </section>
  );
}
