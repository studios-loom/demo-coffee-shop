import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, Users, MapPin, Sparkles, X, ChevronRight, Armchair } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { branches } from '../../data/branches';
import { cafeSeats, defaultReservedSeats, timeSlots, type Seat } from '../../data/seats';

export function SeatBooking() {
  const { activeBranch, setActiveBranch, seatBookings, addSeatBooking } = useApp();
  const [selectedDate, setSelectedDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [selectedTime, setSelectedTime] = useState(timeSlots[1]);
  const [guests, setGuests] = useState(1);
  const [selectedSeat, setSelectedSeat] = useState<Seat | null>(null);
  const [hoveredSeat, setHoveredSeat] = useState<Seat | null>(null);
  const [hoveredBranchId, setHoveredBranchId] = useState<string | null>(null);
  const [bookingSuccessPass, setBookingSuccessPass] = useState<{
    bookingId: string;
    seatCode: string;
    branchName: string;
    date: string;
    time: string;
    guests: number;
  } | null>(null);

  // Check if seat is reserved in current branch (either pre-seeded or locally booked)
  const isReserved = (seatId: string) => {
    const preReserved = defaultReservedSeats[activeBranch.id] || [];
    if (preReserved.includes(seatId)) return true;
    const locallyBooked = seatBookings.some(
      b => b.branchId === activeBranch.id && b.seatId === seatId && b.date === selectedDate && b.timeSlot === selectedTime
    );
    return locallyBooked;
  };

  const handleSeatClick = (seat: Seat) => {
    if (isReserved(seat.id)) return;
    setSelectedSeat(prev => (prev?.id === seat.id ? null : seat));
  };

  const handleConfirmBooking = () => {
    if (!selectedSeat) return;
    const bId = 'RS-PASS-' + Math.floor(1000 + Math.random() * 9000);
    const newBooking = {
      id: Date.now().toString(),
      branchId: activeBranch.id,
      seatId: selectedSeat.id,
      seatCode: selectedSeat.code,
      date: selectedDate,
      timeSlot: selectedTime,
      guests,
      bookingId: bId,
    };
    addSeatBooking(newBooking);
    setBookingSuccessPass({
      bookingId: bId,
      seatCode: selectedSeat.code,
      branchName: activeBranch.name,
      date: selectedDate,
      time: selectedTime,
      guests,
    });
    setSelectedSeat(null);
  };

  return (
    <section id="seat-booking" className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24" style={{ background: 'var(--color-canvas)' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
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
          <Armchair size={13} color="var(--color-accent-gold)" />
          Architectural Floor Reservation
        </div>
        <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2.5rem, 5vw, 3.8rem)', fontWeight: 400, margin: 0, color: 'var(--color-text-primary)' }}>
          Reserve Your Quiet Corner
        </h2>
        <p style={{ maxWidth: 520, margin: '0.75rem auto 0', color: 'var(--color-text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
          Choose your branch, date, and exact table. From sunny window bars to high-speed power desks and quiet study booths.
        </p>
      </div>

      {/* Main Reservation Card */}
      <div style={{
        background: 'var(--color-surface)',
        borderRadius: 24,
        border: '1px solid var(--color-border)',
        boxShadow: '0 16px 40px rgba(35,23,16,0.06)',
        overflow: 'hidden',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
      }}>
        {/* Left Column: Filters & Seat Details */}
        <div className="p-4 sm:p-8 flex flex-col gap-6 min-w-0" style={{ borderRight: '1px solid var(--color-border)' }}>
          {/* Branch Picker with Hover Info Popover */}
          <div className="relative">
            <div className="flex items-center justify-between mb-2">
              <label style={{ display: 'block', fontSize: '0.75rem', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', color: 'var(--color-text-secondary)' }}>
                1. Location
              </label>
              <span className="text-[0.68rem] text-[var(--color-text-secondary)] font-mono">
                Hover for studio details
              </span>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {branches.map(b => {
                const isSelected = b.id === activeBranch.id;
                const isHovered = hoveredBranchId === b.id;

                return (
                  <div
                    key={b.id}
                    className="relative"
                    onMouseEnter={() => setHoveredBranchId(b.id)}
                    onMouseLeave={() => setHoveredBranchId(null)}
                  >
                    <button
                      onClick={() => {
                        setActiveBranch(b);
                        setSelectedSeat(null);
                      }}
                      onFocus={() => setHoveredBranchId(b.id)}
                      onBlur={() => setHoveredBranchId(null)}
                      style={{
                        padding: '0.55rem 0.85rem',
                        borderRadius: 8,
                        border: `1px solid ${isSelected ? 'var(--color-accent-primary)' : 'var(--color-border)'}`,
                        background: isSelected ? 'var(--color-accent-primary)' : 'transparent',
                        color: isSelected ? 'var(--color-canvas)' : 'var(--color-text-primary)',
                        fontSize: '0.8rem',
                        fontWeight: 500,
                        cursor: 'pointer',
                        transition: 'all 0.15s',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                      }}
                    >
                      <span
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: '50%',
                          background:
                            b.crowdLevel === 'quiet'
                              ? '#22c55e'
                              : b.crowdLevel === 'moderate'
                              ? '#f59e0b'
                              : '#ef4444',
                        }}
                      />
                      <span>{b.shortName}</span>
                    </button>

                    {/* Floating Branch Details Popover Card */}
                    <AnimatePresence>
                      {isHovered && (
                        <motion.div
                          initial={{ opacity: 0, y: 6, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 4, scale: 0.96 }}
                          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute left-0 top-full mt-2 z-40 w-64 max-w-[calc(100vw-3rem)] rounded-xl border p-3 shadow-xl pointer-events-none"
                          style={{
                            background: 'var(--color-surface)',
                            borderColor: 'var(--color-border)',
                            boxShadow: '0 14px 32px rgba(0, 0, 0, 0.22)',
                          }}
                        >
                          {/* Location & Address */}
                          <div className="flex flex-col gap-0.5 mb-2">
                            <span className="text-xs font-semibold text-[var(--color-text-primary)] font-serif text-[0.88rem]">
                              {b.name}
                            </span>
                            <span className="text-[0.7rem] text-[var(--color-text-secondary)] flex items-center gap-1">
                              <MapPin size={11} className="text-[var(--color-accent-gold)] flex-shrink-0" />
                              {b.address}
                            </span>
                          </div>

                          {/* Current Status & Wait Time */}
                          <div className="flex items-center gap-1.5 py-1.5 px-2 rounded-lg bg-[var(--color-tinted)] border border-[var(--color-border)] mb-2 text-[0.7rem] font-mono">
                            <span
                              className="w-2 h-2 rounded-full animate-pulse flex-shrink-0"
                              style={{
                                background:
                                  b.crowdLevel === 'quiet'
                                    ? '#22c55e'
                                    : b.crowdLevel === 'moderate'
                                    ? '#f59e0b'
                                    : '#ef4444',
                              }}
                            />
                            <span className="font-semibold capitalize text-[var(--color-text-primary)]">
                              {b.crowdLevel}
                            </span>
                            <span className="text-[var(--color-text-secondary)]">·</span>
                            <span className="text-[var(--color-text-secondary)]">
                              {b.waitTime} min per order
                            </span>
                          </div>

                          {/* Environment / Vibe Tags */}
                          <div className="flex flex-wrap gap-1">
                            {b.tags.map(tag => (
                              <span
                                key={tag}
                                className="text-[0.62rem] px-1.5 py-0.5 rounded-md bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-secondary)] font-medium"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Date, Time & Guests Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.75rem', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: '0.4rem' }}>
                <Calendar size={12} />
                Date
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={e => setSelectedDate(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.55rem 0.75rem',
                  borderRadius: 8,
                  border: '1px solid var(--color-border)',
                  background: 'var(--color-canvas)',
                  fontSize: '0.82rem',
                  color: 'var(--color-text-primary)',
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                }}
              />
            </div>
            <div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.75rem', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: '0.4rem' }}>
                <Users size={12} />
                Guests
              </label>
              <select
                value={guests}
                onChange={e => setGuests(Number(e.target.value))}
                style={{
                  width: '100%',
                  padding: '0.55rem 0.75rem',
                  borderRadius: 8,
                  border: '1px solid var(--color-border)',
                  background: 'var(--color-canvas)',
                  fontSize: '0.82rem',
                  color: 'var(--color-text-primary)',
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                }}
              >
                {[1, 2, 3, 4].map(g => (
                  <option key={g} value={g}>
                    {g} {g === 1 ? 'Guest (Solo)' : 'Guests'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Time Slot */}
          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.75rem', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
              <Clock size={12} />
              Time Slot
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.45rem' }}>
              {timeSlots.map(t => (
                <button
                  key={t}
                  onClick={() => setSelectedTime(t)}
                  style={{
                    padding: '0.45rem',
                    borderRadius: 8,
                    border: `1px solid ${selectedTime === t ? 'var(--color-accent-primary)' : 'var(--color-border)'}`,
                    background: selectedTime === t ? 'var(--color-tinted)' : 'var(--color-surface)',
                    color: selectedTime === t ? 'var(--color-accent-primary)' : 'var(--color-text-secondary)',
                    fontSize: '0.75rem',
                    fontWeight: selectedTime === t ? 600 : 400,
                    cursor: 'pointer',
                    fontFamily: 'JetBrains Mono, monospace',
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Selected Seat Overview & Confirm */}
          <div style={{
            marginTop: 'auto',
            padding: '1.25rem',
            background: 'var(--color-tinted)',
            borderRadius: 14,
            border: '1px solid var(--color-border)',
          }}>
            {selectedSeat ? (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                  <span style={{ fontSize: '0.75rem', fontFamily: 'JetBrains Mono, monospace', color: 'var(--color-accent-primary)', textTransform: 'uppercase', fontWeight: 600 }}>
                    Selected: {selectedSeat.code} · {selectedSeat.label}
                  </span>
                  <span style={{ fontSize: '0.7rem', color: '#059669', fontWeight: 600 }}>Available</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginBottom: '1rem' }}>
                  {selectedSeat.perks.map(p => (
                    <span key={p} style={{ fontSize: '0.68rem', padding: '0.15rem 0.5rem', background: 'var(--color-surface)', borderRadius: 999, color: 'var(--color-text-secondary)', border: '1px solid var(--color-border)' }}>
                      {p}
                    </span>
                  ))}
                </div>
                <button
                  onClick={handleConfirmBooking}
                  style={{
                    width: '100%',
                    padding: '0.85rem',
                    borderRadius: 10,
                    background: 'var(--color-accent-primary)',
                    color: 'var(--color-canvas)',
                    border: 'none',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.4rem',
                    fontFamily: 'Plus Jakarta Sans, sans-serif',
                  }}
                >
                  Confirm Chair Pass ({selectedSeat.code})
                  <ChevronRight size={16} />
                </button>
              </div>
            ) : (
              <div style={{ textAlign: 'center', color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
                <Armchair size={22} style={{ margin: '0 auto 0.4rem', opacity: 0.6 }} />
                Click an available table or bar chair on the 2D floor plan to reserve.
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Interactive 2D SVG Floor Plan */}
        <div className="p-4 sm:p-8 flex flex-col min-w-0" style={{ background: 'var(--color-canvas)' }}>
          {/* Legend */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.75rem', fontFamily: 'JetBrains Mono, monospace', color: 'var(--color-text-secondary)', textTransform: 'uppercase' }}>
              Floor Plan: {activeBranch.name}
            </span>
            <div style={{ display: 'flex', gap: '0.8rem', fontSize: '0.72rem', color: 'var(--color-text-secondary)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <span style={{ width: 10, height: 10, borderRadius: 2, background: 'var(--color-surface)', border: '1px solid var(--color-accent-gold)' }} /> Available
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <span style={{ width: 10, height: 10, borderRadius: 2, background: 'var(--color-accent-primary)' }} /> Selected
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <span style={{ width: 10, height: 10, borderRadius: 2, background: 'var(--color-border)', opacity: 0.8 }} /> Reserved
              </span>
            </div>
          </div>

          {/* SVG Canvas - Responsive w-full h-auto */}
          <div style={{ flex: 1, position: 'relative', minHeight: 340, background: 'var(--color-surface)', borderRadius: 16, border: '1px solid var(--color-border)', padding: '1rem', overflow: 'hidden' }}>
            <svg
              viewBox="0 0 420 236"
              className="w-full h-auto"
              style={{ maxHeight: 400, display: 'block' }}
            >
              {/* 1. Barista Bar Counter - OUTSIDE and ABOVE the top dashed border line */}
              <g>
                <rect x="155" y="8" width="110" height="24" rx="6" fill="var(--color-tinted)" stroke="var(--color-accent-gold)" strokeWidth="1.2" />
                <text x="210" y="23" textAnchor="middle" fill="var(--color-text-primary)" fontSize="8.5" fontWeight="600" fontFamily="JetBrains Mono, monospace" letterSpacing="0.08em">
                  BARISTA BAR
                </text>
              </g>

              {/* 2. Room Outline (Dashed Border) - Clean spacing below the Barista Bar */}
              <rect x="10" y="46" width="400" height="180" rx="10" fill="none" stroke="var(--color-border)" strokeWidth="1.5" strokeDasharray="4 4" />

              {/* 3. Zone Headers - Cleanly positioned below the top border, with balanced space above the seats */}
              <text x="54" y="64" textAnchor="middle" fill="var(--color-text-secondary)" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" letterSpacing="0.06em">
                WINDOW BAR
              </text>
              <text x="157" y="64" textAnchor="middle" fill="var(--color-text-secondary)" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" letterSpacing="0.06em">
                WORK DESKS
              </text>
              <text x="265" y="64" textAnchor="middle" fill="var(--color-text-secondary)" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" letterSpacing="0.06em">
                QUIET BOOTHS
              </text>
              <text x="358" y="64" textAnchor="middle" fill="var(--color-text-secondary)" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" letterSpacing="0.06em">
                COURTYARD
              </text>

              {/* 4. Interactive Seats */}
              {cafeSeats.map(seat => {
                const reserved = isReserved(seat.id);
                const selected = selectedSeat?.id === seat.id;
                const isHovered = hoveredSeat?.id === seat.id;

                const fillColor = selected
                  ? 'var(--color-accent-primary)'
                  : reserved
                  ? 'var(--color-border)'
                  : isHovered
                  ? 'var(--color-tinted)'
                  : 'var(--color-surface)';

                const strokeColor = selected
                  ? 'var(--color-accent-primary)'
                  : reserved
                  ? 'var(--color-border)'
                  : 'var(--color-accent-gold)';

                const textColor = selected
                  ? 'var(--color-canvas)'
                  : reserved
                  ? 'var(--color-text-secondary)'
                  : 'var(--color-text-primary)';

                return (
                  <g
                    key={seat.id}
                    onClick={() => handleSeatClick(seat)}
                    onMouseEnter={() => setHoveredSeat(seat)}
                    onMouseLeave={() => setHoveredSeat(null)}
                    style={{ cursor: reserved ? 'not-allowed' : 'pointer' }}
                  >
                    <rect
                      x={seat.x}
                      y={seat.y}
                      width={seat.width}
                      height={seat.height}
                      rx="5"
                      fill={fillColor}
                      stroke={strokeColor}
                      strokeWidth={selected ? 2 : 1.2}
                      style={{ transition: 'all 0.15s ease' }}
                    />
                    <text
                      x={seat.x + seat.width / 2}
                      y={seat.y + seat.height / 2 + 3}
                      textAnchor="middle"
                      fill={textColor}
                      fontSize="9"
                      fontWeight="600"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {seat.code}
                    </text>
                  </g>
                );
              })}

              {/* 5. Entrance Indicator - Cleanly centered at bottom */}
              <text x="210" y="220" textAnchor="middle" fill="var(--color-text-secondary)" fontSize="8" fontFamily="JetBrains Mono, monospace" letterSpacing="0.1em">
                ▼ MAIN ENTRANCE ▼
              </text>
            </svg>

            {/* Hover Tooltip Overlay */}
            {hoveredSeat && (
              <div style={{
                position: 'absolute',
                bottom: 12,
                left: 12,
                background: 'var(--color-surface)',
                color: 'var(--color-text-primary)',
                border: '1px solid var(--color-border)',
                padding: '0.45rem 0.8rem',
                borderRadius: 8,
                fontSize: '0.72rem',
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                pointerEvents: 'none',
                boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
              }}>
                <strong>{hoveredSeat.code} · {hoveredSeat.label}</strong>
                <span style={{ opacity: 0.85, marginLeft: '0.4rem' }}>
                  ({hoveredSeat.perks.join(' · ')})
                  {isReserved(hoveredSeat.id) ? ' [Reserved]' : ' [Click to Select]'}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Booking Pass Modal */}
      <AnimatePresence>
        {bookingSuccessPass && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setBookingSuccessPass(null)}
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
                maxWidth: 420,
                background: 'var(--color-surface)',
                borderRadius: 20,
                border: '1px solid var(--color-border)',
                boxShadow: '0 24px 60px rgba(0,0,0,0.3)',
                overflow: 'hidden',
              }}
            >
              {/* Pass Header */}
              <div style={{ padding: '1.5rem', background: 'var(--color-tinted)', color: 'var(--color-text-primary)', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.68rem', color: 'var(--color-accent-gold)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                    Digital Seat Pass
                  </div>
                  <h4 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.6rem', margin: '0.2rem 0', color: 'var(--color-text-primary)' }}>
                    Seat {bookingSuccessPass.seatCode} Confirmed
                  </h4>
                  <div style={{ fontSize: '0.78rem', color: 'var(--color-text-secondary)' }}>
                    Pass ID: {bookingSuccessPass.bookingId}
                  </div>
                </div>
                <button
                  onClick={() => setBookingSuccessPass(null)}
                  style={{ background: 'none', border: 'none', color: 'var(--color-text-secondary)', cursor: 'pointer', padding: '0.2rem' }}
                >
                  <X size={20} />
                </button>
              </div>

              {/* Pass Details */}
              <div style={{ padding: '1.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                  <div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)', textTransform: 'uppercase', fontFamily: 'JetBrains Mono, monospace' }}>Branch</span>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>{bookingSuccessPass.branchName}</div>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)', textTransform: 'uppercase', fontFamily: 'JetBrains Mono, monospace' }}>Date</span>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>{bookingSuccessPass.date}</div>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)', textTransform: 'uppercase', fontFamily: 'JetBrains Mono, monospace' }}>Time Slot</span>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>{bookingSuccessPass.time}</div>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)', textTransform: 'uppercase', fontFamily: 'JetBrains Mono, monospace' }}>Party Size</span>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>{bookingSuccessPass.guests} Guest{bookingSuccessPass.guests > 1 ? 's' : ''}</div>
                  </div>
                </div>

                <div style={{ padding: '0.85rem', background: 'var(--color-tinted)', borderRadius: 10, fontSize: '0.75rem', color: 'var(--color-text-secondary)', textAlign: 'center', lineHeight: 1.5 }}>
                  ✓ Saved to localStorage. Show this digital pass to the host at the entrance counter upon arrival.
                </div>

                <button
                  onClick={() => setBookingSuccessPass(null)}
                  style={{
                    width: '100%',
                    marginTop: '1.25rem',
                    padding: '0.8rem',
                    borderRadius: 999,
                    background: 'var(--color-accent-primary)',
                    color: 'var(--color-canvas)',
                    border: 'none',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    fontFamily: 'Plus Jakarta Sans, sans-serif',
                  }}
                >
                  Done
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
