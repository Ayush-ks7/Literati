import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  Clock,
  Compass,
  Feather,
  Globe,
  MapPin,
  Mic,
  Quote,
  Scale,
  Trophy,
  Users,
} from 'lucide-react';
import type { GalleryImage, LitfestItem } from '../data/literatiData';

interface LitfestSectionCardProps {
  item: LitfestItem;
  index: number;
  litfestFilter: 'all' | 'litfest2' | 'litfest1';
  onPreviewImage: (img: GalleryImage) => void;
}

const SECTION_META: Record<
  string,
  { tag: string; Icon: typeof BookOpen }
> = {
  'literary-quiz': { tag: 'Quiz & Analytical Thinking', Icon: BookOpen },
  'story-forge': { tag: 'Timed Storytelling', Icon: Feather },
  'tube-trolls': { tag: 'Parliamentary Debate', Icon: Mic },
  'poetry-slam': { tag: 'Spoken Word & Verse', Icon: Quote },
  'literary-marathon': { tag: 'Multi-Station Trail', Icon: Compass },
  'abyssal-tribunal': { tag: 'Courtroom Debate', Icon: Scale },
  mun: { tag: 'Model United Nations', Icon: Globe },
};

export function LitfestSectionCard({
  item,
  index,
  litfestFilter,
  onPreviewImage,
}: LitfestSectionCardProps) {
  const visibleEditions =
    litfestFilter === 'all'
      ? item.editions
      : item.editions.filter((e) => e.editionKey === litfestFilter);

  if (visibleEditions.length === 0) {
    return null;
  }

  const meta = SECTION_META[item.id] ?? {
    tag: 'LITFEST Segment',
    Icon: BookOpen,
  };
  const Icon = meta.Icon;
  const pageNum = String(index + 1).padStart(2, '0');

  return (
    <article className="sb-page">
      <header className="sb-taped-header">
        <div className="sb-title-wrap">
          <h3 className="sb-heading">{item.title}</h3>
        </div>

        <span className="sb-chapter-pin">
          <Icon size={16} aria-hidden="true" />
          <span>
            Page {pageNum} · {meta.tag}
          </span>
        </span>
      </header>

      {item.subtitle && (
        <p className="sb-body-text" style={{ fontWeight: 700, marginBottom: '1rem' }}>
          {item.subtitle}
        </p>
      )}

      {item.id === 'mun' && (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            padding: '1rem 1.25rem',
            marginBottom: '1.35rem',
            borderRadius: '8px',
            background: 'linear-gradient(135deg, #0b1d3a 0%, #143663 100%)',
            color: '#f8fbff',
            borderLeft: '5px solid #d4af37',
            boxShadow: '0 6px 16px rgb(11 29 58 / 0.2)',
          }}
        >
          <div style={{ display: 'grid', gap: '0.2rem' }}>
            <span
              style={{
                fontSize: '0.72rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.16em',
                color: '#f6e3a4',
              }}
            >
              Diplomatic Conference · Official Portal
            </span>
            <strong style={{ fontFamily: 'var(--sb-font-display)', fontSize: '1.45rem' }}>
              NITRR Model United Nations — Secretariat &amp; Archives
            </strong>
          </div>

          <a
            href="https://nitrrmun.in/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.55rem 1.1rem',
              borderRadius: '6px',
              background: '#f6e3a4',
              color: '#0b1d3a',
              fontWeight: 700,
              fontSize: '0.92rem',
              textDecoration: 'none',
              boxShadow: '0 3px 8px rgb(0 0 0 / 0.2)',
            }}
          >
            <Globe size={16} aria-hidden="true" />
            <span>Visit nitrrmun.in</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      )}

      {visibleEditions.map((ed) => (
        <div
          key={`${item.id}-${ed.editionKey}-${ed.label}`}
          className="sb-edition-block"
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
            <span
              className={`sb-edition-tag ${
                ed.editionKey === 'litfest2' ? 'is-blue' : 'is-jungle'
              }`}
            >
              {ed.editionBadge} · {ed.label}
            </span>
            {ed.collaboration && (
              <span className="sb-stamp">Collab: {ed.collaboration}</span>
            )}
          </div>

          <div className="sb-stamps">
            <span className="sb-stamp">
              <Calendar size={14} aria-hidden="true" /> {ed.date}
            </span>
            {ed.time && (
              <span className="sb-stamp">
                <Clock size={14} aria-hidden="true" /> {ed.time}
              </span>
            )}
            {ed.venue && (
              <span className="sb-stamp">
                <MapPin size={14} aria-hidden="true" /> {ed.venue}
              </span>
            )}
            {ed.participation && (
              <span className="sb-stamp">
                <Users size={14} aria-hidden="true" /> {ed.participation}
              </span>
            )}
          </div>

          {ed.theme && (
            <div className="sb-theme-note">Theme / Agenda: {ed.theme}</div>
          )}

          <p className="sb-body-text">{ed.summary}</p>

          {ed.bullets && (
            <ul className="detail-list" style={{ fontSize: '1rem' }}>
              {ed.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}

          {ed.attendees && (
            <p className="sb-body-text" style={{ fontSize: '0.95rem' }}>
              <strong>Judges / Dignitaries:</strong> {ed.attendees}
            </p>
          )}

          {ed.sections && (
            <div className="sb-subgrid">
              {ed.sections.map((sec) => (
                <div key={sec.title} className="sb-subcard">
                  <h4>{sec.title}</h4>
                  <p className="sb-body-text" style={{ fontSize: '0.95rem' }}>
                    {sec.content}
                  </p>
                </div>
              ))}
            </div>
          )}

          {ed.committees && (
            <div className="sb-subgrid">
              {ed.committees.map((c) => (
                <div key={c.name} className="sb-subcard">
                  <span className="sb-stamp" style={{ marginBottom: '0.35rem' }}>
                    {c.name}
                  </span>
                  <h4>{c.fullName}</h4>
                  <p className="sb-body-text" style={{ fontSize: '0.95rem' }}>
                    <strong>Agenda:</strong> {c.agenda}
                  </p>
                  {c.chairs && (
                    <p
                      className="sb-body-text"
                      style={{ fontSize: '0.92rem', fontWeight: 700, marginTop: '0.35rem' }}
                    >
                      {c.chairs}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {ed.stations && (
            <div className="sb-subgrid">
              {ed.stations.map((st) => (
                <div key={st.title} className="sb-subcard">
                  <span className="sb-stamp" style={{ marginBottom: '0.35rem' }}>
                    {st.number}
                    {st.maxPoints ? ` · ${st.maxPoints}` : ''}
                  </span>
                  <h4>{st.title}</h4>
                  <p className="sb-body-text" style={{ fontSize: '0.95rem' }}>
                    {st.description}
                  </p>
                </div>
              ))}
            </div>
          )}

          {ed.winners && (
            <div className="sb-sticky">
              <strong>
                <Trophy size={15} aria-hidden="true" style={{ display: 'inline', marginRight: '0.3rem' }} />
                Results &amp; Winners
              </strong>
              <ul className="detail-list" style={{ marginTop: '0.35rem' }}>
                {ed.winners.map((w) => (
                  <li key={`${w.position}-${w.name}`}>
                    <strong>{w.position}:</strong> {w.name}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {(ed.studentImpact || ed.societalImpact) && (
            <div className="sb-sticky-grid">
              {ed.studentImpact && (
                <div className="sb-sticky">
                  <strong>Student Growth Impact</strong>
                  {ed.studentImpact}
                </div>
              )}
              {ed.societalImpact && (
                <div className="sb-sticky">
                  <strong>Societal Impact</strong>
                  {ed.societalImpact}
                </div>
              )}
            </div>
          )}

          {ed.images.length > 0 && (
            <div className="sb-polaroid-grid">
              {ed.images.map((img) => (
                <button
                  key={img.src}
                  type="button"
                  className="sb-polaroid"
                  onClick={() => onPreviewImage(img)}
                  aria-label={`Open photo: ${img.alt}`}
                >
                  <img src={img.src} alt={img.alt} loading="lazy" />
                  <span className="sb-polaroid-caption">
                    {img.caption || img.alt}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </article>
  );
}
