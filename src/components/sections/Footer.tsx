import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { branches } from '../../data/branches';
import { useApp } from '../../context/AppContext';

export function Footer() {
  const { darkMode } = useApp();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
    }, 2000);
  };

  return (
    <footer style={{
      background: darkMode ? '#100B09' : '#231710',
      color: '#FAF8F5',
      borderTop: '1px solid var(--color-border)',
      padding: '5rem 1.5rem 3rem',
    }}>
      <div style={{ maxWidth: 1240, margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '3rem',
          marginBottom: '4rem',
        }}>
          {/* Brand Col */}
          <div>
            <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2rem', fontWeight: 500, letterSpacing: '-0.02em', color: '#FAF8F5', marginBottom: '0.4rem' }}>
              Roast &amp; Still
            </div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#D4A977', marginBottom: '1.25rem' }}>
              Slow Coffee · Quiet Craft
            </div>
            <p style={{ fontSize: '0.85rem', color: '#B8A698', lineHeight: 1.7, maxWidth: 300, margin: 0 }}>
              Specialty roasters in Lucknow celebrating single-origin Indian coffees, unhurried atmospheres, and considered design.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <div style={{ fontSize: '0.75rem', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#D4A977', marginBottom: '1.25rem' }}>
              Navigation
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.7rem', fontSize: '0.85rem' }}>
              {['Menu', 'Brew Finder', 'Book a Seat', 'Our Craft', 'Shops', 'Reviews'].map(link => {
                const anchor = '#' + link.toLowerCase().replace(/\s+/g, '-');
                return (
                  <li key={link}>
                    <a
                      href={anchor}
                      style={{ color: '#E8DFD5', textDecoration: 'none', transition: 'color 0.2s' }}
                      onMouseEnter={e => (e.currentTarget.style.color = '#D4A977')}
                      onMouseLeave={e => (e.currentTarget.style.color = '#E8DFD5')}
                    >
                      {link}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Branches & Operating Hours */}
          <div>
            <div style={{ fontSize: '0.75rem', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#D4A977', marginBottom: '1.25rem' }}>
              Lucknow Spaces
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.82rem' }}>
              {branches.map(b => (
                <div key={b.id}>
                  <div style={{ fontWeight: 600, color: '#FAF8F5' }}>{b.name}</div>
                  <div style={{ color: '#B8A698', fontSize: '0.75rem' }}>{b.hours}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Newsletter Demo */}
          <div>
            <div style={{ fontSize: '0.75rem', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#D4A977', marginBottom: '1.25rem' }}>
              The Slow Dispatch
            </div>
            <p style={{ fontSize: '0.82rem', color: '#B8A698', lineHeight: 1.6, marginBottom: '1rem' }}>
              Occasional notes on new micro-lot estate arrivals, brewing guides, and quiet morning events.
            </p>

            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.75rem 1rem',
                  background: 'rgba(212,169,119,0.15)',
                  border: '1px solid #D4A977',
                  borderRadius: 10,
                  color: '#D4A977',
                  fontSize: '0.82rem',
                }}
              >
                <Check size={16} />
                Subscribed. Welcome to the quiet table.
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  style={{
                    flex: 1,
                    minWidth: 0,
                    padding: '0.65rem 0.85rem',
                    borderRadius: 8,
                    background: darkMode ? '#1A120E' : '#2E1F17',
                    border: '1px solid #4A3427',
                    color: 'white',
                    fontSize: '0.82rem',
                    outline: 'none',
                  }}
                />
                <button
                  type="submit"
                  style={{
                    padding: '0.65rem 1rem',
                    borderRadius: 8,
                    background: '#D4A977',
                    color: '#140E0B',
                    border: 'none',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                  title="Subscribe"
                >
                  <span className="sm:hidden text-xs font-semibold mr-1">Join Dispatch</span>
                  <ArrowRight size={16} />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          paddingTop: '2rem',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          fontSize: '0.75rem',
          color: '#8A7568',
        }}>
          <div>
            © {new Date().getFullYear()} Roast &amp; Still. All rights reserved. Zero-backend static demo.
          </div>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <span>Hazratganj</span>
            <span>·</span>
            <span>Gomti Nagar</span>
            <span>·</span>
            <span>Aliganj</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
