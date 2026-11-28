import { motion, AnimatePresence } from 'motion/react';
import { Plus, Clock } from 'lucide-react';
import { menuItems, categoryLabels, type MenuCategory } from '../../data/menu';
import { useApp } from '../../context/AppContext';

function MenuItemSVG({ category }: { category: string }) {
  const { darkMode } = useApp();

  const lightColors: Record<string, { bg: string; accent: string; rim: string }> = {
    espresso: { bg: '#F5EBE1', accent: '#5C3A21', rim: '#C69C6D' },
    pourover: { bg: '#EBF1ED', accent: '#3F6E53', rim: '#8FB49D' },
    coldbrew: { bg: '#E8EFF5', accent: '#2B5579', rim: '#7EA2C6' },
    bakes: { bg: '#F7EFE4', accent: '#9B5A23', rim: '#D99B5A' },
  };

  const darkColors: Record<string, { bg: string; accent: string; rim: string }> = {
    espresso: { bg: '#231710', accent: '#D4A977', rim: '#8C6743' },
    pourover: { bg: '#1A241E', accent: '#6FA483', rim: '#3F6E53' },
    coldbrew: { bg: '#182430', accent: '#6295C5', rim: '#2B5579' },
    bakes: { bg: '#291E16', accent: '#E8AA6A', rim: '#9B5A23' },
  };

  const colors = darkMode ? darkColors : lightColors;
  const c = colors[category] || colors.espresso;

  return (
    <svg width="100%" height="100%" viewBox="0 0 200 130" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="130" fill={c.bg} />
      <circle cx="100" cy="65" r="46" fill="var(--color-surface)" stroke={c.rim} strokeWidth="1.5" />
      <circle cx="100" cy="65" r="38" fill={c.accent} fillOpacity={darkMode ? '0.75' : '0.88'} />
      {category === 'espresso' && (
        <path d="M92 63 Q96 58 100 63 Q104 58 108 63 Q108 70 100 74 Q92 70 92 63" fill="#FAF8F5" fillOpacity="0.8" />
      )}
      {category === 'pourover' && (
        <circle cx="100" cy="65" r="26" fill="none" stroke="#FAF8F5" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.75" />
      )}
      {category === 'coldbrew' && (
        <>
          <rect x="88" y="55" width="10" height="10" rx="2" fill="white" fillOpacity="0.4" />
          <rect x="103" y="60" width="9" height="9" rx="2" fill="white" fillOpacity="0.35" />
        </>
      )}
      {category === 'bakes' && (
        <path d="M85 70 Q100 50 115 70 Z" fill="#D99B5A" stroke="#5C3A21" strokeWidth="1" />
      )}
      {/* Steam lines */}
      <path d="M92 20 Q95 14 91 8" stroke={c.accent} strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.5" />
      <path d="M100 18 Q103 12 99 6" stroke={c.accent} strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.5" />
      <path d="M108 20 Q111 14 107 8" stroke={c.accent} strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.5" />
    </svg>
  );
}

