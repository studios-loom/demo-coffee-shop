import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion, type Variants } from 'motion/react';
import { Plus, Clock } from 'lucide-react';
import { menuItems, categoryLabels, type MenuCategory, type MenuItem } from '../../data/menu';
import { useApp } from '../../context/AppContext';

interface MenuCardProps {
  item: MenuItem;
  variants: Variants;
}

function MenuCard({ item, variants }: MenuCardProps) {
  const { openCustomizer } = useApp();

  return (
    <motion.div
      variants={variants}
      whileHover={{ y: -4, boxShadow: '0 16px 32px rgba(0,0,0,0.1)' }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="group w-full sm:w-[320px] lg:w-[340px] flex flex-col"
      style={{
        background: 'var(--color-surface)',
        borderRadius: 16,
        overflow: 'hidden',
        border: '1px solid var(--color-border)',
        cursor: 'pointer',
      }}
      onClick={() => openCustomizer(item)}
    >
      {/* Real Coffee Photo Banner */}
      <div className="h-48 w-full relative overflow-hidden bg-[#F3EDE6] dark:bg-[#261B15]">
        <img
          src={item.imageUrl}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Subtle gradient vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

        {/* Category pill */}
        <div
          style={{
            position: 'absolute',
            top: 10,
            left: 10,
            background: 'rgba(20, 14, 11, 0.65)',
            backdropFilter: 'blur(8px)',
            borderRadius: 999,
            padding: '0.2rem 0.65rem',
            fontSize: '0.66rem',
            fontFamily: 'JetBrains Mono, monospace',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: '#FAF8F5',
            border: '1px solid rgba(255, 255, 255, 0.15)',
          }}
        >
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
          marginBottom: '0.85rem',
          flex: 1,
        }}>
          {item.description}
        </p>

        {/* Tasting Notes */}
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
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
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('espresso');
  const shouldReduceMotion = useReducedMotion();
  const prefersReduced = Boolean(shouldReduceMotion);

  const categories: [MenuCategory, string][] = [
    ['espresso', 'Signature Espresso'],
    ['pourover', 'Pour-Over'],
    ['coldbrew', 'Cold Brew'],
    ['bakes', 'Artisanal Bakes'],
  ];

  const filteredItems = menuItems.filter(item => item.category === activeCategory);

  // Smooth right-to-left glide animation with non-bouncy curve & subtle child stagger
  const containerVariants: Variants = {
    initial: {
      opacity: 0,
      x: prefersReduced ? 0 : 48,
    },
    animate: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.35,
        ease: [0.22, 1, 0.36, 1],
        staggerChildren: prefersReduced ? 0 : 0.06,
      },
    },
    exit: {
      opacity: 0,
      x: prefersReduced ? 0 : -36,
      transition: {
        duration: 0.25,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const cardVariants: Variants = {
    initial: {
      opacity: 0,
      x: prefersReduced ? 0 : 28,
    },
    animate: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.35,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section
      id="menu"
      className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 overflow-x-clip"
      style={{ background: 'var(--color-canvas)', overflowX: 'clip' }}
    >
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

      {/* Centered layout with smooth right-to-left AnimatePresence transitions */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          variants={containerVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="flex flex-wrap justify-center gap-6 w-full"
        >
          {filteredItems.map(item => (
            <MenuCard key={item.id} item={item} variants={cardVariants} />
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
