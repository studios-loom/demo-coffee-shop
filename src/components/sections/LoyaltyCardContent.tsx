import { useEffect } from 'react';
import { motion } from 'motion/react';
import { X, Award, Sparkles, RefreshCw } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CoffeeBeanSVG } from '../animations/CoffeeBeanSVG';

interface LoyaltyCardContentProps {
  isDesktop: boolean;
  onClose: () => void;
}

export function LoyaltyCardContent({ isDesktop, onClose }: LoyaltyCardContentProps) {
  const { darkMode, loyalty, addStamp, redeemFree } = useApp();
  const totalSlots = 6;
  const isComplete = loyalty.stamps >= totalSlots;

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const cardInner = (
    <div className="flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-start justify-between pb-2.5 border-b border-[var(--color-border)]">
        <div>
          <div className="text-[0.62rem] font-mono tracking-widest uppercase text-[var(--color-accent-gold)]">
            Digital Pass
          </div>
          <h3 style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-xl font-semibold text-[var(--color-text-primary)] m-0 leading-tight">
            Loyalty Stamp Card
          </h3>
        </div>
        <button
          onClick={onClose}
          className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] p-1 rounded-md transition-colors"
          aria-label="Close loyalty card"
        >
          <X size={18} />
        </button>
      </div>

      {/* Explanatory subtitle */}
      <p className="text-[0.78rem] text-[var(--color-text-secondary)] leading-relaxed m-0 text-center">
        Collect 5 stamps on your favourite brews.
        <br />
        <span className="font-semibold text-[var(--color-text-primary)]">Your 6th specialty coffee is on the house.</span>
      </p>

      {/* 6-Slot Grid */}
      <div
        className="grid grid-cols-3 gap-2 p-2.5 rounded-xl border border-dashed"
        style={{
          background: 'var(--color-canvas)',
          borderColor: 'var(--color-border)',
        }}
      >
        {Array.from({ length: totalSlots }).map((_, index) => {
          const isStamped = index < loyalty.stamps;
          const isReward = index === totalSlots - 1;

          return (
            <div
              key={index}
              className="aspect-square rounded-xl border flex flex-col items-center justify-center relative overflow-hidden transition-all"
              style={{
                borderColor: isStamped
                  ? 'var(--color-accent-primary)'
                  : isReward
                  ? 'var(--color-accent-gold)'
                  : 'var(--color-border)',
                borderStyle: isStamped ? 'solid' : 'dashed',
                background: isStamped
                  ? 'var(--color-tinted)'
                  : isReward
                  ? darkMode ? '#2B1E16' : '#FFFBEB'
                  : 'var(--color-surface)',
              }}
            >
              {isStamped ? (
                <motion.div
                  initial={{ scale: 2, opacity: 0, rotate: -25 }}
                  animate={{ scale: 1, opacity: 1, rotate: index % 2 === 0 ? 8 : -10 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  className="flex flex-col items-center"
                >
                  <CoffeeBeanSVG size={26} color={darkMode ? '#D4A977' : '#5C3A21'} />
                  <span className="text-[0.58rem] font-mono font-bold text-[var(--color-accent-gold)] mt-0.5">
                    #{index + 1}
                  </span>
                </motion.div>
              ) : isReward ? (
                <div className="flex flex-col items-center text-[var(--color-accent-gold)]">
                  <Award size={18} />
                  <span className="text-[0.58rem] font-mono font-bold mt-0.5">FREE</span>
                </div>
              ) : (
                <span className="font-mono text-xs text-[var(--color-text-secondary)] opacity-60">
                  {index + 1}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Reward Unlocked / Progress Counter */}
      {isComplete ? (
        <div
          className="p-2.5 rounded-xl text-center border"
          style={{
            background: darkMode ? '#182C20' : '#ECFDF5',
            borderColor: darkMode ? '#2C5A3E' : '#A7F3D0',
          }}
        >
          <div className="flex items-center justify-center gap-1.5 font-semibold text-xs mb-1" style={{ color: darkMode ? '#A7F3D0' : '#065F46' }}>
            <Sparkles size={14} />
            <span>Reward Unlocked! Free Drink Available</span>
          </div>
          <p className="text-[0.72rem] m-0 mb-2" style={{ color: darkMode ? '#86EFAC' : '#047857' }}>
            Show this card at any Lucknow counter to claim your free slow coffee.
          </p>
          <button
            onClick={redeemFree}
            className="w-full py-1.5 px-3 rounded-lg text-white font-semibold text-xs transition-opacity hover:opacity-90"
            style={{ background: '#059669' }}
          >
            Redeem Free Coffee (Demo Reset)
          </button>
        </div>
      ) : (
        <div className="text-center text-[0.72rem] text-[var(--color-text-secondary)] font-mono">
          {loyalty.stamps} of 6 stamps collected · {6 - loyalty.stamps} more to free brew
        </div>
      )}

      {/* Demo helper button */}
      <div className="flex justify-center pt-1 border-t border-[var(--color-border)]">
        <button
          onClick={addStamp}
          disabled={isComplete}
          className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[0.68rem] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] border border-[var(--color-border)] bg-[var(--color-surface)] disabled:opacity-50 transition-colors"
        >
          <RefreshCw size={11} />
          <span>+1 Stamp (Demo)</span>
        </button>
      </div>
    </div>
  );

  if (isDesktop) {
    return (
      <motion.div
        initial={{ opacity: 0, y: -8, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.95 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-full right-0 mt-2 z-50 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border shadow-2xl p-4 backdrop-blur-md overflow-hidden"
        style={{
          background: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.25)',
        }}
        role="dialog"
        aria-label="Loyalty Stamp Card"
      >
        {cardInner}
      </motion.div>
    );
  }

  // Mobile / Tablet Viewport-Clamped Modal
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 12 }}
        transition={{ type: 'spring', stiffness: 350, damping: 28 }}
        className="fixed left-4 right-4 top-16 mx-auto w-[calc(100vw-2rem)] max-w-sm z-50 rounded-2xl border shadow-2xl p-4 backdrop-blur-md overflow-hidden max-h-[calc(100vh-5rem)] overflow-y-auto"
        style={{
          background: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.3)',
        }}
        role="dialog"
        aria-label="Loyalty Stamp Card"
      >
        {cardInner}
      </motion.div>
    </>
  );
}
