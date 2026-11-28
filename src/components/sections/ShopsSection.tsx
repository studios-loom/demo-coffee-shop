import { motion } from 'motion/react';
import { MapPin, Clock, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { branches } from '../../data/branches';

export function ShopsSection() {
  const { darkMode, activeBranch, setActiveBranch } = useApp();

  return (
    <section id="shops" className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24" style={{ background: 'var(--color-canvas)' }}>
      <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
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
          <MapPin size={13} color="var(--color-accent-gold)" />
          Our Spaces
        </div>
        <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2.5rem, 5vw, 3.8rem)', fontWeight: 400, margin: 0, color: 'var(--color-text-primary)' }}>
          Lucknow Roasteries &amp; Studios
        </h2>
        <p style={{ maxWidth: 520, margin: '0.75rem auto 0', color: 'var(--color-text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
          Three quiet architectural retreats across the city. Each designed with natural lime wash, reclaimed teak, and dedicated workspaces.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '1.5rem' }}>
        {branches.map(branch => {
          const isActive = branch.id === activeBranch.id;

          const crowdColors = darkMode
            ? {
                quiet: { bg: '#16281D', text: '#A7F3D0', dot: '#10B981', label: 'Quiet' },
                moderate: { bg: '#2B2011', text: '#FDE68A', dot: '#F59E0B', label: 'Moderate' },
                lively: { bg: '#2D1414', text: '#FECACA', dot: '#EF4444', label: 'Lively' },
              }[branch.crowdLevel]
            : {
                quiet: { bg: '#ECFDF5', text: '#065F46', dot: '#10B981', label: 'Quiet' },
                moderate: { bg: '#FFFBEB', text: '#92400E', dot: '#F59E0B', label: 'Moderate' },
                lively: { bg: '#FEF2F2', text: '#991B1B', dot: '#EF4444', label: 'Lively' },
              }[branch.crowdLevel];

          return (
            <motion.div
              key={branch.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              style={{
                background: 'var(--color-surface)',
                borderRadius: 20,
                border: `1.5px solid ${isActive ? 'var(--color-accent-primary)' : 'var(--color-border)'}`,
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                boxShadow: isActive ? '0 12px 32px rgba(0,0,0,0.15)' : 'none',
              }}
            >
              {/* Active Badge */}
              {isActive && (
                <div style={{
                  position: 'absolute',
                  top: 16,
                  right: 16,
                  background: 'var(--color-tinted)',
                  color: 'var(--color-accent-primary)',
                  padding: '0.25rem 0.65rem',
                  borderRadius: 999,
                  fontSize: '0.72rem',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  border: '1px solid var(--color-border)',
                }}>
                  <Check size={12} />
                  Selected Branch
                </div>
              )}

              {/* Title & Area */}
              <div style={{ marginBottom: '1.25rem' }}>
                <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.75rem', fontWeight: 600, margin: '0 0 0.3rem', color: 'var(--color-text-primary)' }}>
                  {branch.name}
                </h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', color: 'var(--color-text-secondary)' }}>
                  <MapPin size={14} color="var(--color-accent-gold)" />
                  {branch.address}
                </div>
              </div>

              {/* Live Crowd & Wait Time Meter */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.85rem 1rem',
                background: crowdColors.bg,
                borderRadius: 12,
                marginBottom: '1.25rem',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: crowdColors.dot,
                    animation: 'pulse 1.8s infinite',
                  }} />
                  <span style={{ fontSize: '0.8rem', fontWeight: 600, color: crowdColors.text }}>
                    {crowdColors.label} Pace
                  </span>
                </div>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.78rem', color: crowdColors.text, fontWeight: 500 }}>
                  ~{branch.waitTime} min order wait
                </div>
              </div>

              {/* Tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.25rem' }}>
                {branch.tags.map(tag => (
                  <span key={tag} style={{
                    padding: '0.25rem 0.6rem',
                    borderRadius: 999,
                    background: 'var(--color-tinted)',
                    border: '1px solid var(--color-border)',
                    fontSize: '0.72rem',
                    color: 'var(--color-text-secondary)',
                  }}>
                    {tag}
                  </span>
                ))}
              </div>

              {/* Operating Hours */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem', color: 'var(--color-text-secondary)', marginBottom: '1.5rem', marginTop: 'auto' }}>
                <Clock size={13} />
                {branch.hours}
              </div>

              {/* Set as My Branch Button */}
              <button
                onClick={() => setActiveBranch(branch)}
                style={{
                  width: '100%',
                  padding: '0.8rem',
                  borderRadius: 10,
                  border: isActive ? '1px solid var(--color-accent-primary)' : '1px solid var(--color-border)',
                  background: isActive ? 'var(--color-accent-primary)' : 'var(--color-surface)',
                  color: isActive ? 'var(--color-canvas)' : 'var(--color-text-primary)',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.4rem',
                  transition: 'all 0.15s',
                }}
              >
                {isActive ? 'Current Branch Active' : 'Set as My Branch'}
              </button>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
