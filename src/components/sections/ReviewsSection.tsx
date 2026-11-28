import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquarePlus, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { type ReviewCategory, type Review } from '../../data/reviews';

const filterLabels: { key: ReviewCategory; label: string }[] = [
  { key: 'all', label: 'All Reviews' },
  { key: 'coffee', label: 'Coffee Quality' },
  { key: 'ambiance', label: 'Quiet Ambiance' },
  { key: 'work-friendly', label: 'Work & Wi-Fi' },
];

export function ReviewsSection() {
  const { reviews, addReview } = useApp();
  const [activeFilter, setActiveFilter] = useState<ReviewCategory>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [category, setCategory] = useState<'coffee' | 'ambiance' | 'work-friendly'>('coffee');
  const [comment, setComment] = useState('');

  const filteredReviews = activeFilter === 'all'
    ? reviews
    : reviews.filter(r => r.category === activeFilter);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    const newReview: Review = {
      id: Date.now().toString(),
      name: name.trim(),
      rating,
      category,
      comment: comment.trim(),
      date: new Date().toISOString().split('T')[0],
      verified: true,
    };

    addReview(newReview);
    setName('');
    setComment('');
    setModalOpen(false);
  };

  return (
    <section id="reviews" className="w-full max-w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-24" style={{ background: 'var(--color-tinted)', borderTop: '1px solid var(--color-border)' }}>
      <div style={{ maxWidth: 1240, margin: '0 auto' }}>
        {/* Section Header */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: '3.5rem' }}>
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
            <Star size={13} color="var(--color-accent-gold)" fill="var(--color-accent-gold)" />
            Guest Experiences
          </div>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2.5rem, 5vw, 3.8rem)', fontWeight: 400, margin: 0, color: 'var(--color-text-primary)' }}>
            Notes from Lucknow’s Table
          </h2>
          <p style={{ maxWidth: 520, margin: '0.75rem auto 1.5rem', color: 'var(--color-text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
            What artists, engineers, writers, and slow-coffee purists think of our roast batches and spaces.
          </p>

          <button
            onClick={() => setModalOpen(true)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.75rem 1.4rem',
              borderRadius: 999,
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              color: 'var(--color-text-primary)',
              fontSize: '0.85rem',
              fontWeight: 600,
              cursor: 'pointer',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
            }}
          >
            <MessageSquarePlus size={16} />
            Write a Review
          </button>
        </div>

        {/* Filter Pills */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
          {filterLabels.map(f => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              style={{
                padding: '0.5rem 1.2rem',
                borderRadius: 999,
                border: `1px solid ${activeFilter === f.key ? 'var(--color-accent-primary)' : 'var(--color-border)'}`,
                background: activeFilter === f.key ? 'var(--color-accent-primary)' : 'var(--color-surface)',
                color: activeFilter === f.key ? 'var(--color-canvas)' : 'var(--color-text-secondary)',
                fontSize: '0.82rem',
                fontWeight: 500,
                cursor: 'pointer',
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                transition: 'all 0.15s',
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Reviews Grid */}
        <motion.div
          layout
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))',
            gap: '1.25rem',
          }}
        >
          <AnimatePresence>
            {filteredReviews.map(review => (
              <motion.div
                key={review.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                style={{
                  background: 'var(--color-surface)',
                  borderRadius: 18,
                  padding: '1.5rem',
                  border: '1px solid var(--color-border)',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {/* Header: Stars & Category */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <div style={{ display: 'flex', gap: '2px' }}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        fill={i < review.rating ? 'var(--color-accent-gold)' : 'none'}
                        color={i < review.rating ? 'var(--color-accent-gold)' : 'var(--color-border)'}
                      />
                    ))}
                  </div>
                  <span style={{
                    fontSize: '0.68rem',
                    fontFamily: 'JetBrains Mono, monospace',
                    textTransform: 'uppercase',
                    color: 'var(--color-text-secondary)',
                    background: 'var(--color-tinted)',
                    padding: '0.15rem 0.5rem',
                    borderRadius: 999,
                    border: '1px solid var(--color-border)',
                  }}>
                    {review.category}
                  </span>
                </div>

                {/* Comment */}
                <p style={{
                  fontSize: '0.88rem',
                  color: 'var(--color-text-primary)',
                  lineHeight: 1.6,
                  margin: '0 0 1.25rem',
                  flex: 1,
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                }}>
                  "{review.comment}"
                </p>

                {/* Author Info */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '0.75rem',
                  borderTop: '1px solid var(--color-border)',
                  fontSize: '0.75rem',
                  color: 'var(--color-text-secondary)',
                }}>
                  <div style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>
                    {review.name}
                    {review.verified && (
                      <span style={{ color: '#059669', marginLeft: '0.4rem', fontSize: '0.68rem', fontWeight: 500 }}>
                        ✓ Verified Guest
                      </span>
                    )}
                  </div>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem' }}>
                    {review.date}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Write a Review Modal */}
      <AnimatePresence>
        {modalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              style={{
                position: 'fixed',
                inset: 0,
                background: 'rgba(20,14,11,0.65)',
                backdropFilter: 'blur(4px)',
                zIndex: 90,
              }}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              style={{
                position: 'fixed',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 95,
                width: '90%',
                maxWidth: 480,
                background: 'var(--color-surface)',
                borderRadius: 20,
                border: '1px solid var(--color-border)',
                boxShadow: '0 24px 60px rgba(0,0,0,0.3)',
                padding: '2rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.75rem', fontWeight: 600, margin: 0, color: 'var(--color-text-primary)' }}>
                  Write a Guest Note
                </h3>
                <button
                  onClick={() => setModalOpen(false)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)', padding: '0.2rem' }}
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: '0.4rem' }}>
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Vikram Seth"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.85rem',
                      borderRadius: 10,
                      border: '1px solid var(--color-border)',
                      background: 'var(--color-canvas)',
                      fontSize: '0.85rem',
                      color: 'var(--color-text-primary)',
                      outline: 'none',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: '0.4rem' }}>
                    Rating
                  </label>
                  <div style={{ display: 'flex', gap: '0.4rem' }}>
                    {[1, 2, 3, 4, 5].map(st => (
                      <button
                        type="button"
                        key={st}
                        onClick={() => setRating(st)}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          padding: '0.2rem',
                        }}
                      >
                        <Star
                          size={24}
                          fill={st <= rating ? 'var(--color-accent-gold)' : 'none'}
                          color={st <= rating ? 'var(--color-accent-gold)' : 'var(--color-border)'}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: '0.4rem' }}>
                    Category
                  </label>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {[
                      { key: 'coffee' as const, label: 'Coffee' },
                      { key: 'ambiance' as const, label: 'Ambiance' },
                      { key: 'work-friendly' as const, label: 'Work-Friendly' },
                    ].map(c => (
                      <button
                        type="button"
                        key={c.key}
                        onClick={() => setCategory(c.key)}
                        style={{
                          flex: 1,
                          padding: '0.5rem',
                          borderRadius: 8,
                          border: `1px solid ${category === c.key ? 'var(--color-accent-primary)' : 'var(--color-border)'}`,
                          background: category === c.key ? 'var(--color-accent-primary)' : 'var(--color-canvas)',
                          color: category === c.key ? 'var(--color-canvas)' : 'var(--color-text-secondary)',
                          fontSize: '0.78rem',
                          fontWeight: 500,
                          cursor: 'pointer',
                        }}
                      >
                        {c.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: '0.4rem' }}>
                    Your Experience
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="How was the pour, the service, or the quiet corner?"
                    value={comment}
                    onChange={e => setComment(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.85rem',
                      borderRadius: 10,
                      border: '1px solid var(--color-border)',
                      background: 'var(--color-canvas)',
                      fontSize: '0.85rem',
                      color: 'var(--color-text-primary)',
                      fontFamily: 'Plus Jakarta Sans, sans-serif',
                      resize: 'none',
                      outline: 'none',
                    }}
                  />
                </div>

                <button
                  type="submit"
                  style={{
                    padding: '0.85rem',
                    borderRadius: 999,
                    background: 'var(--color-accent-primary)',
                    color: 'var(--color-canvas)',
                    border: 'none',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    fontFamily: 'Plus Jakarta Sans, sans-serif',
                  }}
                >
                  Publish Note to Board
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
