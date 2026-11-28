import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Clock, ShoppingBag, Sparkles } from 'lucide-react';
import { useApp, type CartCustomizations, type CartItem } from '../../context/AppContext';

const milkOptions = [
  { value: 'whole' as const, label: 'Whole Milk', surcharge: 0 },
  { value: 'oat' as const, label: 'Barista Oat', surcharge: 40 },
  { value: 'almond' as const, label: 'Artisanal Almond', surcharge: 40 },
  { value: 'black' as const, label: 'Black / Neat', surcharge: 0 },
];

const addons = [
  { id: 'extra-shot', label: 'Extra Espresso Shot', price: 50 },
  { id: 'vanilla-bean', label: 'Bourbon Vanilla Bean', price: 35 },
  { id: 'cinnamon-dust', label: 'Ceylon Cinnamon Dust', price: 20 },
];

const sweetnessOptions = [0, 25, 50, 100] as const;

export function CustomizerDrawer() {
  const { customizerItem, closeCustomizer, addToCart } = useApp();
  const [size, setSize] = useState<CartCustomizations['size']>('regular');
  const [roast, setRoast] = useState<CartCustomizations['roast']>('medium');
  const [milk, setMilk] = useState<CartCustomizations['milk']>('whole');
  const [sweetness, setSweetness] = useState<CartCustomizations['sweetness']>(25);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (customizerItem) {
      setSize('regular');
      setRoast('medium');
      setMilk(customizerItem.category === 'bakes' || customizerItem.category === 'coldbrew' ? 'black' : 'whole');
      setSweetness(25);
      setSelectedAddons([]);
      setAdded(false);
    }
  }, [customizerItem]);

  if (!customizerItem) return null;

  const milkSurcharge = milkOptions.find(m => m.value === milk)?.surcharge ?? 0;
  const addonTotal = selectedAddons.reduce((sum, id) => sum + (addons.find(a => a.id === id)?.price ?? 0), 0);
  const sizeMult = size === 'small' ? 0.9 : size === 'large' ? 1.2 : 1;
  const finalPrice = Math.round(customizerItem.price * sizeMult) + milkSurcharge + addonTotal;
  const prepTime = customizerItem.prepTime + (size === 'large' ? 1 : 0) + (selectedAddons.includes('extra-shot') ? 1 : 0);

  const toggleAddon = (id: string) => {
    setSelectedAddons(prev => (prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]));
  };

  const handleAddToCart = () => {
    const cartItem: CartItem = {
      id: Date.now().toString(),
      menuItem: customizerItem,
      customizations: { size, roast, milk, sweetness, addons: selectedAddons },
      price: finalPrice,
      prepTime,
    };
    addToCart(cartItem);
    setAdded(true);
    setTimeout(() => {
      closeCustomizer();
      setAdded(false);
    }, 700);
  };

  const isBake = customizerItem.category === 'bakes';

  return (
    <AnimatePresence>
      <motion.div
        key="customizer-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={closeCustomizer}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(20,14,11,0.65)',
          backdropFilter: 'blur(4px)',
          zIndex: 80,
        }}
      />
      <motion.div
        key="customizer-panel"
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
          maxWidth: 460,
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
          alignItems: 'flex-start',
          justifyContent: 'space-between',
        }}>
          <div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.68rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: '0.25rem' }}>
              Drink Customiser
            </div>
            <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.75rem', fontWeight: 600, color: 'var(--color-text-primary)', margin: 0 }}>
              {customizerItem.name}
            </h3>
            <p style={{ margin: '0.3rem 0 0', fontSize: '0.82rem', color: 'var(--color-text-secondary)', lineHeight: 1.4 }}>
              {customizerItem.description}
            </p>
          </div>
          <button
            onClick={closeCustomizer}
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

        {/* Scrollable controls */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {!isBake ? (
            <>
              {/* Cup Size */}
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
                  Cup Size
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
                  {(['small', 'regular', 'large'] as const).map(s => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      style={{
                        padding: '0.65rem 0.5rem',
                        borderRadius: 10,
                        border: `1px solid ${size === s ? 'var(--color-accent-primary)' : 'var(--color-border)'}`,
                        background: size === s ? 'var(--color-accent-primary)' : 'var(--color-canvas)',
                        color: size === s ? 'var(--color-canvas)' : 'var(--color-text-primary)',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        textTransform: 'capitalize',
                        transition: 'all 0.15s',
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Roast Profile */}
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
                  Roast Profile
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
                  {(['light', 'medium', 'dark'] as const).map(r => (
                    <button
                      key={r}
                      onClick={() => setRoast(r)}
                      style={{
                        padding: '0.65rem 0.5rem',
                        borderRadius: 10,
                        border: `1px solid ${roast === r ? 'var(--color-accent-primary)' : 'var(--color-border)'}`,
                        background: roast === r ? 'var(--color-accent-primary)' : 'var(--color-canvas)',
                        color: roast === r ? 'var(--color-canvas)' : 'var(--color-text-primary)',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        textTransform: 'capitalize',
                        transition: 'all 0.15s',
                      }}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              {/* Milk Option */}
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
                  Milk Selection
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem' }}>
                  {milkOptions.map(m => (
                    <button
                      key={m.value}
                      onClick={() => setMilk(m.value)}
                      style={{
                        padding: '0.65rem 0.75rem',
                        borderRadius: 10,
                        border: `1px solid ${milk === m.value ? 'var(--color-accent-primary)' : 'var(--color-border)'}`,
                        background: milk === m.value ? 'var(--color-accent-primary)' : 'var(--color-canvas)',
                        color: milk === m.value ? 'var(--color-canvas)' : 'var(--color-text-primary)',
                        fontSize: '0.8rem',
                        fontWeight: 500,
                        cursor: 'pointer',
                        textAlign: 'left',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        transition: 'all 0.15s',
                      }}
                    >
                      <span>{m.label}</span>
                      {m.surcharge > 0 && <span style={{ opacity: 0.8, fontSize: '0.72rem' }}>+₹{m.surcharge}</span>}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sweetness */}
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
                  Sweetness ({sweetness}%)
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem' }}>
                  {sweetnessOptions.map(sw => (
                    <button
                      key={sw}
                      onClick={() => setSweetness(sw)}
                      style={{
                        padding: '0.5rem',
                        borderRadius: 10,
                        border: `1px solid ${sweetness === sw ? 'var(--color-accent-primary)' : 'var(--color-border)'}`,
                        background: sweetness === sw ? 'var(--color-accent-primary)' : 'var(--color-canvas)',
                        color: sweetness === sw ? 'var(--color-canvas)' : 'var(--color-text-primary)',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'all 0.15s',
                      }}
                    >
                      {sw}%
                    </button>
                  ))}
                </div>
              </div>

              {/* Add-ons */}
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
                  Artisanal Add-ons
                </label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  {addons.map(addon => {
                    const isSelected = selectedAddons.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        onClick={() => toggleAddon(addon.id)}
                        style={{
                          padding: '0.65rem 0.9rem',
                          borderRadius: 10,
                          border: `1px solid ${isSelected ? 'var(--color-accent-primary)' : 'var(--color-border)'}`,
                          background: isSelected ? 'var(--color-tinted)' : 'var(--color-canvas)',
                          color: 'var(--color-text-primary)',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          cursor: 'pointer',
                          fontSize: '0.82rem',
                          textAlign: 'left',
                          transition: 'all 0.15s',
                        }}
                      >
                        <span style={{ fontWeight: isSelected ? 600 : 400 }}>{addon.label}</span>
                        <span style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--color-accent-primary)', fontSize: '0.78rem' }}>
                          +₹{addon.price}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            <div style={{
              padding: '2rem 1.5rem',
              background: 'var(--color-canvas)',
              borderRadius: 16,
              border: '1px solid var(--color-border)',
              textAlign: 'center',
            }}>
              <div style={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                background: 'var(--color-tinted)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 0.75rem',
                color: 'var(--color-accent-gold)',
              }}>
                <Sparkles size={20} />
              </div>
              <h4 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.3rem', margin: '0 0 0.5rem', color: 'var(--color-text-primary)' }}>
                Freshly Baked Daily
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, margin: 0 }}>
                Baked every morning at our Aliganj Roastery kitchen with French butter and organic brown sugar. Ready for instant counter pickup.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{
          padding: '1.25rem 1.5rem',
          borderTop: '1px solid var(--color-border)',
          background: 'var(--color-surface)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}>
          <div>
            <div style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: '0.2rem' }}>
              <Clock size={12} />
              Est. Prep: ~{prepTime} min
            </div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '1.4rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>
              ₹{finalPrice}
            </div>
          </div>
          <button
            onClick={handleAddToCart}
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              padding: '0.9rem',
              borderRadius: 999,
              background: added ? '#22c55e' : 'var(--color-accent-primary)',
              color: 'var(--color-canvas)',
              border: 'none',
              fontSize: '0.92rem',
              fontWeight: 600,
              cursor: 'pointer',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              transition: 'background 0.25s',
            }}
          >
            <ShoppingBag size={17} />
            {added ? 'Added to Cart ✓' : 'Add to Pre-Order'}
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
