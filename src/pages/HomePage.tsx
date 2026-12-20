import { ArrowRight, BookOpen, Globe, Sparkles, Trophy, Users } from 'lucide-react';
import { CLUB_INFO, type GalleryImage } from '../data/literatiData';
import type { PageRoute } from '../components/Header';
import type { EventCategory } from './EventsPage';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenEventsCategory: (category: EventCategory) => void;
  onPreviewImage: (img: GalleryImage) => void;
}

export function HomePage({ onNavigate, onOpenEventsCategory, onPreviewImage }: HomePageProps) {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow eyebrow-light">NIT Raipur · Literary Committee</span>
            <h1 className="hero-title">
              Where words shape <em>thought</em> &amp; culture.
            </h1>
            <p className="hero-lead">{CLUB_INFO.missionLead}</p>
            <div className="hero-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onOpenEventsCategory('litfest')}
              >
                <span>Explore LITFEST 2.0</span>
                <ArrowRight size={17} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => onNavigate('events')}
              >
                Browse All Events
              </button>
            </div>
          </div>

          <div className="hero-visual">
            <figure className="hero-frame hero-frame-wide">
              <button
                type="button"
                onClick={() =>
                  onPreviewImage({
                    src: '/images/abyssal-1.jpg',
                    alt: 'Abyssal Tribunal courtroom debate at PPT Hall during LITFEST 2.0',
                    caption: 'Abyssal Tribunal — LITFEST 2.0 “Blue Pulse” (2nd November 2026)',
                  })
                }
                style={{ padding: 0, border: 0, width: '100%', cursor: 'pointer', display: 'block', background: 'none' }}
                aria-label="Open larger view of Abyssal Tribunal photo"
              >
                <img
                  src="/images/abyssal-1.jpg"
                  alt="Abyssal Tribunal courtroom debate at PPT Hall during LITFEST 2.0"
                />
              </button>
              <figcaption>Abyssal Tribunal · LITFEST 2.0 “Blue Pulse”</figcaption>
            </figure>

            <figure className="hero-frame hero-frame-cover">
              <button
                type="button"
                onClick={() =>
                  onPreviewImage({
                    src: '/images/shilpi-10.png',
                    alt: 'Shilpi 10th Edition cover themed Jungle Karma',
                    caption: 'Shilpi 10th Edition (2026) — Jungle Karma · Cover by Harshit Jhariya',
                  })
                }
                style={{ padding: 0, border: 0, width: '100%', cursor: 'pointer', display: 'block', background: 'none' }}
                aria-label="Open larger view of Shilpi 10th Edition cover"
              >
                <img src="/images/shilpi-10.png" alt="Shilpi 10th Edition cover themed Jungle Karma" />
              </button>
              <figcaption>Shilpi 10th Ed. · Jungle Karma</figcaption>
            </figure>

            <figure className="hero-frame hero-frame-cover">
              <button
                type="button"
                onClick={() =>
                  onPreviewImage({
                    src: '/images/shilpi-9.jpeg',
                    alt: 'Shilpi 9th Edition cover themed Chronicles of Cosmos',
                    caption: 'Shilpi 9th Edition (2025) — Chronicles of Cosmos',
                  })
                }
                style={{ padding: 0, border: 0, width: '100%', cursor: 'pointer', display: 'block', background: 'none' }}
                aria-label="Open larger view of Shilpi 9th Edition cover"
              >
                <img src="/images/shilpi-9.jpeg" alt="Shilpi 9th Edition cover themed Chronicles of Cosmos" />
              </button>
              <figcaption>Shilpi 9th Ed. · Cosmos</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="fact-strip" aria-label="Documented report highlights">
        <div className="container fact-grid">
          <div className="fact-item">
            <div className="fact-value">200–250</div>
            <div className="fact-label">Students at LITFEST 2026 &amp; Literary Quiz</div>
          </div>
          <div className="fact-item">
            <div className="fact-value">110</div>
            <div className="fact-label">Delegates across NITRRMUN 2.0 (3 committees)</div>
          </div>
          <div className="fact-item">
            <div className="fact-value">25</div>
            <div className="fact-label">Readers at LitFest Special Readers’ Rendezvous</div>
          </div>
          <div className="fact-item">
            <div className="fact-value">10th</div>
            <div className="fact-label">Edition of Shilpi, the annual college magazine</div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Explore Literati</span>
            <h2 className="section-title">Four pillars of campus literary life</h2>
            <p className="section-desc">
              Jump directly into any section of our archive—from weekly digital columns and intimate chai-side
              book discussions to flagship festivals and the people behind them.
            </p>
          </div>

          <div className="pillars-grid">
            <article className="pillar-card">
              <div className="pillar-icon" aria-hidden="true">
                <Globe size={20} />
              </div>
              <h3>Online Presence</h3>
              <p>
                Deshaj, Weekly Vital Reads, Campus Chronicles, Word of the Day, Festival Insights, and Reels
                for Engagement.
              </p>
              <button
                type="button"
                className="card-action"
                onClick={() => onOpenEventsCategory('online')}
              >
                <span>Open Online Presence</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </article>

            <article className="pillar-card">
              <div className="pillar-icon" aria-hidden="true">
                <BookOpen size={20} />
              </div>
              <h3>Readers’ Rendezvous</h3>
              <p>
                Monthly reading circle at Pi Chai across Hindi, English, Marathi, and Telugu—documented from
                Session 4 through the LitFest Special Edition.
              </p>
              <button
                type="button"
                className="card-action"
                onClick={() => onOpenEventsCategory('readers')}
              >
                <span>View Reading Sessions</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </article>

            <article className="pillar-card">
              <div className="pillar-icon" aria-hidden="true">
                <Sparkles size={20} />
              </div>
              <h3>Mini Events</h3>
              <p>
                Book Donation Drive, Author Interaction, Essay Writing, Painting Competition, Spell Bee, and
                Design-O-Mania (plus Swell Podcast status).
              </p>
              <button
                type="button"
                className="card-action"
                onClick={() => onOpenEventsCategory('mini')}
              >
                <span>Browse Mini Events</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </article>

            <article className="pillar-card">
              <div className="pillar-icon" aria-hidden="true">
                <Trophy size={20} />
              </div>
              <h3>LITFEST &amp; Shilpi</h3>
              <p>
                Literary Quiz, Story Forge, Tube Trolls, Poetry Slam, Literary Marathon, Abyssal Tribunal,
                MUN, and NIT Raipur’s annual magazine Shilpi.
              </p>
              <button
                type="button"
                className="card-action"
                onClick={() => onOpenEventsCategory('litfest')}
              >
                <span>Explore LITFEST</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </article>
          </div>
        </div>
      </section>

      <section className="page-section page-section-alt">
        <div className="container editorial-split">
          <div>
            <span className="eyebrow">Vision &amp; Ethos</span>
            <h2 className="section-title" style={{ marginBlock: '0.5rem 1.25rem' }}>
              Literature as holistic grooming
            </h2>
            <blockquote className="mission-quote">“{CLUB_INFO.signatureQuote}”</blockquote>
            <p className="section-desc">{CLUB_INFO.missionSecondary}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.5rem' }}>
              <button type="button" className="btn btn-primary" onClick={() => onNavigate('team')}>
                <Users size={16} aria-hidden="true" />
                <span>Meet Our Team</span>
              </button>
              <button type="button" className="btn btn-outline" onClick={() => onNavigate('hall-of-fame')}>
                <Trophy size={16} aria-hidden="true" />
                <span>Hall of Fame</span>
              </button>
            </div>
          </div>

          <aside className="report-source-card" aria-label="Source documents">
            <h3>Archival Transparency</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--charcoal-muted)', marginBottom: '1rem' }}>
              Every event, date, name, and winner on this website is sourced directly from the two official
              reports below. Unrecorded items are explicitly shown as <strong>Data unavailable</strong>.
            </p>
            <ul className="source-list">
              {CLUB_INFO.sourceReports.map((rep) => (
                <li key={rep.file}>
                  <strong style={{ display: 'block', color: 'var(--teal-dark)' }}>{rep.file}</strong>
                  <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--charcoal)' }}>
                    {rep.label}
                  </span>
                  <p style={{ fontSize: '0.82rem', color: 'var(--charcoal-muted)', marginTop: '0.25rem' }}>
                    {rep.covers}
                  </p>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-header-row">
            <div className="section-header" style={{ marginBottom: 0 }}>
              <span className="eyebrow">Featured Highlights</span>
              <h2 className="section-title">Moments from the reports</h2>
            </div>
            <button type="button" className="btn btn-outline" onClick={() => onNavigate('events')}>
              <span>All Events</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="highlights-grid">
            <article className="highlight-card">
              <div className="highlight-media">
                <img
                  src="/images/hindu-quiz-1.jpg"
                  alt="The Hindu Quiz at Hira Auditorium during LITFEST 2026"
                  loading="lazy"
                />
              </div>
              <div className="highlight-body">
                <span className="badge" style={{ alignSelf: 'flex-start' }}>
                  LITFEST 2026 · Jungle Karma
                </span>
                <h3>The Hindu Quiz</h3>
                <p>
                  First edition hosted at NIT Raipur in collaboration with The Hindu Group, Future India Club
                  (FIC), and IPE Hyderabad—spanning pen-and-paper and buzzer rounds.
                </p>
                <button
                  type="button"
                  className="card-action"
                  onClick={() => onOpenEventsCategory('litfest')}
                >
                  <span>Read more</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            </article>

            <article className="highlight-card">
              <div className="highlight-media">
                <img
                  src="/images/rr-cover-2.jpg"
                  alt="Readers Rendezvous monthly book club meeting on campus"
                  loading="lazy"
                />
              </div>
              <div className="highlight-body">
                <span className="badge" style={{ alignSelf: 'flex-start' }}>
                  Monthly Circle · Pi Chai
                </span>
                <h3>Readers’ Rendezvous</h3>
                <p>
                  Open multilingual conversations across novels, poems, short stories, and research papers—
                  culminating in a 25-reader LitFest Special Edition.
                </p>
                <button
                  type="button"
                  className="card-action"
                  onClick={() => onOpenEventsCategory('readers')}
                >
                  <span>Explore sessions</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            </article>

            <article className="highlight-card">
              <div className="highlight-media highlight-media-contain">
                <img
                  src="/images/campus-chronicles-1.jpg"
                  alt="Campus Chronicles monthly digital newspaper"
                  loading="lazy"
                />
              </div>
              <div className="highlight-body">
                <span className="badge" style={{ alignSelf: 'flex-start' }}>
                  Online Presence
                </span>
                <h3>Campus Chronicles</h3>
                <p>
                  NIT Raipur’s first monthly college digital newspaper, accessible via QR code to keep the
                  campus informed and connected.
                </p>
                <button
                  type="button"
                  className="card-action"
                  onClick={() => onOpenEventsCategory('online')}
                >
                  <span>See digital series</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}