function MenuCard({ item }: { item: (typeof menuItems)[0] }) {
  const { openCustomizer } = useApp();

  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: '0 16px 32px rgba(0,0,0,0.1)' }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="w-full sm:w-[320px] lg:w-[340px] flex flex-col"
      style={{
        background: 'var(--color-surface)',
        borderRadius: 16,
        overflow: 'hidden',
        border: '1px solid var(--color-border)',
        cursor: 'pointer',
      }}
      onClick={() => openCustomizer(item)}
    >
      {/* Top illustration banner */}
      <div style={{ height: 140, position: 'relative', overflow: 'hidden' }}>
        <MenuItemSVG category={item.category} />
        <div style={{
          position: 'absolute',
          top: 10,
          left: 10,
          background: 'var(--color-surface)',
          borderRadius: 999,
          padding: '0.2rem 0.65rem',
          fontSize: '0.66rem',
          fontFamily: 'JetBrains Mono, monospace',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: 'var(--color-text-secondary)',
          border: '1px solid var(--color-border)',
        }}>
          {categoryLabels[item.category]}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.4rem' }}>
          <h3 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: '1.28rem',
            fontWeight: 600,
            color: 'var(--color-text-primary)',
            margin: 0,
            lineHeight: 1.2,
          }}>
            {item.name}
          </h3>
          <span style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '1rem',
            fontWeight: 600,
            color: 'var(--color-accent-primary)',
            marginLeft: '0.5rem',
          }}>
            ₹{item.price}
          </span>
        </div>

        <p style={{
          fontSize: '0.82rem',
          color: 'var(--color-text-secondary)',
          lineHeight: 1.5,
          margin: 0,
          flex: 1,
        }}>
          {item.description}
        </p>

        {/* Tasting notes */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', margin: '0.8rem 0' }}>
          {item.tastingNotes.map(note => (
            <span key={note} style={{
              padding: '0.2rem 0.55rem',
              borderRadius: 999,
              background: 'var(--color-tinted)',
              border: '1px solid var(--color-border)',
              fontSize: '0.7rem',
              color: 'var(--color-text-secondary)',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
            }}>
              {note}
            </span>
          ))}
        </div>

        {/* Action footer */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: '0.75rem',
          borderTop: '1px solid var(--color-border)',
          marginTop: 'auto',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
            <Clock size={13} />
            {item.prepTime} min
          </div>
          <button
            onClick={e => {
              e.stopPropagation();
              openCustomizer(item);
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.42rem 0.95rem',
              borderRadius: 999,
              background: 'var(--color-accent-primary)',
              color: 'var(--color-canvas)',
              border: 'none',
              fontSize: '0.78rem',
              fontWeight: 600,
              cursor: 'pointer',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              transition: 'opacity 0.2s',
            }}
          >
            <Plus size={13} />
            Customise
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export function MenuSection() {
  const { activeCategory, setActiveCategory } = useApp();
  const categories = Object.entries(categoryLabels) as [MenuCategory, string][];
  const filtered = menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24" style={{ background: 'var(--color-canvas)' }}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{ textAlign: 'center', marginBottom: '3rem' }}
      >
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
          Daily Roast &amp; Brews
        </div>
        <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2.5rem, 5vw, 3.8rem)', fontWeight: 400, margin: 0, color: 'var(--color-text-primary)' }}>
          The Slow Coffee Menu
        </h2>
        <p style={{ maxWidth: 540, margin: '0.8rem auto 0', color: 'var(--color-text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
          Roasted in small batches from high-elevation Karnataka and Maharashtra estates, extracted with precision.
        </p>
      </motion.div>

      {/* Category Tabs with layoutId underline */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
        {categories.map(([key, label]) => (
          <button
            key={key}
            onClick={() => setActiveCategory(key)}
            style={{
              position: 'relative',
              padding: '0.65rem 1.4rem',
              borderRadius: 999,
              border: 'none',
              background: 'transparent',
              fontSize: '0.88rem',
              fontWeight: activeCategory === key ? 600 : 400,
              color: activeCategory === key ? 'var(--color-accent-primary)' : 'var(--color-text-secondary)',
              cursor: 'pointer',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              transition: 'color 0.2s',
            }}
          >
            {activeCategory === key && (
              <motion.div
                layoutId="menu-category-active"
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 999,
                  background: 'var(--color-tinted)',
                  border: '1px solid var(--color-border)',
                  zIndex: 0,
                }}
                transition={{ type: 'spring', stiffness: 350, damping: 30 }}
              />
            )}
            <span style={{ position: 'relative', zIndex: 1 }}>{label}</span>
          </button>
        ))}
      </div>

      {/* Centered layout so 2, 3, or more items are always balanced */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="flex flex-wrap justify-center gap-6"
        >
          {filtered.map(item => (
            <MenuCard key={item.id} item={item} />
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
