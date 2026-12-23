import { lazy, Suspense, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Calendar,
  Compass,
  FileText,
  Globe,
  MapPin,
  Users,
} from 'lucide-react';
import { LITFEST_ITEMS, type GalleryImage } from '../data/literatiData';

const MunGlobe = lazy(() => import('./MunGlobe'));

interface MunShowcaseProps {
  onPreviewImage: (img: GalleryImage) => void;
}

const FLOATING_FLAGS = [
  { name: 'India', code: 'in', top: '5%', left: '1.2%', delay: '0s' },
  { name: 'USA', code: 'us', top: '9%', right: '1.2%', delay: '0.5s' },
  { name: 'UK', code: 'gb', top: '16%', left: '1.5%', delay: '1.1s' },
  { name: 'France', code: 'fr', top: '21%', right: '1.5%', delay: '1.7s' },
  { name: 'Germany', code: 'de', top: '28%', left: '1.2%', delay: '0.4s' },
  { name: 'Japan', code: 'jp', top: '34%', right: '1.2%', delay: '2.0s' },
  { name: 'Italy', code: 'it', top: '41%', left: '1.5%', delay: '1.4s' },
  { name: 'Canada', code: 'ca', top: '47%', right: '1.5%', delay: '0.8s' },
  { name: 'Australia', code: 'au', top: '54%', left: '1.2%', delay: '2.3s' },
  { name: 'Brazil', code: 'br', top: '60%', right: '1.2%', delay: '1.0s' },
  { name: 'South Korea', code: 'kr', top: '67%', left: '1.5%', delay: '1.8s' },
  { name: 'Singapore', code: 'sg', top: '73%', right: '1.5%', delay: '0.3s' },
  { name: 'Switzerland', code: 'ch', top: '80%', left: '1.2%', delay: '2.5s' },
  { name: 'Spain', code: 'es', top: '86%', right: '1.2%', delay: '1.3s' },
  { name: 'Netherlands', code: 'nl', top: '12%', left: '3.4%', delay: '2.7s' },
  { name: 'Sweden', code: 'se', top: '25%', right: '3.4%', delay: '0.7s' },
  { name: 'UAE', code: 'ae', top: '45%', left: '3.4%', delay: '1.6s' },
  { name: 'South Africa', code: 'za', top: '64%', right: '3.4%', delay: '2.1s' },
  { name: 'Mexico', code: 'mx', top: '77%', left: '3.4%', delay: '0.6s' },
  { name: 'Indonesia', code: 'id', top: '92%', right: '3.4%', delay: '1.5s' },
];

const FLOW_STEPS = [
  {
    step: '01',
    title: 'Secretariat & Agendas',
    detail: 'Constituting UNSC, UNHRC & AIPPM with global and national mandates.',
  },
  {
    step: '02',
    title: 'Delegate Onboarding',
    detail: '110+ students from 3+ schools & multiple colleges assigned portfolios.',
  },
  {
    step: '03',
    title: 'Committee Sessions',
    detail: '9:30 AM – 6:30 PM deliberations in Designated Smart Classrooms.',
  },
  {
    step: '04',
    title: 'Debate & Negotiation',
    detail: 'Structured argumentation, rules of procedure & policy drafting.',
  },
  {
    step: '05',
    title: 'Closing & Legacy',
    detail: 'Chair feedback, diplomacy takeaways & foundation for future editions.',
  },
];

