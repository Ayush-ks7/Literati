import { useEffect, useState } from 'react';
import { Header, type PageRoute } from './components/Header';
// Temporarily disconnected last year's footer (Footer.tsx stays untouched)
// import { Footer } from './components/Footer';
import { Footer2 } from './components/Footer2';
import { ImageLightbox } from './components/ImageLightbox';
import { HomePage } from './pages/HomePage';
import { EventsPage, type EventCategory } from './pages/EventsPage';
import { TeamPage } from './pages/TeamPage';
import { HallOfFamePage } from './pages/HallOfFamePage';
import { MunPage } from './pages/mun';
import type { GalleryImage } from './data/literatiData';

const PAGE_TITLES: Record<PageRoute, string> = {
  home: 'Home | Literati — NIT Raipur',
  events: 'Events | Literati — NIT Raipur',
  mun: 'NITRRMUN | Literati — NIT Raipur',
  team: 'Our Team | Literati — NIT Raipur',
  'hall-of-fame': 'Hall of Fame | Literati — NIT Raipur',
};

function parseHashRoute(): { page: PageRoute; category?: EventCategory } {
  const hash = window.location.hash.replace(/^#/, '').toLowerCase();
  if (hash === 'events') return { page: 'events' };
  if (hash === 'events/online') return { page: 'events', category: 'online' };
  if (hash === 'events/readers') return { page: 'events', category: 'readers' };
  if (hash === 'events/mini') return { page: 'events', category: 'mini' };
  if (hash === 'events/litfest') return { page: 'events', category: 'litfest' };
  if (hash === 'mun') return { page: 'mun' };
  if (hash === 'team') return { page: 'team' };
  if (hash === 'hall-of-fame') return { page: 'hall-of-fame' };
  return { page: 'home' };
}

export function App() {
  const initial = parseHashRoute();
  const [currentPage, setCurrentPage] = useState<PageRoute>(initial.page);
  const [eventCategory, setEventCategory] = useState<EventCategory>(initial.category ?? 'online');
  const [lightboxImage, setLightboxImage] = useState<GalleryImage | null>(null);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute();
      setCurrentPage(next.page);
      if (next.category) setEventCategory(next.category);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (page: PageRoute) => {
    setCurrentPage(page);
    window.history.replaceState(null, '', `#${page}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openEventsCategory = (category: EventCategory) => {
    setEventCategory(category);
    setCurrentPage('events');
    window.history.replaceState(null, '', `#events/${category}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryChange = (category: EventCategory) => {
    setEventCategory(category);
    window.history.replaceState(null, '', `#events/${category}`);
  };

  return (
    <>
      <Header currentPage={currentPage} onNavigate={navigate} />

      <main id="main-content" tabIndex={-1}>
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigate}
            onOpenEventsCategory={openEventsCategory}
            onPreviewImage={setLightboxImage}
          />
        )}
        {currentPage === 'events' && (
          <EventsPage
            activeCategory={eventCategory}
            onCategoryChange={handleCategoryChange}
            onPreviewImage={setLightboxImage}
          />
        )}
        {currentPage === 'mun' && <MunPage />}
        {currentPage === 'team' && <TeamPage />}
        {currentPage === 'hall-of-fame' && <HallOfFamePage onPreviewImage={setLightboxImage} />}
      </main>

      {/* <Footer onNavigate={navigate} /> */}
      <Footer2 onNavigate={navigate} onOpenEventsCategory={openEventsCategory} />
      <ImageLightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />
    </>
  );
}

export default App;

