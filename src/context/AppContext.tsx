import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import { branches, type Branch } from '../data/branches';
import type { MenuItem, MenuCategory } from '../data/menu';
import type { Review } from '../data/reviews';
import { demoReviews } from '../data/reviews';

// Cart
export interface CartCustomizations {
  size: 'small' | 'regular' | 'large';
  roast: 'light' | 'medium' | 'dark';
  milk: 'whole' | 'oat' | 'almond' | 'black';
  sweetness: 0 | 25 | 50 | 100;
  addons: string[];
}

export interface CartItem {
  id: string;
  menuItem: MenuItem;
  customizations: CartCustomizations;
  price: number;
  prepTime: number;
}

export interface AddedCartNotification {
  item: CartItem;
  timestamp: number;
}

// Order
export type OrderStatus = 'grinding' | 'pulling' | 'pouring' | 'ready';
export interface Order {
  id: string;
  items: CartItem[];
  branchId: string;
  pickupToken: string;
  status: OrderStatus;
  placedAt: number;
  totalTime: number; // seconds
  elapsedTime: number;
}

// Seat Booking
export interface SeatBooking {
  id: string;
  branchId: string;
  seatId: string;
  seatCode: string;
  date: string;
  timeSlot: string;
  guests: number;
  bookingId: string;
}

// Loyalty
export interface LoyaltyCard {
  stamps: number;
  redeemed: boolean;
}

interface AppContextValue {
  // Theme
  darkMode: boolean;
  toggleDarkMode: () => void;

  // Branch
  activeBranch: Branch;
  setActiveBranch: (branch: Branch) => void;

  // Menu
  activeCategory: MenuCategory;
  setActiveCategory: (cat: MenuCategory) => void;

  // Cart
  cartItems: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  lastAddedNotification: AddedCartNotification | null;
  clearLastAddedNotification: () => void;

  // Customizer Drawer
  customizerItem: MenuItem | null;
  openCustomizer: (item: MenuItem) => void;
  closeCustomizer: () => void;

  // Order
  currentOrder: Order | null;
  placeOrder: () => void;
  updateOrderStatus: (status: OrderStatus) => void;
  simulateReady: () => void;
  clearOrder: () => void;

  // Loyalty
  loyalty: LoyaltyCard;
  addStamp: () => void;
  redeemFree: () => void;
  loyaltyOpen: boolean;
  setLoyaltyOpen: (open: boolean) => void;

  // Seat Bookings
  seatBookings: SeatBooking[];
  addSeatBooking: (booking: SeatBooking) => void;

  // Reviews
  reviews: Review[];
  addReview: (review: Review) => void;

