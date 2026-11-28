import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, ChevronUp, ChevronDown, Volume2, VolumeX, Sparkles, X, Coffee } from 'lucide-react';
import { useApp, type OrderStatus } from '../../context/AppContext';
import { branches } from '../../data/branches';

// Web Audio API Synthesized Bell Chime
function playChime(muted: boolean) {
  if (muted || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    const now = ctx.currentTime;
    
    // Fundamental tone
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(880, now); // A5
    gain1.gain.setValueAtTime(0, now);
    gain1.gain.linearRampToValueAtTime(0.2, now + 0.02);
    gain1.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(now);
    osc1.stop(now + 1.2);

    // Harmonic overtone
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(1760, now + 0.08); // A6
    gain2.gain.setValueAtTime(0, now + 0.08);
    gain2.gain.linearRampToValueAtTime(0.12, now + 0.1);
    gain2.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(now + 0.08);
    osc2.stop(now + 1.5);
  } catch (e) {
    console.warn('Audio chime error:', e);
  }
}

const stages: { key: OrderStatus; label: string; desc: string }[] = [
  { key: 'grinding', label: 'Beans Ground', desc: 'Precision Mahlkönig grind' },
  { key: 'pulling', label: 'Pulling Shot', desc: '9-bar 93°C extraction' },
  { key: 'pouring', label: 'Steaming & Pouring', desc: 'Micro-foam texture' },
  { key: 'ready', label: 'Ready at Counter', desc: 'Freshly plated' },
];