const DELEGATE_LIBRARY = [
  {
    id: 'un-charter',
    title: 'UN Charter',
    spine: '#1E3A5F',
    summary:
      'The foundational treaty of the United Nations establishing international peace, sovereign equality, and collective security.',
    placeholder: 'Full annotated UN Charter reference for NITRRMUN delegates will be linked here.',
  },
  {
    id: 'udhr',
    title: 'Universal Declaration of Human Rights',
    spine: '#4A2545',
    summary:
      'Milestone 1948 document outlining fundamental human rights to be universally protected across all member states.',
    placeholder: 'Committee-specific UDHR articles and UNHRC study notes will appear here.',
  },
  {
    id: 'rop',
    title: 'Rules of Procedure',
    spine: '#1B4332',
    summary:
      'Governs formal debate, moderated and unmoderated caucuses, points, motions, and voting protocols.',
    placeholder: 'Official NITRRMUN Rules of Procedure handbook is hosted on nitrrmun.in.',
  },
  {
    id: 'position-paper',
    title: 'Position Paper',
    spine: '#5C3A21',
    summary:
      'A concise pre-conference brief articulating your assigned nation’s or portfolio’s stance and proposed solutions.',
    placeholder: 'Formatting guidelines and submission deadlines are published on nitrrmun.in.',
  },
  {
    id: 'draft-resolution',
    title: 'Draft Resolution',
    spine: '#2D3142',
    summary:
      'Collaborative policy document with preambulatory and operative clauses drafted during committee sessions.',
    placeholder: 'Sample clauses and resolution templates will be added for delegate preparation.',
  },
];

