import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, ShoppingBag, ArrowRight, Clock, Store, Coffee } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { branches } from '../../data/branches';

export function CartDrawer() {
  const { cartOpen, setCartOpen, cartItems, removeFromCart, activeBranch, setActiveBranch, placeOrder } = useApp();

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);
  const maxPrep = cartItems.length > 0 ? Math.max(...cartItems.map(i => i.prepTime)) : 0;

  const handleCheckout = () => {
    placeOrder();
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(20,14,11,0.65)',
              backdropFilter: 'blur(4px)',
              zIndex: 80,
            }}
          />
          <motion.div
            key="cart-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              bottom: 0,
              width: '100%',
              maxWidth: 440,
              background: 'var(--color-surface)',
              borderLeft: '1px solid var(--color-border)',
              zIndex: 90,
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '-12px 0 40px rgba(0,0,0,0.25)',
            }}
          >
            {/* Header */}
            <div style={{
              padding: '1.5rem',
              borderBottom: '1px solid var(--color-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <ShoppingBag size={20} color="var(--color-accent-primary)" />
                <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.5rem', fontWeight: 600, color: 'var(--color-text-primary)', margin: 0 }}>
                  Pre-Order Bag ({cartItems.length})
                </h3>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--color-text-secondary)',
                  padding: '0.4rem',
                  borderRadius: 8,
                }}
              >
                <X size={22} />
              </button>
            </div>

            {/* Collection Branch Selector */}
            <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--color-border)', background: 'var(--color-tinted)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.5rem', fontSize: '0.72rem', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', color: 'var(--color-text-secondary)' }}>
                <Store size={13} />
                Pickup Branch &amp; Counter
              </div>
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                {branches.map(b => (
                  <button
                    key={b.id}
                    onClick={() => setActiveBranch(b)}
                    style={{
                      flex: 1,
                      padding: '0.5rem 0.3rem',
                      borderRadius: 8,
                      border: `1px solid ${b.id === activeBranch.id ? 'var(--color-accent-primary)' : 'var(--color-border)'}`,
                      background: b.id === activeBranch.id ? 'var(--color-accent-primary)' : 'var(--color-surface)',
                      color: b.id === activeBranch.id ? 'var(--color-canvas)' : 'var(--color-text-primary)',
                      fontSize: '0.75rem',
                      fontWeight: 500,
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                      textAlign: 'center',
                      transition: 'all 0.15s',
                    }}
                  >
                    {b.shortName}
                  </button>
                ))}
              </div>
              <div style={{ marginTop: '0.5rem', fontSize: '0.72rem', color: 'var(--color-text-secondary)' }}>
                Counter: <strong style={{ color: 'var(--color-text-primary)' }}>{activeBranch.counterName} (Counter {activeBranch.counterNumber})</strong>
              </div>
            </div>

            {/* Item List */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '1.25rem' }}>
              {cartItems.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '4rem 1rem', color: 'var(--color-text-secondary)' }}>
                  <div style={{
                    width: 56,
                    height: 56,
                    borderRadius: '50%',
                    background: 'var(--color-tinted)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1rem',
                    color: 'var(--color-accent-gold)',
                  }}>
                    <Coffee size={26} strokeWidth={1.5} />
                  </div>
                  <h4 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.3rem', color: 'var(--color-text-primary)', margin: '0 0 0.4rem' }}>
                    Your pre-order bag is empty
                  </h4>
                  <p style={{ fontSize: '0.82rem', margin: 0 }}>
                    Select a brew or bake from our menu to begin.
                  </p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {cartItems.map(item => (
                    <div
                      key={item.id}
                      style={{
                        padding: '1rem',
                        background: 'var(--color-canvas)',
                        borderRadius: 12,
                        border: '1px solid var(--color-border)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                      }}
                    >
                      <div style={{ flex: 1, paddingRight: '0.75rem' }}>
                        <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.15rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                          {item.menuItem.name}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', marginTop: '0.2rem', lineHeight: 1.4 }}>
                          {item.customizations.size} · {item.customizations.roast} roast · {item.customizations.milk}
                          {item.customizations.addons.length > 0 && ` · +${item.customizations.addons.length} add-on`}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.7rem', color: 'var(--color-accent-gold)', marginTop: '0.35rem' }}>
                          <Clock size={11} />
                          ~{item.prepTime} min
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.95rem', fontWeight: 600, color: 'var(--color-accent-primary)', marginBottom: '0.5rem' }}>
                          ₹{item.price}
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          style={{
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            color: 'var(--color-text-secondary)',
                            padding: '0.25rem',
                          }}
                          title="Remove item"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Checkout Footer */}
            {cartItems.length > 0 && (
              <div style={{
                padding: '1.25rem 1.5rem',
                borderTop: '1px solid var(--color-border)',
                background: 'var(--color-surface)',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>Estimated Prep Time</span>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.85rem', fontWeight: 500, color: 'var(--color-text-primary)' }}>
                    ~{maxPrep} mins
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
                  <span style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>Total Due at Counter</span>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '1.5rem', fontWeight: 600, color: 'var(--color-accent-primary)' }}>
                    ₹{total}
                  </span>
                </div>
                <button
                  onClick={handleCheckout}
                  style={{
                    width: '100%',
                    padding: '0.95rem',
                    borderRadius: 999,
                    background: 'var(--color-accent-primary)',
                    color: 'var(--color-canvas)',
                    border: 'none',
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    fontFamily: 'Plus Jakarta Sans, sans-serif',
                    transition: 'opacity 0.2s',
                  }}
                >
                  Place Pre-Order (Demo)
                  <ArrowRight size={17} />
                </button>
                <div style={{ textAlign: 'center', fontSize: '0.68rem', color: 'var(--color-text-secondary)', marginTop: '0.6rem' }}>
                  Instant zero-backend demo. Awards +1 Loyalty Stamp upon readiness.
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
