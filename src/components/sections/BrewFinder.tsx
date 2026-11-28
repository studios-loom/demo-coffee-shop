import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  ArrowRight,
  RotateCcw,
  Check,
  Coffee,
  Target,
  SunMedium,
  Zap,
  Wind,
  Cookie,
  Flower2,
  Flame,
  Mountain,
  CircleDot,
  Droplets,
  Snowflake,
} from 'lucide-react';
import {
  type Mood,
  type FlavorNote,
  type Style,
  recommendations,
  moodLabels,
  flavorLabels,
  styleLabels,
} from '../../data/brewer';
import { menuItems } from '../../data/menu';
import { useApp } from '../../context/AppContext';

const moodIcons: Record<Mood, React.ReactNode> = {
  focused: <Target size={20} strokeWidth={1.5} color="var(--color-accent-gold)" />,
  cozy: <SunMedium size={20} strokeWidth={1.5} color="var(--color-accent-gold)" />,
  kick: <Zap size={20} strokeWidth={1.5} color="var(--color-accent-gold)" />,
  crisp: <Wind size={20} strokeWidth={1.5} color="var(--color-accent-gold)" />,
};

const flavorIcons: Record<FlavorNote, React.ReactNode> = {
  chocolate: <Cookie size={20} strokeWidth={1.5} color="var(--color-accent-gold)" />,
  floral: <Flower2 size={20} strokeWidth={1.5} color="var(--color-accent-gold)" />,
  caramel: <Flame size={20} strokeWidth={1.5} color="var(--color-accent-gold)" />,
  bold: <Mountain size={20} strokeWidth={1.5} color="var(--color-accent-gold)" />,
};

const styleIcons: Record<Style, React.ReactNode> = {
  black: <CircleDot size={20} strokeWidth={1.5} color="var(--color-accent-gold)" />,
  milky: <Droplets size={20} strokeWidth={1.5} color="var(--color-accent-gold)" />,
  iced: <Snowflake size={20} strokeWidth={1.5} color="var(--color-accent-gold)" />,
};