const MUN_STYLES = `
@keyframes munFloatFlag {
  0%, 100% { transform: translateY(0px) rotate(-2deg); }
  50% { transform: translateY(-16px) rotate(3deg); }
}

.mun-shell {
  position: relative;
  background: #0E1B30;
  color: #F4F6FA;
  padding-block: clamp(3rem, 6vw, 5rem) clamp(4rem, 7vw, 6rem);
  font-family: var(--font-sans, 'DM Sans', system-ui, sans-serif);
  overflow-x: clip;
}

.mun-flags-bg {
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  overflow: hidden;
}

.mun-bg-flag {
  position: absolute;
  display: inline-flex;
  align-items: center;
  padding: 3px;
  background: rgba(14, 27, 48, 0.85);
  border: 1.5px solid rgba(200, 164, 93, 0.7);
  border-radius: 5px;
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.45);
  animation: munFloatFlag 4.2s ease-in-out infinite;
}

@media (max-width: 1100px) {
  .mun-flags-bg {
    display: none;
  }
}

.mun-container {
  position: relative;
  z-index: 1;
  max-inline-size: 1460px;
  margin-inline: auto;
  padding-inline: clamp(1rem, 2.5vw, 2rem);
  display: grid;
  gap: clamp(3.5rem, 6vw, 5.25rem);
}

.mun-kicker {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.18em;
  color: #C8A45D;
  margin-bottom: 0.75rem;
}

.mun-display {
  font-family: var(--font-display, 'Cormorant Garamond', Georgia, serif);
  font-size: clamp(2.35rem, 4.8vw, 4rem);
  font-weight: 600;
  line-height: 1.05;
  color: #F4F6FA;
  margin: 0;
}

.mun-display-brass {
  color: #C8A45D;
}

.mun-lead {
  font-size: 1.08rem;
  line-height: 1.72;
  color: #CBD5E1;
  max-width: 56ch;
  margin: 1rem 0 0;
}

/* 1. Hero */
.mun-hero {
  display: grid;
  gap: 2.5rem;
  align-items: center;
  padding-bottom: 2.75rem;
  border-bottom: 1px solid rgba(200, 164, 93, 0.25);
}

@media (min-width: 900px) {
  .mun-hero {
    grid-template-columns: 1.1fr 0.9fr;
  }
}

.mun-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  margin-top: 1.75rem;
  padding: 0.85rem 1.55rem;
  background: #C8A45D;
  color: #0E1B30;
  font-weight: 700;
  font-size: 0.95rem;
  border-radius: 4px;
  text-decoration: none;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.mun-cta:hover {
  background: #D9B978;
  color: #0E1B30;
  transform: translateY(-2px);
}

.mun-globe-stage {
  position: relative;
  height: 360px;
  display: grid;
  place-items: center;
}

.mun-flag {
  position: absolute;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.28rem 0.6rem;
  background: rgba(14, 27, 48, 0.88);
  border: 1px solid rgba(200, 164, 93, 0.45);
  border-radius: 4px;
  font-size: 0.72rem;
  font-weight: 600;
  color: #F4F6FA;
  animation: munFloatFlag 5.5s ease-in-out infinite;
  pointer-events: none;
}

/* 2 & 3. Wooden Bookshelves */
.mun-shelf-wrap {
  overflow-x: auto;
  padding-top: 1rem;
  padding-bottom: 0.5rem;
}

.mun-shelf {
  display: flex;
  align-items: flex-end;
  gap: 1.15rem;
  min-width: max-content;
  padding: 1.25rem 1.5rem 0;
  border-bottom: 14px solid #5C3A21;
  box-shadow: 0 10px 22px rgba(0, 0, 0, 0.45);
  background: linear-gradient(180deg, transparent 0%, rgba(200, 164, 93, 0.04) 100%);
}

.mun-book {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 156px;
  min-height: 196px;
  padding: 1rem 0.9rem;
  border: 1px solid rgba(200, 164, 93, 0.45);
  border-left: 8px solid #C8A45D;
  border-radius: 3px 6px 6px 3px;
  color: #F4F6FA;
  text-align: left;
  cursor: pointer;
  transition: transform 0.22s ease, box-shadow 0.22s ease;
}

.mun-book:hover,
.mun-book[aria-expanded='true'] {
  transform: translateY(-12px);
  box-shadow: 0 14px 26px rgba(0, 0, 0, 0.5);
}

.mun-book:focus-visible {
  outline: 3px solid #C8A45D;
  outline-offset: 3px;
}

.mun-book-code {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #C8A45D;
}

.mun-book-title {
  font-family: var(--font-display, 'Cormorant Garamond', Georgia, serif);
  font-size: 1.32rem;
  font-weight: 600;
  line-height: 1.15;
  color: #F4F6FA;
}

.mun-book-hint {
  font-size: 0.74rem;
  color: #CBD5E1;
}

.mun-dossier {
  margin-top: 1.35rem;
  padding: 1.5rem 1.75rem;
  background: #132440;
  border: 1px solid rgba(200, 164, 93, 0.4);
  border-left: 4px solid #C8A45D;
  border-radius: 6px;
  display: grid;
  gap: 0.6rem;
}

.mun-dossier h4 {
  font-family: var(--font-display, 'Cormorant Garamond', Georgia, serif);
  font-size: 1.65rem;
  color: #F4F6FA;
  margin: 0;
}

/* 4. Wooden Table (Sequence of Events & Conference Highlights) */
.mun-table {
  position: relative;
  background:
    repeating-linear-gradient(
      90deg,
      rgba(35, 18, 8, 0.12) 0px,
      rgba(35, 18, 8, 0.12) 2px,
      transparent 2px,
      transparent 28px
    ),
    linear-gradient(180deg, #6b4426 0%, #5c3a21 65%, #4a2e1b 100%);
  border: 1px solid rgba(200, 164, 93, 0.35);
  border-bottom: 16px solid #362011;
  border-radius: 8px;
  padding: clamp(1.5rem, 3.5vw, 2.5rem);
  box-shadow: 0 18px 36px rgba(0, 0, 0, 0.5);
  display: grid;
  gap: 2.25rem;
}

.mun-flow-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 1.15rem;
}

.mun-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.4rem;
}

.mun-paper {
  background: #fbf6e8;
  color: #1c2222;
  border: 1px solid #d9ceb4;
  border-top: 3px solid #c8a45d;
  border-radius: 3px;
  padding: 1.35rem 1.25rem;
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.32);
  display: grid;
  gap: 0.55rem;
  align-content: start;
}

.mun-paper:nth-child(odd) {
  transform: rotate(-1deg);
}

.mun-paper:nth-child(even) {
  transform: rotate(1deg);
}

.mun-paper h4 {
  font-family: var(--font-display, 'Cormorant Garamond', Georgia, serif);
  font-size: 1.38rem;
  font-weight: 700;
  color: #0e1b30;
  margin: 0;
}

.mun-paper p {
  margin: 0;
  color: #2b3440;
  font-size: 0.92rem;
  line-height: 1.6;
}

@media (max-width: 1023px) {
  .mun-flow-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 639px) {
  .mun-flow-grid,
  .mun-grid-2 {
    grid-template-columns: 1fr;
  }
  .mun-paper:nth-child(odd),
  .mun-paper:nth-child(even) {
    transform: none;
  }
}

/* 5. Wall Board & Clipboards (Photo Gallery) */
.mun-wallboard {
  background: linear-gradient(180deg, #132440 0%, #0e1b30 100%);
  border: 1px solid rgba(200, 164, 93, 0.3);
  border-radius: 8px;
  padding: clamp(1.5rem, 3.5vw, 2.5rem);
}

.mun-photo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.75rem;
  margin-top: 1.25rem;
}

@media (max-width: 639px) {
  .mun-photo-grid {
    grid-template-columns: 1fr;
  }
}

.mun-clipboard {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 2rem 0.9rem 1.1rem;
  background: linear-gradient(180deg, #6b4426 0%, #5c3a21 100%);
  border: 1px solid #3d2413;
  border-radius: 6px;
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.45);
  color: #f4f6fa;
  text-align: left;
  cursor: pointer;
  transition: transform 0.22s ease, box-shadow 0.22s ease;
}

/* Wall Peg & Metal Clip */
.mun-clipboard::before {
  content: '';
  position: absolute;
  top: -8px;
  left: 50%;
  transform: translateX(-50%);
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #c8a45d;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
}

.mun-clipboard::after {
  content: '';
  position: absolute;
  top: 6px;
  left: 50%;
  transform: translateX(-50%);
  width: 56px;
  height: 16px;
  border-radius: 3px;
  background: linear-gradient(180deg, #d8dee9 0%, #8f9bb3 100%);
  border: 1px solid #4c566a;
}

.mun-clipboard:nth-child(odd) {
  transform: rotate(-1.2deg);
}

.mun-clipboard:nth-child(even) {
  transform: rotate(1.2deg);
}

.mun-clipboard:hover,
.mun-clipboard:focus-visible {
  transform: rotate(0deg) translateY(-6px);
  box-shadow: 0 18px 32px rgba(0, 0, 0, 0.55);
  outline: 2px solid #c8a45d;
  outline-offset: 3px;
}

.mun-clipboard img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  border-radius: 2px;
  border: 3px solid #fbf6e8;
  display: block;
}

.mun-clipboard-label {
  font-family: var(--font-display, 'Cormorant Garamond', Georgia, serif);
  font-size: 1.15rem;
  font-weight: 600;
  color: #fbf6e8;
  line-height: 1.25;
}

@media (prefers-reduced-motion: reduce) {
  .mun-flag,
  .mun-book,
  .mun-cta,
  .mun-clipboard {
    animation: none !important;
    transition: none !important;
  }
}
`;

