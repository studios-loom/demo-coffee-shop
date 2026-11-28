import { motion, AnimatePresence } from 'motion/react';
import { X, Award, Sparkles, RefreshCw } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CoffeeBeanSVG } from '../animations/CoffeeBeanSVG';

export function LoyaltyModal() {
  const { darkMode, loyalty, loyaltyOpen, setLoyaltyOpen, redeemFree, addStamp } = useApp();

  if (!loyaltyOpen) return null;

  const totalSlots = 6;
  const isComplete = loyalty.stamps >= totalSlots;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setLoyaltyOpen(false)}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(20,14,11,0.65)',
          backdropFilter: 'blur(4px)',
          zIndex: 85,
        }}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: 'spring', stiffness: 350, damping: 28 }}
        style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 90,
          width: '90%',
          maxWidth: 440,
          background: 'var(--color-surface)',
          borderRadius: 20,
          border: '1px solid var(--color-border)',
          boxShadow: '0 24px 60px rgba(0,0,0,0.3)',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div style={{
          padding: '1.5rem',
          borderBottom: '1px solid var(--color-border)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'var(--color-tinted)',
        }}>
          <div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.68rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-accent-gold)', marginBottom: '0.2rem' }}>
              Digital Pass
            </div>
            <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.6rem', fontWeight: 600, color: 'var(--color-text-primary)', margin: 0 }}>
              Loyalty Stamp Card
            </h3>
          </div>
          <button
            onClick={() => setLoyaltyOpen(false)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--color-text-secondary)',
              padding: '0.4rem',
            }}
          >
            <X size={22} />
          </button>
        </div>

        {/* Card Body */}
        <div style={{ padding: '2rem 1.5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
              Collect 5 stamps on your favourite brews.
              <br />
              <strong style={{ color: 'var(--color-text-primary)' }}>Your 6th specialty coffee is on the house.</strong>
            </p>
          </div>

          {/* 6-Slot Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1rem',
            padding: '1.5rem',
            background: 'var(--color-canvas)',
            borderRadius: 16,
            border: '1.5px dashed var(--color-border)',
            marginBottom: '1.5rem',
          }}>
            {Array.from({ length: totalSlots }).map((_, index) => {
              const isStamped = index < loyalty.stamps;
              const isReward = index === totalSlots - 1;

              return (
                <div
                  key={index}
                  style={{
                    aspectRatio: '1',
                    borderRadius: 14,
                    border: isStamped
                      ? '1.5px solid var(--color-accent-primary)'
                      : '1.5px dashed var(--color-border)',
                    background: isStamped
                      ? 'var(--color-tinted)'
                      : isReward
                      ? darkMode ? '#332318' : '#FFFBEB'
                      : 'var(--color-surface)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {isStamped ? (
                    <motion.div
                      initial={{ scale: 2.2, opacity: 0, rotate: -25 }}
                      animate={{ scale: 1, opacity: 1, rotate: index % 2 === 0 ? 8 : -12 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
                    >
                      <CoffeeBeanSVG size={32} color={darkMode ? '#D4A977' : '#5C3A21'} />
                      <span style={{ fontSize: '0.62rem', fontFamily: 'JetBrains Mono, monospace', color: 'var(--color-accent-gold)', fontWeight: 700, marginTop: 4 }}>
                        #{index + 1}
                      </span>
                    </motion.div>
                  ) : isReward ? (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#D4A977' }}>
                      <Award size={22} />
                      <span style={{ fontSize: '0.62rem', fontWeight: 600, marginTop: 2 }}>FREE</span>
                    </div>
                  ) : (
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.8rem', color: 'var(--color-border)' }}>
                      {index + 1}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Unlock State or Progress */}
          {isComplete ? (
            <div style={{
              padding: '1rem',
              background: darkMode ? '#1A2E22' : '#ECFDF5',
              border: `1px solid ${darkMode ? '#2C5A3E' : '#A7F3D0'}`,
              borderRadius: 12,
              textAlign: 'center',
              marginBottom: '1rem',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: darkMode ? '#A7F3D0' : '#065F46', fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.3rem' }}>
                <Sparkles size={16} />
                Reward Unlocked! Free Drink Available
              </div>
              <p style={{ margin: 0, fontSize: '0.78rem', color: darkMode ? '#86EFAC' : '#047857' }}>
                Show this digital card at any Lucknow branch counter to claim your free slow coffee.
              </p>
              <button
                onClick={redeemFree}
                style={{
                  marginTop: '0.75rem',
                  padding: '0.5rem 1.25rem',
                  borderRadius: 999,
                  background: '#059669',
                  color: 'white',
                  border: 'none',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                }}
              >
                Redeem Free Coffee (Demo Reset)
              </button>
            </div>
          ) : (
            <div style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
              {loyalty.stamps} of 6 stamps stamped · {6 - loyalty.stamps} more order{6 - loyalty.stamps > 1 ? 's' : ''} to free brew
            </div>
          )}

          {/* Demo button to add stamp manually */}
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1.25rem' }}>
            <button
              onClick={addStamp}
              disabled={isComplete}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.45rem 0.9rem',
                borderRadius: 999,
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                color: 'var(--color-text-secondary)',
                fontSize: '0.75rem',
                cursor: isComplete ? 'not-allowed' : 'pointer',
                fontFamily: 'Plus Jakarta Sans, sans-serif',
              }}
            >
              <RefreshCw size={12} />
              Simulate Adding +1 Stamp (Demo)
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
