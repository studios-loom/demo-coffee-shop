import { AppProvider } from './context/AppContext';
import { ScrollProgressBar } from './components/animations/ScrollProgressBar';
import { FloatingBeans } from './components/animations/FloatingBeans';
import { HorizontalBeanRibbon } from './components/animations/HorizontalBeanRibbon';
import { Navbar } from './components/sections/Navbar';
import { Hero } from './components/sections/Hero';
import { MenuSection } from './components/sections/MenuSection';
import { CustomizerDrawer } from './components/sections/CustomizerDrawer';
import { CartDrawer } from './components/sections/CartDrawer';
import { OrderTracker } from './components/sections/OrderTracker';
import { LoyaltyModal } from './components/sections/LoyaltyModal';
import { BrewFinder } from './components/sections/BrewFinder';
import { SeatBooking } from './components/sections/SeatBooking';
import { CraftSection } from './components/sections/CraftSection';
import { ShopsSection } from './components/sections/ShopsSection';
import { ReviewsSection } from './components/sections/ReviewsSection';
import { Footer } from './components/sections/Footer';
import './index.css';

function MainContent() {
  return (
    <div
      className="relative min-h-screen w-full max-w-full text-[var(--color-text-primary)] bg-[var(--color-canvas)] selection:bg-[#C69C6D] selection:text-white"
      style={{ overflowX: 'clip' }}
    >
      {/* Top thin scroll progress bar */}
      <ScrollProgressBar />

      {/* Ambient floating roasted beans parallax layer */}
      <FloatingBeans />

      {/* Sticky minimalist Navbar with live branch switcher, bean theme toggle, loyalty & cart badges */}
      <Navbar />

      <main className="relative z-10 w-full max-w-full" style={{ overflowX: 'clip' }}>
        {/* Hero Section */}
        <Hero />

        {/* Horizontal scroll-linked roast milestones & origin ribbon */}
        <HorizontalBeanRibbon />

        {/* Pre-Order Menu */}
        <MenuSection />

        {/* 3-Step Interactive Sensory Brew Finder */}
        <BrewFinder />

        {/* Interactive 2D Cafe Seat Reservation Map */}
        <SeatBooking />

        {/* About, Bento Grid, and Interactive Extraction Switcher */}
        <CraftSection />

        {/* 3 Lucknow Branches with live wait-time & crowd meter */}
        <ShopsSection />

        {/* Reviews Section with filters and review form */}
        <ReviewsSection />
      </main>

      {/* Minimalist Footer */}
      <Footer />

      {/* Slide-over Drawers and Modals */}
      <CustomizerDrawer />
      <CartDrawer />
      <OrderTracker />
      <LoyaltyModal />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