  // Bell mute
  bellMuted: boolean;
  setBellMuted: (muted: boolean) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function generatePickupToken() {
  return '#RS-' + Math.floor(100 + Math.random() * 900);
}

function generateBookingId() {
  return 'BK-' + Math.random().toString(36).toUpperCase().slice(2, 8);
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      const saved = localStorage.getItem('rs_theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });

  const [activeBranch, setActiveBranchState] = useState<Branch>(branches[0]);
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('espresso');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [lastAddedNotification, setLastAddedNotification] = useState<AddedCartNotification | null>(null);
  const [customizerItem, setCustomizerItem] = useState<MenuItem | null>(null);
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);
  const [loyalty, setLoyalty] = useState<LoyaltyCard>({ stamps: 0, redeemed: false });
  const [loyaltyOpen, setLoyaltyOpen] = useState(false);
  const [seatBookings, setSeatBookings] = useState<SeatBooking[]>([]);
  const [reviews, setReviews] = useState<Review[]>(demoReviews);
  const [bellMuted, setBellMuted] = useState(false);

  // Apply dark mode class to html document
  useEffect(() => {
    try {
      if (darkMode) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('rs_theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('rs_theme', 'light');
      }
    } catch (e) {
      console.warn('Theme update error', e);
    }
  }, [darkMode]);

  const toggleDarkMode = useCallback(() => {
    setDarkMode(prev => !prev);
  }, []);

  // Load other state from localStorage
  useEffect(() => {
    try {
      const savedLoyalty = localStorage.getItem('rs_loyalty');
      if (savedLoyalty) setLoyalty(JSON.parse(savedLoyalty));
      const savedBookings = localStorage.getItem('rs_bookings');
      if (savedBookings) setSeatBookings(JSON.parse(savedBookings));
      const savedReviews = localStorage.getItem('rs_reviews');
      if (savedReviews) setReviews(JSON.parse(savedReviews));
      const savedBranch = localStorage.getItem('rs_branch');
      if (savedBranch) {
        const b = branches.find(br => br.id === savedBranch);
        if (b) setActiveBranchState(b);
      }
    } catch (e) {
      console.warn('localStorage read failed', e);
    }
  }, []);

  const setActiveBranch = useCallback((branch: Branch) => {
    setActiveBranchState(branch);
    localStorage.setItem('rs_branch', branch.id);
  }, []);

  const addToCart = useCallback((item: CartItem) => {
    setCartItems(prev => [...prev, item]);
    setLastAddedNotification({ item, timestamp: Date.now() });
  }, []);

  const clearLastAddedNotification = useCallback(() => {
    setLastAddedNotification(null);
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCartItems(prev => prev.filter(i => i.id !== id));
  }, []);

  const clearCart = useCallback(() => setCartItems([]), []);

  const openCustomizer = useCallback((item: MenuItem) => {
    setCustomizerItem(item);
  }, []);

  const closeCustomizer = useCallback(() => setCustomizerItem(null), []);

  const placeOrder = useCallback(() => {
    if (cartItems.length === 0) return;
    const totalTime = Math.max(...cartItems.map(i => i.prepTime)) * 60;
    const order: Order = {
      id: Date.now().toString(),
      items: cartItems,
      branchId: activeBranch.id,
      pickupToken: generatePickupToken(),
      status: 'grinding',
      placedAt: Date.now(),
      totalTime,
      elapsedTime: 0,
    };
    setCurrentOrder(order);
    setCartItems([]);
    setCartOpen(false);
  }, [cartItems, activeBranch]);

  const updateOrderStatus = useCallback((status: OrderStatus) => {
    setCurrentOrder(prev => prev ? { ...prev, status } : null);
  }, []);

  const simulateReady = useCallback(() => {
    setCurrentOrder(prev => prev ? { ...prev, status: 'ready', elapsedTime: prev.totalTime } : null);
  }, []);

  const clearOrder = useCallback(() => setCurrentOrder(null), []);

  const addStamp = useCallback(() => {
    setLoyalty(prev => {
      const updated = { ...prev, stamps: Math.min(prev.stamps + 1, 6) };
      localStorage.setItem('rs_loyalty', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const redeemFree = useCallback(() => {
    setLoyalty(prev => {
      if (prev.stamps < 6) return prev;
      const updated = { stamps: 0, redeemed: false };
      localStorage.setItem('rs_loyalty', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const addSeatBooking = useCallback((booking: SeatBooking) => {
    setSeatBookings(prev => {
      const updated = [...prev, { ...booking, bookingId: generateBookingId() }];
      localStorage.setItem('rs_bookings', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const addReview = useCallback((review: Review) => {
    setReviews(prev => {
      const updated = [{ ...review, id: Date.now().toString(), date: new Date().toISOString().split('T')[0] }, ...prev];
      localStorage.setItem('rs_reviews', JSON.stringify(updated));
      return updated;
    });
  }, []);

  return (
    <AppContext.Provider value={{
      darkMode, toggleDarkMode,
      activeBranch, setActiveBranch,
      activeCategory, setActiveCategory,
      cartItems, addToCart, removeFromCart, clearCart, cartOpen, setCartOpen,
      lastAddedNotification, clearLastAddedNotification,
      customizerItem, openCustomizer, closeCustomizer,
      currentOrder, placeOrder, updateOrderStatus, simulateReady, clearOrder,
      loyalty, addStamp, redeemFree, loyaltyOpen, setLoyaltyOpen,
      seatBookings, addSeatBooking,
      reviews, addReview,
      bellMuted, setBellMuted,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