export function BrewFinder() {
  const { openCustomizer } = useApp();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [selectedFlavor, setSelectedFlavor] = useState<FlavorNote | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<Style | null>(null);

  const reset = () => {
    setStep(1);
    setSelectedMood(null);
    setSelectedFlavor(null);
    setSelectedStyle(null);
  };

  // Find recommendation match or best fallback
  const match = recommendations.find(
    r =>
      (!selectedMood || r.mood === selectedMood) &&
      (!selectedFlavor || r.flavor === selectedFlavor) &&
      (!selectedStyle || r.style === selectedStyle)
  ) || recommendations[0];

  const matchedDrink = menuItems.find(m => m.id === match.menuItemId) || menuItems[0];

  return (
    <section id="brew-finder" className="w-full max-w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-24" style={{ background: 'var(--color-tinted)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
      <div style={{ maxWidth: 840, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.35rem 0.9rem',
            borderRadius: 999,
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            fontSize: '0.72rem',
            fontFamily: 'JetBrains Mono, monospace',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--color-text-secondary)',
            marginBottom: '0.75rem',
          }}>
            <Sparkles size={13} color="var(--color-accent-gold)" />
            Sensory Recommender
          </div>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2.3rem, 4.5vw, 3.5rem)', fontWeight: 400, margin: 0, color: 'var(--color-text-primary)' }}>
            Find Your Pour
          </h2>
          <p style={{ maxWidth: 480, margin: '0.75rem auto 0', color: 'var(--color-text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>
            Answer 3 quick sensory cues to discover the perfect bean profile, extraction style, and roast for your present headspace.
          </p>
        </div>

        {/* Wizard Card */}
        <div className="p-4 sm:p-8 rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-lg overflow-hidden">
          {/* Step Progress indicators */}
          {step < 4 && (
            <div className="flex items-center justify-center gap-2 sm:gap-4 mb-8 flex-wrap">
              {[1, 2, 3].map(s => (
                <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <div style={{
                    width: 26,
                    height: 26,
                    borderRadius: '50%',
                    background: step === s ? 'var(--color-accent-primary)' : step > s ? 'var(--color-tinted)' : 'transparent',
                    border: `1.5px solid ${step >= s ? 'var(--color-accent-primary)' : 'var(--color-border)'}`,
                    color: step === s ? 'var(--color-canvas)' : 'var(--color-text-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                  }}>
                    {step > s ? '✓' : s}
                  </div>
                  <span style={{ fontSize: '0.75rem', color: step === s ? 'var(--color-text-primary)' : 'var(--color-text-secondary)', fontWeight: step === s ? 600 : 400 }}>
                    {s === 1 ? 'Mood' : s === 2 ? 'Flavor Note' : 'Style'}
                  </span>
                  {s < 3 && <div style={{ width: 24, height: 1, background: 'var(--color-border)', marginLeft: '0.3rem' }} />}
                </div>
              ))}
            </div>
          )}

          {/* Steps Carousel / AnimatePresence */}
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
              >
                <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                  <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.6rem', margin: 0, color: 'var(--color-text-primary)' }}>
                    What is your present ritual or mood?
                  </h3>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.85rem' }}>
                  {(Object.keys(moodLabels) as Mood[]).map(m => (
                    <button
                      key={m}
                      onClick={() => {
                        setSelectedMood(m);
                        setStep(2);
                      }}
                      style={{
                        padding: '1.4rem 1rem',
                        borderRadius: 14,
                        border: '1px solid var(--color-border)',
                        background: selectedMood === m ? 'var(--color-tinted)' : 'var(--color-surface)',
                        cursor: 'pointer',
                        textAlign: 'center',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.6rem',
                        fontSize: '0.95rem',
                        fontWeight: 500,
                        color: 'var(--color-text-primary)',
                        fontFamily: 'Plus Jakarta Sans, sans-serif',
                        transition: 'all 0.2s',
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.borderColor = 'var(--color-accent-primary)';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.borderColor = 'var(--color-border)';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                      {moodIcons[m]}
                      <span>{moodLabels[m]}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
              >
                <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                  <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.6rem', margin: 0, color: 'var(--color-text-primary)' }}>
                    Which flavor family are you craving?
                  </h3>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.85rem' }}>
                  {(Object.keys(flavorLabels) as FlavorNote[]).map(f => (
                    <button
                      key={f}
                      onClick={() => {
                        setSelectedFlavor(f);
                        setStep(3);
                      }}
                      style={{
                        padding: '1.4rem 1rem',
                        borderRadius: 14,
                        border: '1px solid var(--color-border)',
                        background: selectedFlavor === f ? 'var(--color-tinted)' : 'var(--color-surface)',
                        cursor: 'pointer',
                        textAlign: 'center',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.6rem',
                        fontSize: '0.95rem',
                        fontWeight: 500,
                        color: 'var(--color-text-primary)',
                        fontFamily: 'Plus Jakarta Sans, sans-serif',
                        transition: 'all 0.2s',
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.borderColor = 'var(--color-accent-primary)';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.borderColor = 'var(--color-border)';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                      {flavorIcons[f]}
                      <span>{flavorLabels[f]}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
              >
                <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                  <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.6rem', margin: 0, color: 'var(--color-text-primary)' }}>
                    How would you like it served?
                  </h3>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.85rem' }}>
                  {(Object.keys(styleLabels) as Style[]).map(s => (
                    <button
                      key={s}
                      onClick={() => {
                        setSelectedStyle(s);
                        setStep(4);
                      }}
                      style={{
                        padding: '1.4rem 1rem',
                        borderRadius: 14,
                        border: '1px solid var(--color-border)',
                        background: selectedStyle === s ? 'var(--color-tinted)' : 'var(--color-surface)',
                        cursor: 'pointer',
                        textAlign: 'center',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.6rem',
                        fontSize: '0.95rem',
                        fontWeight: 500,
                        color: 'var(--color-text-primary)',
                        fontFamily: 'Plus Jakarta Sans, sans-serif',
                        transition: 'all 0.2s',
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.borderColor = 'var(--color-accent-primary)';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.borderColor = 'var(--color-border)';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                      {styleIcons[s]}
                      <span>{styleLabels[s]}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                style={{ textAlign: 'center', padding: '1rem 0' }}
              >
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.35rem 0.8rem',
                  borderRadius: 999,
                  background: 'var(--color-tinted)',
                  color: 'var(--color-accent-primary)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  marginBottom: '1rem',
                  border: '1px solid var(--color-border)',
                }}>
                  <Check size={14} />
                  Your Sensory Match
                </div>

                <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2.4rem', fontWeight: 600, color: 'var(--color-text-primary)', margin: '0 0 0.5rem' }}>
                  {matchedDrink.name}
                </h3>
                <p style={{ maxWidth: 500, margin: '0 auto 1.5rem', color: 'var(--color-text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                  "{match.reason}"
                </p>

                {/* Tasting notes */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                  {matchedDrink.tastingNotes.map(n => (
                    <span key={n} style={{
                      padding: '0.3rem 0.75rem',
                      borderRadius: 999,
                      background: 'var(--color-tinted)',
                      border: '1px solid var(--color-border)',
                      fontSize: '0.78rem',
                      color: 'var(--color-text-secondary)',
                    }}>
                      {n}
                    </span>
                  ))}
                </div>

                {/* CTAs */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => openCustomizer(matchedDrink)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.85rem 1.8rem',
                      borderRadius: 999,
                      background: 'var(--color-accent-primary)',
                      color: 'var(--color-canvas)',
                      border: 'none',
                      fontSize: '0.92rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      fontFamily: 'Plus Jakarta Sans, sans-serif',
                    }}
                  >
                    <Coffee size={17} />
                    Customise &amp; Pre-Order (₹{matchedDrink.price})
                    <ArrowRight size={16} />
                  </button>

                  <button
                    onClick={reset}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      padding: '0.85rem 1.4rem',
                      borderRadius: 999,
                      background: 'transparent',
                      color: 'var(--color-text-secondary)',
                      border: '1px solid var(--color-border)',
                      fontSize: '0.85rem',
                      cursor: 'pointer',
                      fontFamily: 'Plus Jakarta Sans, sans-serif',
                    }}
                  >
                    <RotateCcw size={14} />
                    Retake Quiz
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