export function MunShowcase({ onPreviewImage }: MunShowcaseProps) {
  const munItem = LITFEST_ITEMS.find((item) => item.id === 'mun');
  const mun2 = munItem?.editions.find((e) => e.editionKey === 'litfest2');
  const mun1 = munItem?.editions.find((e) => e.editionKey === 'litfest1');
  const committees = mun2?.committees ?? [];
  const allPhotos = munItem?.editions.flatMap((e) => e.images) ?? [];

  const [openCommittee, setOpenCommittee] = useState<string>(committees[0]?.name ?? 'UNSC');
  const [openBook, setOpenBook] = useState<string>(DELEGATE_LIBRARY[0].id);

  const activeCommittee = committees.find((c) => c.name === openCommittee);
  const activeBook = DELEGATE_LIBRARY.find((b) => b.id === openBook);

  if (!munItem) return null;

  return (
    <div className="mun-shell">
      <style>{MUN_STYLES}</style>

      {/* 20 Bright Floating Country Flags in background margins */}
      <div className="mun-flags-bg" aria-hidden="true">
        {FLOATING_FLAGS.map((item) => (
          <span
            key={item.name}
            className="mun-bg-flag"
            title={item.name}
            style={{
              top: item.top,
              left: item.left,
              right: item.right,
              animationDelay: item.delay,
            }}
          >
            <img
              src={`https://flagcdn.com/w80/${item.code}.png`}
              alt={`${item.name} flag`}
              width={56}
              height={36}
              loading="lazy"
              style={{ display: 'block', borderRadius: '3px', objectFit: 'cover' }}
            />
          </span>
        ))}
      </div>

      <div className="mun-container">
        {/* 1. Hero with 3D Globe & Floating Flags */}
        <header className="mun-hero">
          <div>
            <span className="mun-kicker">
              <Globe size={15} aria-hidden="true" />
              <span>World Library · NIT Raipur</span>
            </span>
            <h2 className="mun-display">
              NITRR Model <span className="mun-display-brass">United Nations</span>
            </h2>
            <p className="mun-lead">
              Where NIT Raipur meets the world. Second edition, 1 November 2026 — drawing 110
              delegates across diverse institutes to study global and national issues, negotiate,
              and think critically under pressure.
            </p>
            <a
              href="https://nitrrmun.in"
              target="_blank"
              rel="noopener noreferrer"
              className="mun-cta"
            >
              <span>Visit Official Portal (nitrrmun.in)</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>

          <div className="mun-globe-stage">
            <Suspense
              fallback={
                <div style={{ color: '#C8A45D', fontSize: '0.9rem' }}>Loading 3D Globe…</div>
              }
            >
              <MunGlobe />
            </Suspense>

            {/* Floating Flags: India, Japan, France, Germany, Italy */}
            <span className="mun-flag" style={{ top: '8%', left: '6%' }}>
              🇮🇳 India
            </span>
            <span className="mun-flag" style={{ top: '14%', right: '6%', animationDelay: '1s' }}>
              🇯🇵 Japan
            </span>
            <span className="mun-flag" style={{ top: '50%', left: '2%', animationDelay: '2s' }}>
              🇫🇷 France
            </span>
            <span className="mun-flag" style={{ bottom: '14%', right: '8%', animationDelay: '1.5s' }}>
              🇩🇪 Germany
            </span>
            <span className="mun-flag" style={{ bottom: '8%', left: '14%', animationDelay: '2.5s' }}>
              🇮🇹 Italy
            </span>
          </div>
        </header>

        {/* 2. Committee Shelf */}
        <section aria-label="Committee Shelf">
          <span className="mun-kicker">Committee Shelf</span>
          <h3 className="mun-display" style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.6rem)' }}>
            Councils &amp; <span className="mun-display-brass">Agendas</span>
          </h3>

          <div className="mun-shelf-wrap">
            <div className="mun-shelf">
              {committees.map((c, idx) => {
                const spines = ['#1B365D', '#4A2545', '#1E4631'];
                return (
                  <button
                    key={c.name}
                    type="button"
                    className="mun-book"
                    style={{ background: spines[idx % spines.length] }}
                    aria-expanded={openCommittee === c.name}
                    onClick={() => setOpenCommittee(c.name)}
                  >
                    <span className="mun-book-code">{c.name}</span>
                    <span className="mun-book-title">{c.fullName}</span>
                    <span className="mun-book-hint">Click to open</span>
                  </button>
                );
              })}
            </div>
          </div>

          {activeCommittee && (
            <div className="mun-dossier" role="region" aria-live="polite">
              <span className="mun-kicker" style={{ marginBottom: 0 }}>
                {activeCommittee.name}
              </span>
              <h4>{activeCommittee.fullName}</h4>
              <p style={{ margin: 0, color: '#F4F6FA', lineHeight: 1.65 }}>
                <strong>Agenda:</strong> {activeCommittee.agenda}
              </p>
              {activeCommittee.chairs && (
                <p style={{ margin: 0, color: '#C8A45D', fontWeight: 600 }}>
                  {activeCommittee.chairs}
                </p>
              )}
            </div>
          )}
        </section>

        {/* 3. Delegate's Library */}
        <section aria-label="Delegate's Library">
          <span className="mun-kicker">Delegate&apos;s Library</span>
          <h3 className="mun-display" style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.6rem)' }}>
            Reference <span className="mun-display-brass">Volumes</span>
          </h3>

          <div className="mun-shelf-wrap">
            <div className="mun-shelf">
              {DELEGATE_LIBRARY.map((book) => (
                <button
                  key={book.id}
                  type="button"
                  className="mun-book"
                  style={{ background: book.spine }}
                  aria-expanded={openBook === book.id}
                  onClick={() => setOpenBook(book.id)}
                >
                  <span className="mun-book-code">Reference</span>
                  <span className="mun-book-title">{book.title}</span>
                  <span className="mun-book-hint">Read brief</span>
                </button>
              ))}
            </div>
          </div>

          {activeBook && (
            <div className="mun-dossier" role="region" aria-live="polite">
              <h4>{activeBook.title}</h4>
              <p style={{ margin: 0, color: '#F4F6FA', lineHeight: 1.65 }}>{activeBook.summary}</p>
              <p style={{ margin: 0, color: '#CBD5E1', fontSize: '0.9rem', fontStyle: 'italic' }}>
                {activeBook.placeholder}
              </p>
            </div>
          )}
        </section>

        {/* 4. Wooden Table: Event Sequence & Conference Highlights */}
        <section className="mun-table" aria-label="Wooden Table: Sequence and Highlights">
          <div>
            <span className="mun-kicker" style={{ color: '#FBF6E8' }}>
              Conference Flowchart
            </span>
            <h3
              className="mun-display"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.6rem)', marginBottom: '1.25rem' }}
            >
              Sequence of <span className="mun-display-brass">Events</span>
            </h3>

            <div className="mun-flow-grid">
              {FLOW_STEPS.map((item, idx) => (
                <div key={item.step} className="mun-paper">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      color: '#8C6239',
                      fontWeight: 700,
                      fontSize: '0.78rem',
                    }}
                  >
                    <span>STEP {item.step}</span>
                    {idx < FLOW_STEPS.length - 1 && <ArrowRight size={15} aria-hidden="true" />}
                  </div>
                  <h4>{item.title}</h4>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <span className="mun-kicker" style={{ color: '#FBF6E8' }}>
              Conference Highlights
            </span>
            <div className="mun-grid-2">
              <article className="mun-paper">
                <BookOpen size={18} color="#8C6239" aria-hidden="true" />
                <h4>Student Growth Impact</h4>
                <p>{mun2?.studentImpact}</p>
              </article>

              <article className="mun-paper">
                <Users size={18} color="#8C6239" aria-hidden="true" />
                <h4>Outreach &amp; Engagement</h4>
                <p>{mun2?.societalImpact}</p>
              </article>

              {mun2 && (
                <article className="mun-paper">
                  <Compass size={18} color="#8C6239" aria-hidden="true" />
                  <h4>{mun2.label}</h4>
                  <p>
                    <Calendar size={14} style={{ display: 'inline', marginRight: '0.35rem' }} />
                    {mun2.date} · {mun2.time}
                    <br />
                    <MapPin size={14} style={{ display: 'inline', marginRight: '0.35rem' }} />
                    {mun2.venue}
                  </p>
                  <p style={{ color: '#8C6239', fontWeight: 700 }}>{mun2.participation}</p>
                </article>
              )}

              {mun1 && (
                <article className="mun-paper">
                  <Award size={18} color="#8C6239" aria-hidden="true" />
                  <h4>{mun1.label}</h4>
                  <p>{mun1.summary}</p>
                  <p style={{ color: '#8C6239', fontWeight: 700 }}>
                    <FileText size={14} style={{ display: 'inline', marginRight: '0.35rem' }} />
                    {mun1.date}
                  </p>
                </article>
              )}
            </div>
          </div>
        </section>

        {/* 5. Wall Board & Clipboards (Photo Gallery) */}
        {allPhotos.length > 0 && (
          <section className="mun-wallboard" aria-label="MUN Gallery">
            <span className="mun-kicker">Conference Moments</span>
            <h3 className="mun-display" style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.6rem)' }}>
              Gallery <span className="mun-display-brass">Clipboards</span>
            </h3>
            <div className="mun-photo-grid">
              {allPhotos.map((img) => (
                <button
                  key={img.src}
                  type="button"
                  className="mun-clipboard"
                  onClick={() => onPreviewImage(img)}
                  aria-label={`Open photo: ${img.caption || img.alt}`}
                >
                  <img src={img.src} alt={img.alt} loading="lazy" />
                  <span className="mun-clipboard-label">{img.caption || img.alt}</span>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