export function OrderTracker() {
  const { currentOrder, updateOrderStatus, simulateReady, clearOrder, addStamp, bellMuted, setBellMuted } = useApp();
  const [expanded, setExpanded] = useState(true);
  const [secondsRemaining, setSecondsRemaining] = useState(0);
  const stampAwardedRef = useRef<string | null>(null);

  const branch = branches.find(b => b.id === currentOrder?.branchId) || branches[0];

  useEffect(() => {
    if (!currentOrder) return;
    
    // Total countdown time simulation (40 seconds for interactive demo, or based on prep time)
    const simulatedTotalSeconds = 40;
    const elapsed = Math.floor((Date.now() - currentOrder.placedAt) / 1000);
    const left = Math.max(0, simulatedTotalSeconds - elapsed);
    setSecondsRemaining(left);

    if (currentOrder.status === 'ready') {
      if (stampAwardedRef.current !== currentOrder.id) {
        stampAwardedRef.current = currentOrder.id;
        addStamp();
        playChime(bellMuted);
      }
      return;
    }

    const timer = setInterval(() => {
      const nowElapsed = Math.floor((Date.now() - currentOrder.placedAt) / 1000);
      const nowLeft = Math.max(0, simulatedTotalSeconds - nowElapsed);
      setSecondsRemaining(nowLeft);

      // Determine stage
      if (nowLeft > 28) {
        updateOrderStatus('grinding');
      } else if (nowLeft > 16) {
        updateOrderStatus('pulling');
      } else if (nowLeft > 0) {
        updateOrderStatus('pouring');
      } else {
        updateOrderStatus('ready');
        if (stampAwardedRef.current !== currentOrder.id) {
          stampAwardedRef.current = currentOrder.id;
          addStamp();
          playChime(bellMuted);
        }
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [currentOrder, updateOrderStatus, addStamp, bellMuted]);

  if (!currentOrder) return null;

  const currentStageIndex = stages.findIndex(s => s.key === currentOrder.status);
  const isReady = currentOrder.status === 'ready';

  return (
    <>
      {/* Ready for Collection Banner/Toast */}
      <AnimatePresence>
        {isReady && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.95 }}
            style={{
              position: 'fixed',
              top: '5.5rem',
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 95,
              width: '92%',
              maxWidth: 580,
              background: 'var(--color-surface)',
              color: 'var(--color-text-primary)',
              borderRadius: 16,
              boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
              border: '1.5px solid var(--color-accent-gold)',
              overflow: 'hidden',
            }}
          >
            <div style={{ padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  background: 'var(--color-accent-gold)',
                  color: 'var(--color-canvas)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <Sparkles size={24} />
                </div>
                <div>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem', color: 'var(--color-accent-gold)', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600 }}>
                    Ready for Collection · Token {currentOrder.pickupToken}
                  </div>
                  <h4 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.35rem', margin: '0.2rem 0', color: 'var(--color-text-primary)' }}>
                    Please Collect at {branch.counterName}
                  </h4>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                    Counter #{branch.counterNumber} · +1 Loyalty stamp added to your card!
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <button
                  onClick={() => setBellMuted(!bellMuted)}
                  style={{
                    background: 'var(--color-tinted)',
                    border: '1px solid var(--color-border)',
                    color: 'var(--color-text-primary)',
                    cursor: 'pointer',
                    padding: '0.4rem',
                    borderRadius: 8,
                  }}
                  title={bellMuted ? 'Unmute Chime' : 'Mute Chime'}
                >
                  {bellMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>
                <button
                  onClick={clearOrder}
                  style={{
                    background: 'var(--color-tinted)',
                    border: '1px solid var(--color-border)',
                    color: 'var(--color-text-primary)',
                    cursor: 'pointer',
                    padding: '0.4rem',
                    borderRadius: 8,
                  }}
                  title="Dismiss"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Order Tracker Pill / Card anchored bottom-right */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        style={{
          position: 'fixed',
          bottom: '1.5rem',
          right: '1.5rem',
          zIndex: 75,
          width: expanded ? 340 : 'auto',
          maxWidth: 'calc(100vw - 3rem)',
          background: 'var(--color-surface)',
          borderRadius: expanded ? 18 : 999,
          boxShadow: '0 12px 36px rgba(0,0,0,0.2)',
          border: '1px solid var(--color-border)',
          overflow: 'hidden',
          transition: 'width 0.2s',
        }}
      >
        {/* Minimized Pill */}
        {!expanded ? (
          <button
            onClick={() => setExpanded(true)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.75rem 1.25rem',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
            }}
          >
            <div style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: isReady ? '#22c55e' : 'var(--color-accent-gold)',
              animation: 'pulse 1.8s infinite',
            }} />
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                {isReady ? 'Ready for Pickup!' : stages[currentStageIndex]?.label || 'Brewing'}
              </div>
              <div style={{ fontSize: '0.68rem', color: 'var(--color-text-secondary)', fontFamily: 'JetBrains Mono, monospace' }}>
                {currentOrder.pickupToken} · {isReady ? 'Counter #2' : `${secondsRemaining}s left`}
              </div>
            </div>
            <ChevronUp size={16} color="var(--color-text-secondary)" style={{ marginLeft: '0.5rem' }} />
          </button>
        ) : (
          /* Expanded Card */
          <div>
            {/* Header */}
            <div style={{
              padding: '1rem 1.2rem',
              borderBottom: '1px solid var(--color-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: 'var(--color-tinted)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Coffee size={18} color="var(--color-accent-primary)" />
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                  Live Order Tracker
                </span>
                <span style={{
                  padding: '0.15rem 0.5rem',
                  borderRadius: 999,
                  background: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  fontSize: '0.68rem',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontWeight: 600,
                  color: 'var(--color-accent-primary)',
                }}>
                  {currentOrder.pickupToken}
                </span>
              </div>
              <button
                onClick={() => setExpanded(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)', padding: '0.2rem' }}
              >
                <ChevronDown size={18} />
              </button>
            </div>

            {/* Stages & Timer */}
            <div style={{ padding: '1.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1rem' }}>
                <div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', fontFamily: 'JetBrains Mono, monospace' }}>
                    {branch.shortName} Counter #{branch.counterNumber}
                  </div>
                  <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.25rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                    {stages[currentStageIndex]?.label}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.85rem', fontFamily: 'JetBrains Mono, monospace', fontWeight: 600, color: isReady ? '#22c55e' : 'var(--color-accent-primary)' }}>
                    <Clock size={13} />
                    {isReady ? '0:00' : `0:${secondsRemaining < 10 ? '0' : ''}${secondsRemaining}`}
                  </div>
                </div>
              </div>

              {/* 4-Stage Progress Bar */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', margin: '1rem 0' }}>
                {stages.map((st, i) => {
                  const isDone = i < currentStageIndex || isReady;
                  const isCurrent = i === currentStageIndex && !isReady;
                  return (
                    <div key={st.key} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{
                        width: 20,
                        height: 20,
                        borderRadius: '50%',
                        border: `1.5px solid ${isDone ? 'var(--color-accent-primary)' : isCurrent ? 'var(--color-accent-gold)' : 'var(--color-border)'}`,
                        background: isDone ? 'var(--color-accent-primary)' : isCurrent ? 'var(--color-tinted)' : 'var(--color-surface)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: isDone ? 'var(--color-canvas)' : isCurrent ? 'var(--color-accent-primary)' : 'var(--color-text-secondary)',
                        fontSize: '0.65rem',
                        fontWeight: 700,
                        flexShrink: 0,
                      }}>
                        {isDone ? '✓' : i + 1}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '0.78rem', fontWeight: isCurrent ? 600 : 400, color: isDone || isCurrent ? 'var(--color-text-primary)' : 'var(--color-text-secondary)' }}>
                          {st.label}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Action buttons */}
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', paddingTop: '0.8rem', borderTop: '1px solid var(--color-border)' }}>
                {!isReady && (
                  <button
                    onClick={simulateReady}
                    style={{
                      flex: 1,
                      padding: '0.5rem 0.75rem',
                      borderRadius: 8,
                      border: '1px solid var(--color-border)',
                      background: 'var(--color-tinted)',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      color: 'var(--color-accent-primary)',
                      cursor: 'pointer',
                      fontFamily: 'Plus Jakarta Sans, sans-serif',
                    }}
                  >
                    Simulate Ready (Demo)
                  </button>
                )}
                {isReady && (
                  <button
                    onClick={clearOrder}
                    style={{
                      flex: 1,
                      padding: '0.5rem 0.75rem',
                      borderRadius: 8,
                      border: 'none',
                      background: 'var(--color-accent-primary)',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      color: 'var(--color-canvas)',
                      cursor: 'pointer',
                      fontFamily: 'Plus Jakarta Sans, sans-serif',
                    }}
                  >
                    Finish Order
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </>
  );
}
