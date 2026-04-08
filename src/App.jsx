import { Suspense, useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './App.css';
import Navbar from './Component/Navbar/nav';
import { Footer } from './Component/Footer/footer';
import ScrollToTop from './Component/UI/ScrollToTop';
import WhatsAppButton from './Component/UI/WhatsAppButton';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const location = useLocation();
  const lenisRef = useRef(null);
  
  useEffect(() => {
    // Initialize Lenis with refined parameters
    const lenis = new Lenis({
      duration: 0.7,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.1, // Slightly snappier
      smoothTouch: false,
      touchMultiplier: 2,
    });

    lenisRef.current = lenis;

    // Synchronize Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    function update(time) {
      lenis.raf(time * 1000);
    }

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0); // Improves performance for fast scroll

    // Clean up
    return () => {
      gsap.ticker.remove(update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Global Route-Change Handler
  useEffect(() => {
    // Perform scroll to top using Lenis if available, otherwise fallback to window
    if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
    } else {
        window.scrollTo(0, 0);
    }
    
    // Components will handle their own ScrollTrigger cleanup via useGSAP.
    // Refresh once strictly if needed
    ScrollTrigger.refresh();
  }, [location.pathname]);
 
  return (
    <div className="min-h-screen flex flex-col justify-between">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-[var(--primary)] font-bold tracking-widest uppercase bg-[var(--surface)]">Loading...</div>}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <ScrollToTop />
      <WhatsAppButton />
    </div>
  );
}

export default App;
