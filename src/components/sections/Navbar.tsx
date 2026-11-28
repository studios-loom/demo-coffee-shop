import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Menu, X, ChevronDown, Clock, Stamp, Check, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { branches } from '../../data/branches';
import { ThemeToggle } from '../ui/ThemeToggle';
import { LoyaltyCardContent } from './LoyaltyCardContent';

const navLinks = [
  { label: 'Menu', id: 'menu' },
  { label: 'Find Your Pour', id: 'brew-finder' },
  { label: 'Book a Seat', id: 'seat-booking' },
  { label: 'Our Craft', id: 'craft' },
  { label: 'Reviews', id: 'reviews' },
];

export function Navbar() {
  const {
    darkMode,
    activeBranch,
    setActiveBranch,
    cartItems,
    loyalty,
    loyaltyOpen,
    setLoyaltyOpen,
    cartOpen,
    setCartOpen,
    lastAddedNotification,
  } = useApp();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [branchOpen, setBranchOpen] = useState(false);

  // Mini "Added to Cart" popup states
  const [popupOpen, setPopupOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const desktopLoyaltyRef = useRef<HTMLDivElement>(null);

  // Click outside to close desktop loyalty popover
  useEffect(() => {
    if (!loyaltyOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (desktopLoyaltyRef.current && !desktopLoyaltyRef.current.contains(e.target as Node)) {
        setLoyaltyOpen(false);
      }
    };
    document.addEventListener('pointerdown', handleClickOutside);
    return () => document.removeEventListener('pointerdown', handleClickOutside);
  }, [loyaltyOpen, setLoyaltyOpen]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile drawer is open to prevent background scrolling
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  // Trigger popup on every new cart addition
  useEffect(() => {
    if (lastAddedNotification) {
      setPopupOpen(true);
    }
  }, [lastAddedNotification]);

  // Close popup if the full cart drawer is opened
  useEffect(() => {
    if (cartOpen) {
      setPopupOpen(false);
    }
  }, [cartOpen]);

  // Auto-dismiss popup after ~3.5s with pause on hover
  useEffect(() => {
    if (!popupOpen || isHovered) {
      if (timerRef.current) clearTimeout(timerRef.current);
      return;
    }

    timerRef.current = setTimeout(() => {
      setPopupOpen(false);
    }, 3500);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [popupOpen, isHovered, lastAddedNotification]);

  const cartCount = cartItems.length;

  const handleMobileNavClick = (sectionId: string) => {
    setMobileOpen(false);
    document.body.style.overflow = '';
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        const navOffset = 80;
        const y = el.getBoundingClientRect().top + window.scrollY - navOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }, 150);
  };

  const handleDesktopNavClick = (e: React.MouseEvent, sectionId: string) => {
    e.preventDefault();
    const el = document.getElementById(sectionId);
    if (el) {
      const navOffset = 80;
      const y = el.getBoundingClientRect().top + window.scrollY - navOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const addedItem = lastAddedNotification?.item;

  return (
    <>
      <motion.nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 60,
          transition: 'background 0.3s, box-shadow 0.3s',
          background: scrolled || mobileOpen
            ? darkMode
              ? 'rgba(20,14,11,0.96)'
              : 'rgba(250,248,245,0.96)'
            : 'transparent',
          boxShadow: scrolled || mobileOpen ? '0 1px 0 var(--color-border)' : 'none',
          backdropFilter: scrolled || mobileOpen ? 'blur(16px)' : 'none',
        }}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 flex items-center justify-between h-[72px] gap-3">
          {/* Brand Wordmark (Always visible on all screens) */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              document.body.style.overflow = '';
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex flex-col no-underline flex-shrink-0 min-w-0"
          >
            <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.45rem', fontWeight: 600, color: 'var(--color-text-primary)', letterSpacing: '-0.01em', lineHeight: 1 }}>
              Roast &amp; Still
            </div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.58rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginTop: 2 }}>
              Slow Coffee · Quiet Craft
            </div>
          </a>

          {/* Desktop Nav Links (STRICTLY HIDDEN below 1024px; visible ONLY on lg+) */}
          <div className="hidden lg:flex items-center gap-7 flex-1 justify-center">
            {navLinks.map(link => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleDesktopNavClick(e, link.id)}
                className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors no-underline tracking-wide cursor-pointer"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Controls Container */}
          <div className="flex items-center gap-2 flex-shrink-0 ml-auto">
            {/* Desktop Branch Switcher (STRICTLY HIDDEN below 1024px) */}
            <div className="relative hidden lg:block">
              <button
                onClick={() => setBranchOpen(!branchOpen)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  padding: '0.38rem 0.75rem',
                  borderRadius: 999,
                  border: '1px solid var(--color-border)',
                  background: 'var(--color-surface)',
                  fontSize: '0.75rem',
                  color: 'var(--color-text-primary)',
                  cursor: 'pointer',
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                  whiteSpace: 'nowrap',
                }}
              >
                <span style={{
                  width: 7, height: 7, borderRadius: '50%', flexShrink: 0,
                  background: activeBranch.crowdLevel === 'quiet' ? '#22c55e' : activeBranch.crowdLevel === 'moderate' ? '#f59e0b' : '#ef4444',
                  animation: 'pulse 2s infinite',
                }} />
                <span>{activeBranch.shortName}</span>
                <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.7rem' }}>
                  · {activeBranch.waitTime}m
                </span>
                <ChevronDown size={12} color="var(--color-text-secondary)" />
              </button>

              <AnimatePresence>
                {branchOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.97 }}
                    transition={{ duration: 0.15 }}
                    style={{
                      position: 'absolute',
                      top: '115%',
                      right: 0,
                      background: 'var(--color-surface)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 14,
                      boxShadow: '0 12px 32px rgba(0,0,0,0.25)',
                      minWidth: 230,
                      overflow: 'hidden',
                      zIndex: 70,
                    }}
                  >
                    {branches.map(branch => (
                      <button
                        key={branch.id}
                        onClick={() => { setActiveBranch(branch); setBranchOpen(false); }}
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.75rem',
                          padding: '0.85rem 1rem',
                          border: 'none',
                          background: branch.id === activeBranch.id ? 'var(--color-tinted)' : 'transparent',
                          cursor: 'pointer',
                          textAlign: 'left',
                          borderBottom: '1px solid var(--color-border)',
                          transition: 'background 0.15s',
                        }}
                        onMouseEnter={e => { if (branch.id !== activeBranch.id) e.currentTarget.style.background = 'var(--color-canvas)'; }}
                        onMouseLeave={e => { if (branch.id !== activeBranch.id) e.currentTarget.style.background = 'transparent'; }}
                      >
                        <span style={{
                          width: 8, height: 8, borderRadius: '50%', flexShrink: 0,
                          background: branch.crowdLevel === 'quiet' ? '#22c55e' : branch.crowdLevel === 'moderate' ? '#f59e0b' : '#ef4444',
                        }} />
                        <div>
                          <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>{branch.shortName}</div>
                          <div style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                            <Clock size={10} />
                            {branch.waitTime} min wait · {branch.crowdLevel}
                          </div>
                        </div>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Desktop Loyalty Button with Anchored Popover (STRICTLY HIDDEN below 1024px) */}
            <div className="relative hidden lg:flex" ref={desktopLoyaltyRef}>
              <button
                onClick={() => setLoyaltyOpen(!loyaltyOpen)}
                style={{
                  position: 'relative',
                  background: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 999,
                  cursor: 'pointer',
                  padding: '0.45rem',
                  color: 'var(--color-text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                title="Loyalty Card"
                aria-label="Toggle Loyalty Stamp Card"
              >
                <Stamp size={18} />
                {loyalty.stamps > 0 && (
                  <span style={{
                    position: 'absolute', top: -4, right: -4,
                    background: 'var(--color-accent-primary)', color: 'var(--color-canvas)',
                    borderRadius: '50%', width: 16, height: 16,
                    fontSize: '0.62rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: 700,
                  }}>
                    {loyalty.stamps}
                  </span>
                )}
              </button>

              {/* Desktop Anchored Popover directly below Loyalty icon */}
              <AnimatePresence>
                {loyaltyOpen && (
                  <LoyaltyCardContent isDesktop={true} onClose={() => setLoyaltyOpen(false)} />
                )}
              </AnimatePresence>
            </div>

            {/* Tactile Coffee-Bean-Shaped Theme Toggle (Visible on all viewports) */}
            <ThemeToggle />

            {/* Cart Button Container with Mini Pop-Up Anchor */}
            <div className="relative">
              <button
                onClick={() => setCartOpen(true)}
                style={{
                  position: 'relative',
                  background: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 999,
                  cursor: 'pointer',
                  padding: '0.45rem',
                  color: 'var(--color-text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                title="Pre-Order Cart"
                aria-label="Open Pre-Order Cart"
              >
                <ShoppingBag size={18} />
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    style={{
                      position: 'absolute', top: -4, right: -4,
                      background: 'var(--color-accent-primary)', color: 'var(--color-canvas)',
                      borderRadius: '50%', width: 16, height: 16,
                      fontSize: '0.62rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontWeight: 700,
                    }}
                  >
                    {cartCount}
                  </motion.span>
                )}
              </button>

              {/* Mini "Added to Cart" Pop-Up Card */}
              <AnimatePresence>
                {popupOpen && addedItem && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.95 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    className="absolute right-0 top-full mt-2 z-50 w-72 max-w-[calc(100vw-2rem)] rounded-2xl border shadow-2xl p-3.5 backdrop-blur-md"
                    style={{
                      background: 'var(--color-surface)',
                      borderColor: 'var(--color-border)',
                      boxShadow: '0 16px 36px rgba(0,0,0,0.22)',
                    }}
                    role="status"
                    aria-live="polite"
                  >
                    {/* Header */}
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-[var(--color-border)]">
                      <div className="flex items-center gap-1.5">
                        <span className="w-4 h-4 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0">
                          <Check size={11} strokeWidth={2.5} />
                        </span>
                        <span className="text-xs font-semibold text-[var(--color-text-primary)] tracking-tight">
                          Added to your order
                        </span>
                      </div>
                      <button
                        onClick={() => setPopupOpen(false)}
                        className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] p-0.5 rounded transition-colors"
                        aria-label="Dismiss notification"
                      >
                        <X size={13} />
                      </button>
                    </div>

                    {/* Added Item Info */}
                    <div className="flex flex-col gap-0.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-xs font-semibold text-[var(--color-text-primary)] truncate font-serif text-[0.88rem]">
                          {addedItem.menuItem.name}
                        </span>
                        <span className="text-xs font-bold text-[var(--color-accent-gold)] font-mono flex-shrink-0">
                          ₹{addedItem.price}
                        </span>
                      </div>
                      <div className="text-[0.68rem] text-[var(--color-text-secondary)] font-mono capitalize truncate">
                        {addedItem.customizations.size} · {addedItem.customizations.milk} milk
                        {addedItem.customizations.addons.length > 0 && ` · +${addedItem.customizations.addons.length} add-on`}
                      </div>
                    </div>

                    {/* Quick Cart Summary & Button */}
                    <div className="mt-3 pt-2 border-t border-[var(--color-border)] flex flex-col gap-2">
                      <div className="flex justify-between items-center text-[0.68rem] text-[var(--color-text-secondary)] font-mono">
                        <span>Cart Total ({cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}):</span>
                        <span className="font-semibold text-[var(--color-text-primary)]">
                          ₹{cartItems.reduce((acc, i) => acc + i.price, 0)}
                        </span>
                      </div>
                      <button
                        onClick={() => {
                          setPopupOpen(false);
                          setCartOpen(true);
                        }}
                        className="w-full py-1.5 px-3 rounded-lg bg-[var(--color-accent-primary)] text-[var(--color-canvas)] text-xs font-semibold flex items-center justify-center gap-1.5 hover:opacity-90 active:scale-[0.98] transition-all"
                      >
                        <span>View Cart</span>
                        <ArrowRight size={13} />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Crisp Hamburger Button (STRICTLY VISIBLE ONLY on Mobile & Tablet: flex lg:hidden) */}
            <div className="flex lg:hidden">
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                style={{
                  background: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 999,
                  cursor: 'pointer',
                  color: 'var(--color-text-primary)',
                  padding: '0.45rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                aria-label="Toggle Navigation Menu"
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile & Tablet Full-Width Responsive Menu Drawer (< 1024px) */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-45 lg:hidden"
              style={{ top: 72 }}
            />

            {/* Slide-Down Menu Drawer */}
            <motion.div
              initial={{ opacity: 0, y: -16, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -16, height: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="fixed left-0 right-0 z-50 overflow-hidden lg:hidden"
              style={{
                top: 72,
                background: 'var(--color-surface)',
                borderBottom: '1px solid var(--color-border)',
                boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
                maxHeight: 'calc(100vh - 72px)',
                overflowY: 'auto',
              }}
            >
              <div style={{ padding: '1.25rem 1.25rem 2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {/* 1. Branch Switcher Section with Live Wait Times */}
                <div>
                  <div style={{
                    fontSize: '0.68rem',
                    fontFamily: 'JetBrains Mono, monospace',
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    color: 'var(--color-text-secondary)',
                    marginBottom: '0.6rem',
                  }}>
                    Select Sanctuary / Branch
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.5rem' }}>
                    {branches.map(branch => {
                      const isActive = branch.id === activeBranch.id;
                      return (
                        <button
                          key={branch.id}
                          onClick={() => setActiveBranch(branch)}
                          style={{
                            padding: '0.75rem',
                            borderRadius: 12,
                            border: `1px solid ${isActive ? 'var(--color-accent-primary)' : 'var(--color-border)'}`,
                            background: isActive ? 'var(--color-tinted)' : 'var(--color-canvas)',
                            textAlign: 'left',
                            cursor: 'pointer',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.25rem',
                            transition: 'all 0.15s',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                              <span style={{
                                width: 7, height: 7, borderRadius: '50%', flexShrink: 0,
                                background: branch.crowdLevel === 'quiet' ? '#22c55e' : branch.crowdLevel === 'moderate' ? '#f59e0b' : '#ef4444',
                              }} />
                              <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                                {branch.shortName}
                              </span>
                            </div>
                            {isActive && (
                              <span style={{ fontSize: '0.62rem', fontFamily: 'JetBrains Mono, monospace', color: 'var(--color-accent-gold)', fontWeight: 700 }}>
                                ACTIVE
                              </span>
                            )}
                          </div>
                          <div style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: 4, fontFamily: 'JetBrains Mono, monospace' }}>
                            <Clock size={11} /> {branch.waitTime} min wait
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Loyalty Stamp Card Button */}
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    setLoyaltyOpen(true);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.85rem 1rem',
                    borderRadius: 12,
                    border: '1px solid var(--color-border)',
                    background: 'var(--color-tinted)',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{
                      width: 32,
                      height: 32,
                      borderRadius: '50%',
                      background: 'var(--color-surface)',
                      border: '1px solid var(--color-border)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--color-accent-primary)',
                      flexShrink: 0,
                    }}>
                      <Stamp size={16} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                        Slow Sips Loyalty Card
                      </div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--color-text-secondary)', fontFamily: 'JetBrains Mono, monospace' }}>
                        {loyalty.stamps} of 6 stamps stamped
                      </div>
                    </div>
                  </div>
                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    padding: '0.35rem 0.75rem',
                    borderRadius: 999,
                    background: 'var(--color-accent-primary)',
                    color: 'var(--color-canvas)',
                    fontFamily: 'Plus Jakarta Sans, sans-serif',
                  }}>
                    View Card
                  </span>
                </button>

                {/* 3. Navigation Links (Auto-close on tap & smooth offset scroll) */}
                <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '0.75rem', display: 'flex', flexDirection: 'column' }}>
                  {navLinks.map(link => (
                    <button
                      key={link.id}
                      type="button"
                      onClick={() => handleMobileNavClick(link.id)}
                      className="w-full text-left py-3.5 px-0 flex items-center justify-between border-b border-[var(--color-border)] cursor-pointer bg-transparent transition-colors hover:text-[var(--color-accent-gold)] pointer-events-auto"
                      style={{
                        borderTop: 'none',
                        borderLeft: 'none',
                        borderRight: 'none',
                      }}
                    >
                      <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.25rem', fontWeight: 500, color: 'var(--color-text-primary)' }}>
                        {link.label}
                      </span>
                      <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.8rem', fontFamily: 'JetBrains Mono, monospace' }}>
                        →
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile & Tablet Viewport-Clamped Loyalty Popover (< lg) */}
      <AnimatePresence>
        {loyaltyOpen && (
          <div className="lg:hidden">
            <LoyaltyCardContent isDesktop={false} onClose={() => setLoyaltyOpen(false)} />
          </div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.3); }
        }
      `}</style>
    </>
  );
}
