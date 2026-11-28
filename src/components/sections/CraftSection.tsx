import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Droplets, Gauge, Wheat, Thermometer, Timer, Scale, Compass } from 'lucide-react';
import { brewSpecs, type BrewMethod } from '../../data/brewing';
import { BrewDiagramSVG } from '../animations/BrewDiagramSVG';

export function CraftSection() {
  const [activeMethod, setActiveMethod] = useState<BrewMethod>('espresso');
  const activeSpec = brewSpecs.find(b => b.id === activeMethod) || brewSpecs[0];

  return (
    <section id="craft" className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24" style={{ background: 'var(--color-canvas)' }}>
      {/* 1. About Us: Editorial Story */}
      <div style={{ textAlign: 'center', marginBottom: '4.5rem' }}>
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
          <Compass size={13} color="var(--color-accent-gold)" />
          Our Philosophy
        </div>
        <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 400, margin: 0, color: 'var(--color-text-primary)', letterSpacing: '-0.02em' }}>
          Slow Coffee. Quiet Craft.
        </h2>
        <p style={{ maxWidth: 680, margin: '1.25rem auto 0', color: 'var(--color-text-secondary)', fontSize: '1.05rem', lineHeight: 1.8, fontWeight: 300 }}>
          In a world governed by rushing, Roast &amp; Still was founded as an antidote. We partner directly with family estates in Chikmagalur and Ratnagiri, roast on a restored vintage drum in Aliganj, and brew with patient precision. We believe great coffee demands space to breathe.
        </p>
      </div>

      {/* 2. What We Use Bento Grid */}
      <div style={{ marginBottom: '5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <span style={{ fontSize: '0.75rem', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--color-text-secondary)' }}>
            The Four Pillars of Extraction
          </span>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.25rem',
        }}>
          {/* Bento 1: Beans */}
          <div style={{
            background: 'var(--color-surface)',
            borderRadius: 20,
            padding: '1.75rem',
            border: '1px solid var(--color-border)',
            display: 'flex',
            flexDirection: 'column',
          }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--color-tinted)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-accent-primary)', marginBottom: '1.25rem' }}>
              <Wheat size={20} />
            </div>
            <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.4rem', fontWeight: 600, margin: '0 0 0.5rem', color: 'var(--color-text-primary)' }}>
              100% Indian Arabica
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, margin: 0 }}>
              Shade-grown specialty lots from high-altitude estates in Chikmagalur and Ratnagiri, harvested ripe and roasted to order.
            </p>
          </div>

          {/* Bento 2: Water */}
          <div style={{
            background: 'var(--color-surface)',
            borderRadius: 20,
            padding: '1.75rem',
            border: '1px solid var(--color-border)',
            display: 'flex',
            flexDirection: 'column',
          }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--color-tinted)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2563EB', marginBottom: '1.25rem' }}>
              <Droplets size={20} />
            </div>
            <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.4rem', fontWeight: 600, margin: '0 0 0.5rem', color: 'var(--color-text-primary)' }}>
              Remineralised Water
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, margin: 0 }}>
              Multi-stage reverse osmosis tailored with magnesium and calcium at 130–150 ppm TDS to unlock origin terroir without harsh bitterness.
            </p>
          </div>

          {/* Bento 3: Machinery */}
          <div style={{
            background: 'var(--color-surface)',
            borderRadius: 20,
            padding: '1.75rem',
            border: '1px solid var(--color-border)',
            display: 'flex',
            flexDirection: 'column',
          }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--color-tinted)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-accent-gold)', marginBottom: '1.25rem' }}>
              <Gauge size={20} />
            </div>
            <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.4rem', fontWeight: 600, margin: '0 0 0.5rem', color: 'var(--color-text-primary)' }}>
              La Marzocco &amp; Mahlkönig
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, margin: 0 }}>
              Custom Linea PB machines calibrated at 9 bars alongside EK43 single-dose grinders ensure sub-micron particle consistency.
            </p>
          </div>

          {/* Bento 4: Milk */}
          <div style={{
            background: 'var(--color-surface)',
            borderRadius: 20,
            padding: '1.75rem',
            border: '1px solid var(--color-border)',
            display: 'flex',
            flexDirection: 'column',
          }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--color-tinted)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#D97706', marginBottom: '1.25rem' }}>
              <Sparkles size={20} />
            </div>
            <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.4rem', fontWeight: 600, margin: '0 0 0.5rem', color: 'var(--color-text-primary)' }}>
              Dairy &amp; Barista Oat
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, margin: 0 }}>
              Grass-fed whole milk from local Awadh family farms steamed to silky 62°C microfoam, plus premium barista oat with clean sweetness.
            </p>
          </div>
        </div>
      </div>

      {/* 3. Interactive Brewing Method Switcher */}
      <div className="p-4 sm:p-10 rounded-3xl border border-[var(--color-border)] bg-[var(--color-tinted)]">
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <span style={{ fontSize: '0.72rem', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-text-secondary)' }}>
            Extraction Science
          </span>
          <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2.2rem', margin: '0.4rem 0 0', color: 'var(--color-text-primary)' }}>
            Brewing Method Anatomy
          </h3>
        </div>

        {/* Method Switcher Buttons */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
          {brewSpecs.map(spec => (
            <button
              key={spec.id}
              onClick={() => setActiveMethod(spec.id)}
              style={{
                position: 'relative',
                padding: '0.65rem 1.4rem',
                borderRadius: 999,
                border: 'none',
                background: activeMethod === spec.id ? 'var(--color-accent-primary)' : 'var(--color-surface)',
                color: activeMethod === spec.id ? 'var(--color-canvas)' : 'var(--color-text-secondary)',
                fontSize: '0.85rem',
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                transition: 'all 0.2s',
                boxShadow: activeMethod === spec.id ? '0 4px 12px rgba(0,0,0,0.15)' : 'none',
              }}
            >
              {spec.label}
            </button>
          ))}
        </div>

        {/* Spec Display & Diagram */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSpec.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center"
          >
            {/* SVG Diagram Canvas */}
            <div className="p-4 sm:p-8 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] flex flex-col items-center justify-center min-w-0">
              <BrewDiagramSVG method={activeSpec.id} />
              <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                <span style={{ fontSize: '0.72rem', fontFamily: 'JetBrains Mono, monospace', color: 'var(--color-accent-gold)', textTransform: 'uppercase', fontWeight: 600 }}>
                  {activeSpec.flavorProfile}
                </span>
                <p style={{ margin: '0.4rem 0 0', fontSize: '0.82rem', color: 'var(--color-text-secondary)', maxWidth: 320, lineHeight: 1.5 }}>
                  {activeSpec.description}
                </p>
              </div>
            </div>

            {/* Technical Specs Dashboard */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 min-w-0">
              {/* Grind Size with Meter */}
              <div style={{ background: 'var(--color-surface)', padding: '1.25rem', borderRadius: 16, border: '1px solid var(--color-border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.7rem', color: 'var(--color-text-secondary)', textTransform: 'uppercase', fontFamily: 'JetBrains Mono, monospace' }}>
                  <Scale size={13} />
                  Grind Size
                </div>
                <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.5rem', fontWeight: 600, color: 'var(--color-text-primary)', margin: '0.3rem 0' }}>
                  {activeSpec.grindLabel}
                </div>
                {/* 10-dot scale */}
                <div style={{ display: 'flex', gap: '4px', marginTop: '0.5rem' }}>
                  {Array.from({ length: 10 }).map((_, i) => (
                    <div
                      key={i}
                      style={{
                        flex: 1,
                        height: 5,
                        borderRadius: 2,
                        background: i < activeSpec.grindSize ? 'var(--color-accent-primary)' : 'var(--color-border)',
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Water Temp */}
              <div style={{ background: 'var(--color-surface)', padding: '1.25rem', borderRadius: 16, border: '1px solid var(--color-border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.7rem', color: 'var(--color-text-secondary)', textTransform: 'uppercase', fontFamily: 'JetBrains Mono, monospace' }}>
                  <Thermometer size={13} />
                  Water Temp
                </div>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '1.5rem', fontWeight: 600, color: 'var(--color-text-primary)', margin: '0.3rem 0' }}>
                  {activeSpec.waterTemp}°C
                </div>
                <span style={{ fontSize: '0.72rem', color: 'var(--color-text-secondary)' }}>
                  {activeSpec.waterTemp > 90 ? 'Near boiling soft water' : 'Refrigerated cold extraction'}
                </span>
              </div>

              {/* Extraction Time */}
              <div style={{ background: 'var(--color-surface)', padding: '1.25rem', borderRadius: 16, border: '1px solid var(--color-border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.7rem', color: 'var(--color-text-secondary)', textTransform: 'uppercase', fontFamily: 'JetBrains Mono, monospace' }}>
                  <Timer size={13} />
                  Extraction Time
                </div>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '1.15rem', fontWeight: 600, color: 'var(--color-text-primary)', margin: '0.3rem 0' }}>
                  {activeSpec.extractionTime}
                </div>
                <span style={{ fontSize: '0.72rem', color: 'var(--color-text-secondary)' }}>
                  Strict timing window
                </span>
              </div>

              {/* Brew Ratio */}
              <div style={{ background: 'var(--color-surface)', padding: '1.25rem', borderRadius: 16, border: '1px solid var(--color-border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.7rem', color: 'var(--color-text-secondary)', textTransform: 'uppercase', fontFamily: 'JetBrains Mono, monospace' }}>
                  <Compass size={13} />
                  Brew Ratio
                </div>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '1.15rem', fontWeight: 600, color: 'var(--color-text-primary)', margin: '0.3rem 0' }}>
                  {activeSpec.brewRatio}
                </div>
                <span style={{ fontSize: '0.72rem', color: 'var(--color-text-secondary)' }}>
                  Gram-precision scale
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
