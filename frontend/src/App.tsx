import React, { Suspense, lazy, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useLocation,
} from 'react-router-dom';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import 'lenis/dist/lenis.css';
import { AuthProvider } from './state/AuthContext';
import { LiteratiNavbar } from './components/navigation/LiteratiNavbar';
import { CursorSparkles } from './components/effects/CursorSparkles';
import { LiteratiClubHome } from './features/home/literati';

import './App.css';

gsap.registerPlugin(ScrollTrigger);

const LazyContactUs = lazy(() => import('./features/contact/ContactUs'));
const LazySponsorPage = lazy(() => import('./SponsorPageStandalone'));
const LazyLoginPage = lazy(() => import('./features/auth/LoginPage'));
const LazySignupPage = lazy(() => import('./features/auth/SignupPage'));
const LazyForgotPasswordPage = lazy(() => import('./features/auth/ForgotPasswordPage'));
const LazyResetPasswordPage = lazy(() => import('./features/auth/ResetPasswordPage'));
const LazyParticipantDashboard = lazy(() => import('./features/participant/ParticipantDashboard'));
const LazyAdminDashboard = lazy(() => import('./features/admin/AdminDashboard'));
const LazyShilpiPage = lazy(() =>
  import('./features/publications/ShilpiPage').then((module) => ({
    default: module.ShilpiPage,
  }))
);
const LazyReadersRendezvousPage = lazy(() =>
  import('./features/events/ReadersRendezvousPage').then((module) => ({
    default: module.ReadersRendezvousPage,
  }))
);
const LazyEventsPage = lazy(() =>
  import('./features/events/ReadersRendezvousPage').then((module) => ({
    default: module.EventsPage,
  }))
);

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    ScrollTrigger.refresh();
  }, [pathname]);

  return null;
};

const ReservedPage: React.FC<{ title: string }> = ({ title }) => (
  <main className="lc-reserved-route">
    <div className="lc-reserved-card">
      <p className="lc-eyebrow lc-eyebrow-center">
        <span className="lc-eyebrow-rule" aria-hidden="true" />
        <span>LITERATI • NIT RAIPUR</span>
        <span className="lc-eyebrow-rule" aria-hidden="true" />
      </p>
      <h1>{title}</h1>
      <p>This page is reserved for future integration.</p>
      <Link to="/" className="lc-btn-secondary" style={{ textDecoration: 'none' }}>
        Return Home
      </Link>
    </div>
  </main>
);

const HomeLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="literati-shell">
    <CursorSparkles />
    <LiteratiNavbar />
    {children}
  </div>
);

export const App: React.FC = () => {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 1.4,
      autoRaf: false,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    return () => {
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, []);

  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <Suspense fallback={<div className="route-loading" role="status">Loading…</div>}>
          <Routes>
            {/* Official Literati Club Homepage */}
            <Route
              path="/"
              element={
                <HomeLayout>
                  <LiteratiClubHome />
                </HomeLayout>
              }
            />

            {/* Primary navigation links reserved for future integration */}
            <Route
              path="/events"
              element={
                <HomeLayout>
                  <LazyEventsPage />
                </HomeLayout>
              }
            />
            <Route
              path="/events/readers-rendezvous"
              element={
                <HomeLayout>
                  <LazyReadersRendezvousPage />
                </HomeLayout>
              }
            />
            <Route
              path="/shilpi"
              element={<LazyShilpiPage />}
            />
            <Route
              path="/our-team"
              element={
                <HomeLayout>
                  <ReservedPage title="OUR TEAM" />
                </HomeLayout>
              }
            />
            <Route
              path="/hall-of-fame"
              element={
                <HomeLayout>
                  <ReservedPage title="HALL OF FAME" />
                </HomeLayout>
              }
            />

            {/* Preserved standalone routes */}
            <Route path="/contactus.html" element={<LazyContactUs />} />
            <Route path="/sponsors" element={<LazySponsorPage />} />
            <Route path="/sponsors.html" element={<LazySponsorPage />} />
            <Route path="/dashboard" element={<LazyParticipantDashboard />} />
            <Route path="/admin/dashboard" element={<LazyAdminDashboard />} />
            <Route path="/login" element={<LazyLoginPage />} />
            <Route path="/signup" element={<LazySignupPage />} />
            <Route path="/register" element={<LazySignupPage />} />
            <Route path="/forgot-password" element={<LazyForgotPasswordPage />} />
            <Route path="/reset-password" element={<LazyResetPasswordPage />} />

            {/* Fallback to Literati Home */}
            <Route
              path="*"
              element={
                <HomeLayout>
                  <LiteratiClubHome />
                </HomeLayout>
              }
            />
          </Routes>
        </Suspense>
      </Router>
    </AuthProvider>
  );
};

export default App;
