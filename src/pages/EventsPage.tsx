import { useRef, useState } from 'react';
import { Calendar, Clock, Info, MapPin, Users } from 'lucide-react';
import {
  EXTRA_MINI_EVENT, 
  EXTRA_ONLINE_INITIATIVE,
  LITFEST_ARCHIVE_EXTRAS,
  LITFEST_ITEMS,
  LITFEST_META,
  MINI_EVENTS,
  ONLINE_PRESENCE,
  READERS_RENDEZVOUS_OVERVIEW,
  READERS_SESSIONS,
  type GalleryImage,
} from '../data/literatiData';
import { DataUnavailable } from '../components/DataUnavailable';
import { GalleryStrip } from '../components/GalleryStrip';
import { LitfestSectionCard } from '../components/LitfestSectionCard';
import { MunShowcase } from '../components/MunShowcase';
import '../components/LitfestScrapbook.css';

export type EventCategory = 'online' | 'readers' | 'mini' | 'litfest' | 'mun';

interface EventsPageProps {
  activeCategory: EventCategory;
  onCategoryChange: (cat: EventCategory) => void;
  onPreviewImage: (img: GalleryImage) => void;
}

const CATEGORIES: { id: EventCategory; label: string; count: number }[] = [
  { id: 'online', label: 'Online Presence', count: 6 },
  { id: 'readers', label: "Readers' Rendezvous", count: READERS_SESSIONS.length },
  { id: 'mini', label: 'Mini Events', count: 7 },
  { id: 'litfest', label: 'LITFEST', count: 8 },
  { id: 'mun', label: 'MUN', count: 2 },
];

export function EventsPage({ activeCategory, onCategoryChange, onPreviewImage }: EventsPageProps) {
  const [selectedSessionId, setSelectedSessionId] = useState(READERS_SESSIONS[0].id);
  const [litfestFilter, setLitfestFilter] = useState<'all' | 'litfest2' | 'litfest1'>('all');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let nextIdx = idx;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % CATEGORIES.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + CATEGORIES.length) % CATEGORIES.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = CATEGORIES.length - 1;
    else return;

    e.preventDefault();
    const target = CATEGORIES[nextIdx];
    onCategoryChange(target.id);
    tabRefs.current[nextIdx]?.focus();
    tabRefs.current[nextIdx]?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  };

  const selectedSession =
    READERS_SESSIONS.find((s) => s.id === selectedSessionId) || READERS_SESSIONS[0];

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">Club Calendar &amp; Archive</span>
          <h1>Events &amp; Initiatives</h1>
          <p>
            Compiled directly from <strong>Literati Report 2025-26.docx</strong> and{' '}
            <strong>LITFEST 2.0 REPORT.docx</strong>. Any component or winner list not recorded in those
            documents is explicitly marked <strong>Data unavailable</strong>.
          </p>
        </div>
      </section>

      <div className="events-tabs-shell">
        <div className="container">
          <div className="events-tablist" role="tablist" aria-label="Event categories">
            {CATEGORIES.map((cat, idx) => (
              <button
                key={cat.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`tab-${cat.id}`}
                type="button"
                role="tab"
                className="event-tab"
                aria-selected={activeCategory === cat.id}
                aria-controls={`panel-${cat.id}`}
                tabIndex={activeCategory === cat.id ? 0 : -1}
                onClick={() => onCategoryChange(cat.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
              >
                <span>{cat.label}</span>
                <span className="tab-count">{cat.count}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ===========================
          ONLINE PRESENCE
          =========================== */}
      <section
        id="panel-online"
        role="tabpanel"
        aria-labelledby="tab-online"
        hidden={activeCategory !== 'online'}
      >
        <div className="page-section">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">Digital Initiatives</span>
              <h2 className="section-title">Online Presence</h2>
              <p className="section-desc">
                Literati extends its voice beyond campus through regional literature features, Sunday book
                reviews, a QR-accessible monthly digital newspaper, vocabulary posts, cultural research, and
                short-form video storytelling.
              </p>
            </div>

            <div className="event-grid">
              {ONLINE_PRESENCE.map((item) => (
                <article key={item.id} className="event-card">
                  {item.images.length > 0 && (
                    <div className="poster-strip">
                      {item.images.slice(0, 2).map((img, i) => (
                        <button
                          key={`${item.id}-img-${i}`}
                          type="button"
                          className="poster-btn"
                          onClick={() => onPreviewImage(img)}
                          aria-label={`Preview image for ${item.title}: ${img.caption || img.alt}`}
                        >
                          <img src={img.src} alt={img.alt} loading="lazy" />
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="event-card-head">
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                      <span className="badge">{item.source}</span>
                      {item.cadence && <span className="badge badge-muted">{item.cadence}</span>}
                    </div>
                    <h3 className="event-card-title">{item.title}</h3>
                    {item.subtitle && (
                      <p style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--teal)' }}>
                        {item.subtitle}
                      </p>
                    )}
                  </div>

                  <div className="event-card-body">
                    <p>{item.description}</p>
                    {item.highlights && (
                      <ul className="detail-list">
                        {item.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    )}
                    {item.images.length > 2 && (
                      <button
                        type="button"
                        className="card-action"
                        onClick={() => onPreviewImage(item.images[2])}
                      >
                        View additional image ({item.images.length} total)
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <div style={{ marginTop: '2.25rem' }}>
              <div className="showcase-card">
                <div className="showcase-card-top">
                  <div>
                    <span className="badge badge-muted" style={{ marginBottom: '0.45rem' }}>
                      Also Documented in {EXTRA_ONLINE_INITIATIVE.source}
                    </span>
                    <h3>{EXTRA_ONLINE_INITIATIVE.title}</h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--teal-dark)', fontWeight: 600 }}>
                      {EXTRA_ONLINE_INITIATIVE.subtitle} · {EXTRA_ONLINE_INITIATIVE.cadence}
                    </p>
                  </div>
                </div>
                <div className="showcase-card-body">
                  <p style={{ color: 'var(--charcoal-muted)', fontSize: '0.94rem' }}>
                    {EXTRA_ONLINE_INITIATIVE.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===========================
          READERS' RENDEZVOUS
          =========================== */}
      <section
        id="panel-readers"
        role="tabpanel"
        aria-labelledby="tab-readers"
        hidden={activeCategory !== 'readers'}
      >
        <div className="page-section">
          <div className="container">
            <div className="showcase-two-col" style={{ marginBottom: '2.25rem' }}>
              <div className="section-header" style={{ marginBottom: 0 }}>
                <span className="eyebrow">Monthly Reading Circle</span>
                <h2 className="section-title">{READERS_RENDEZVOUS_OVERVIEW.title}</h2>
                <p className="section-desc">{READERS_RENDEZVOUS_OVERVIEW.description}</p>
                <div className="event-meta" style={{ marginTop: '0.5rem' }}>
                  <span>
                    <Calendar size={15} aria-hidden="true" /> Usually 2nd Saturday, Monthly
                  </span>
                  <span>
                    <MapPin size={15} aria-hidden="true" /> Pi Chai, NIT Raipur
                  </span>
                </div>
              </div>
              <GalleryStrip
                images={READERS_RENDEZVOUS_OVERVIEW.coverImages}
                onSelect={onPreviewImage}
                ariaLabel="Readers' Rendezvous highlight photos"
              />
            </div>

            <div className="subtab-bar" role="group" aria-label="Select a Readers' Rendezvous session">
              {READERS_SESSIONS.map((session) => (
                <button
                  key={session.id}
                  type="button"
                  className="subtab-btn"
                  aria-pressed={selectedSession.id === session.id}
                  onClick={() => setSelectedSessionId(session.id)}
                >
                  {session.title}
                </button>
              ))}
            </div>

            <article className="showcase-card">
              <div className="showcase-card-top">
                <div>
                  <span className="badge" style={{ marginBottom: '0.45rem' }}>
                    {selectedSession.source}
                  </span>
                  <h3>{selectedSession.title}</h3>
                  <div className="event-meta" style={{ marginTop: '0.5rem' }}>
                    <span>
                      <Calendar size={14} aria-hidden="true" /> {selectedSession.date}
                    </span>
                    {selectedSession.time && (
                      <span>
                        <Clock size={14} aria-hidden="true" /> {selectedSession.time}
                      </span>
                    )}
                    {selectedSession.venue && (
                      <span>
                        <MapPin size={14} aria-hidden="true" /> {selectedSession.venue}
                      </span>
                    )}
                    {selectedSession.attendanceNote && (
                      <span>
                        <Users size={14} aria-hidden="true" /> {selectedSession.attendanceNote}
                      </span>
                    )}
                  </div>
                </div>
                <div style={{ display: 'grid', gap: '0.25rem', fontSize: '0.84rem', color: 'var(--charcoal-muted)' }}>
                  {selectedSession.convenor && (
                    <div>
                      <strong style={{ color: 'var(--charcoal)' }}>Convenor:</strong> {selectedSession.convenor}
                    </div>
                  )}
                  {selectedSession.coConvenor && (
                    <div>
                      <strong style={{ color: 'var(--charcoal)' }}>Co-Convenor:</strong>{' '}
                      {selectedSession.coConvenor}
                    </div>
                  )}
                  {selectedSession.chronicler && (
                    <div>
                      <strong style={{ color: 'var(--charcoal)' }}>Chronicler:</strong>{' '}
                      {selectedSession.chronicler}
                    </div>
                  )}
                  {selectedSession.photographer && (
                    <div>
                      <strong style={{ color: 'var(--charcoal)' }}>Photographer:</strong>{' '}
                      {selectedSession.photographer}
                    </div>
                  )}
                </div>
              </div>

              <div className="showcase-card-body">
                <p style={{ fontSize: '0.96rem', color: 'var(--charcoal-muted)' }}>
                  {selectedSession.summary}
                </p>

                {selectedSession.booksTable && (
                  <div className="table-wrap">
                    <table className="data-table">
                      <caption>Books &amp; Pieces Discussed — {selectedSession.title}</caption>
                      <thead>
                        <tr>
                          <th scope="col">#</th>
                          <th scope="col">Title</th>
                          <th scope="col">Author</th>
                          <th scope="col">Presented By</th>
                          <th scope="col">Remarks</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedSession.booksTable.map((book) => (
                          <tr key={book.sno}>
                            <td>{book.sno}</td>
                            <td>
                              <strong>{book.title}</strong>
                            </td>
                            <td>{book.author}</td>
                            <td>{book.presentedBy}</td>
                            <td>{book.remarks}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {selectedSession.itemsList && (
                  <div className="committee-grid">
                    {selectedSession.itemsList.map((group) => (
                      <div key={group.category} className="committee-card">
                        <h4>{group.category}</h4>
                        <ul className="detail-list">
                          {group.items.map((entry) => (
                            <li key={entry}>{entry}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                {selectedSession.recommendations && (
                  <div>
                    <h4 style={{ fontSize: '1.25rem', marginBottom: '0.65rem' }}>
                      Recommendations Shared ({selectedSession.recommendations.length})
                    </h4>
                    <ul className="chips-list">
                      {selectedSession.recommendations.map((rec) => (
                        <li key={rec} className="chip">
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedSession.notes && (
                  <div className="impact-box">
                    <strong>Notes &amp; Additions Planned</strong>
                    <ul className="detail-list" style={{ marginTop: '0.35rem' }}>
                      {selectedSession.notes.map((n) => (
                        <li key={n}>{n}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedSession.images.length > 0 && (
                  <GalleryStrip
                    images={selectedSession.images}
                    onSelect={onPreviewImage}
                    ariaLabel={`${selectedSession.title} photos`}
                  />
                )}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ===========================
          MINI EVENTS
          =========================== */}
      <section
        id="panel-mini"
        role="tabpanel"
        aria-labelledby="tab-mini"
        hidden={activeCategory !== 'mini'}
      >
        <div className="page-section">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">Campus &amp; Community Events</span>
              <h2 className="section-title">Mini Events</h2>
              <p className="section-desc">
                Year-round competitions, community drives, author interactions, and creative challenges
                organized across both annual report cycles.
              </p>
            </div>

            <div className="showcase-stack">
              {MINI_EVENTS.map((item) => (
                <article key={item.id} className="showcase-card">
                  <div className="showcase-card-top">
                    <div>
                      <h3>{item.title}</h3>
                      {item.editions.length > 1 && (
                        <span className="badge" style={{ marginTop: '0.45rem' }}>
                          {item.editions.length} documented editions
                        </span>
                      )}
                    </div>
                    {item.dataUnavailable && <DataUnavailable compact />}
                  </div>

                  <div className="showcase-card-body">
                    {item.dataUnavailable ? (
                      <DataUnavailable note={item.dataUnavailableNote} />
                    ) : (
                      item.editions.map((ed) => (
                        <div
                          key={`${item.id}-${ed.label}`}
                          style={{
                            display: 'grid',
                            gap: '1rem',
                            paddingBottom: item.editions.length > 1 ? '1.25rem' : 0,
                            borderBottom:
                              item.editions.length > 1 && ed !== item.editions[item.editions.length - 1]
                                ? '1px dashed var(--rule-strong)'
                                : 'none',
                          }}
                        >
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
                            <span className="badge badge-dark">{ed.label}</span>
                            <span className="badge">{ed.source}</span>
                            {ed.collaboration && (
                              <span className="badge badge-muted">In collab with {ed.collaboration}</span>
                            )}
                          </div>

                          <div className="event-meta">
                            <span>
                              <Calendar size={14} aria-hidden="true" /> {ed.date}
                            </span>
                            {ed.time && (
                              <span>
                                <Clock size={14} aria-hidden="true" /> {ed.time}
                              </span>
                            )}
                            {ed.venue && (
                              <span>
                                <MapPin size={14} aria-hidden="true" /> {ed.venue}
                              </span>
                            )}
                            {ed.participation && (
                              <span>
                                <Users size={14} aria-hidden="true" /> {ed.participation}
                              </span>
                            )}
                          </div>

                          {ed.theme && (
                            <p style={{ fontSize: '0.9rem', color: 'var(--teal-dark)' }}>
                              <strong>Theme:</strong> {ed.theme}
                            </p>
                          )}

                          <p style={{ fontSize: '0.94rem', color: 'var(--charcoal-muted)' }}>
                            {ed.summary}
                          </p>

                          {ed.attendees && (
                            <p style={{ fontSize: '0.84rem', color: 'var(--charcoal-muted)' }}>
                              <strong style={{ color: 'var(--charcoal)' }}>Attendees:</strong> {ed.attendees}
                            </p>
                          )}

                          {ed.sections && (
                            <div className="committee-grid">
                              {ed.sections.map((sec) => (
                                <div key={sec.title} className="committee-card">
                                  <h4>{sec.title}</h4>
                                  <p>{sec.content}</p>
                                </div>
                              ))}
                            </div>
                          )}

                          {ed.winners && (
                            <div className="impact-box">
                              <strong>Results &amp; Winners</strong>
                              <ul className="detail-list" style={{ marginTop: '0.35rem' }}>
                                {ed.winners.map((w) => (
                                  <li key={`${w.position}-${w.name}`}>
                                    <strong>{w.position}:</strong> {w.name}
                                    {w.detail ? ` — ${w.detail}` : ''}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {ed.winnersNote && !ed.winners && (
                            <div className="note-banner">
                              <Info size={16} aria-hidden="true" style={{ flexShrink: 0, marginTop: '0.15rem' }} />
                              <span>{ed.winnersNote}</span>
                            </div>
                          )}

                          {(ed.studentImpact || ed.societalImpact) && (
                            <div className="impact-grid">
                              {ed.studentImpact && (
                                <div className="impact-box">
                                  <strong>Student Growth Impact</strong>
                                  {ed.studentImpact}
                                </div>
                              )}
                              {ed.societalImpact && (
                                <div className="impact-box">
                                  <strong>Societal Impact</strong>
                                  {ed.societalImpact}
                                </div>
                              )}
                            </div>
                          )}

                          {ed.images.length > 0 && (
                            <GalleryStrip
                              images={ed.images}
                              onSelect={onPreviewImage}
                              ariaLabel={`${item.title} ${ed.label} photos`}
                            />
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </article>
              ))}

              {/* Additional documented Swell Community collaboration */}
              <article className="showcase-card">
                <div className="showcase-card-top">
                  <div>
                    <span className="badge badge-muted" style={{ marginBottom: '0.45rem' }}>
                      Additional Collaboration in Literati Report 2025-26
                    </span>
                    <h3>{EXTRA_MINI_EVENT.title}</h3>
                  </div>
                </div>
                <div className="showcase-card-body">
                  {EXTRA_MINI_EVENT.editions.map((ed) => (
                    <div key={ed.label} className="showcase-two-col">
                      <div style={{ display: 'grid', gap: '0.85rem' }}>
                        <div className="event-meta">
                          <span>
                            <Calendar size={14} aria-hidden="true" /> {ed.date}
                          </span>
                          <span>
                            <Users size={14} aria-hidden="true" /> Collab: {ed.collaboration}
                          </span>
                        </div>
                        <p style={{ fontSize: '0.94rem', color: 'var(--charcoal-muted)' }}>
                          {ed.summary}
                        </p>
                        <div className="impact-grid">
                          {ed.studentImpact && (
                            <div className="impact-box">
                              <strong>Student Growth Impact</strong>
                              {ed.studentImpact}
                            </div>
                          )}
                          {ed.societalImpact && (
                            <div className="impact-box">
                              <strong>Societal Impact</strong>
                              {ed.societalImpact}
                            </div>
                          )}
                        </div>
                      </div>
                      <GalleryStrip
                        images={ed.images}
                        onSelect={onPreviewImage}
                        ariaLabel="Izmirli Pre-Launch Review graphic"
                      />
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* ===========================
          LITFEST
          =========================== */}
      <section
        id="panel-litfest"
        role="tabpanel"
        aria-labelledby="tab-litfest"
        hidden={activeCategory !== 'litfest'}
        className="sb-shell"
        data-theme={litfestFilter}
      >
            {/* Literary & Event-Related Small Bright Motifs distributed uniformly */}
            <div className="sb-decor-layer" aria-hidden="true">
              {/* 1. Open Book (Left, 5%) */}
              <svg
                className="sb-motif-float"
                width="68"
                height="68"
                viewBox="0 0 140 110"
                fill="none"
                stroke="#FFD54F"
                strokeWidth="4.5"
                style={{ position: 'absolute', top: '5%', left: '18px', opacity: 0.78 }}
              >
                <path d="M10,20 Q45,5 70,20 L70,90 Q45,75 10,90 Z" />
                <path d="M130,20 Q95,5 70,20 L70,90 Q95,75 130,90 Z" />
                <line x1="25" y1="38" x2="55" y2="38" />
                <line x1="85" y1="38" x2="115" y2="38" />
              </svg>

              {/* 2. Stage Microphone (Right, 18%) */}
              <svg
                className="sb-motif-float-slow"
                width="68"
                height="68"
                viewBox="0 0 105 115"
                fill="none"
                stroke="#FF80AB"
                strokeWidth="4.5"
                style={{ position: 'absolute', top: '18%', right: '18px', opacity: 0.78 }}
              >
                <rect x="35" y="10" width="32" height="52" rx="16" />
                <path d="M23,46 A28,28 0 0,0 79,46" />
                <line x1="51" y1="74" x2="51" y2="105" />
                <line x1="31" y1="105" x2="71" y2="105" />
              </svg>

              {/* 3. Quill Feather (Left, 32%) */}
              <svg
                className="sb-motif-float-slow"
                width="68"
                height="68"
                viewBox="0 0 120 125"
                fill="none"
                stroke="#64FFDA"
                strokeWidth="4.5"
                style={{ position: 'absolute', top: '32%', left: '20px', opacity: 0.78 }}
              >
                <path d="M20,110 C25,55 60,15 105,5 C95,45 70,85 20,110 Z" />
                <line x1="15" y1="118" x2="88" y2="25" />
              </svg>

              {/* 4. Compass Rose (Right, 46%) */}
              <svg
                className="sb-motif-float"
                width="72"
                height="72"
                viewBox="0 0 110 110"
                fill="none"
                stroke="#FFB74D"
                strokeWidth="4.5"
                style={{ position: 'absolute', top: '46%', right: '20px', opacity: 0.78 }}
              >
                <circle cx="55" cy="55" r="46" />
                <polygon points="55,14 64,46 96,55 64,64 55,96 46,64 14,55 46,46" />
              </svg>

              {/* 5. Scales of Justice (Left, 60%) */}
              <svg
                className="sb-motif-float"
                width="72"
                height="72"
                viewBox="0 0 120 120"
                fill="none"
                stroke="#FF8A65"
                strokeWidth="4.5"
                style={{ position: 'absolute', top: '60%', left: '18px', opacity: 0.78 }}
              >
                <line x1="60" y1="10" x2="60" y2="105" />
                <line x1="20" y1="30" x2="100" y2="30" />
                <path d="M20,30 L8,65 L32,65 Z" />
                <path d="M100,30 L88,65 L112,65 Z" />
                <line x1="35" y1="105" x2="85" y2="105" />
              </svg>

              {/* 6. Globe (Right, 74%) */}
              <svg
                className="sb-motif-float-slow"
                width="68"
                height="68"
                viewBox="0 0 110 110"
                fill="none"
                stroke="#4FC3F7"
                strokeWidth="4.5"
                style={{ position: 'absolute', top: '74%', right: '18px', opacity: 0.78 }}
              >
                <circle cx="55" cy="55" r="45" />
                <ellipse cx="55" cy="55" rx="22" ry="45" />
                <line x1="10" y1="55" x2="100" y2="55" />
                <line x1="20" y1="32" x2="90" y2="32" />
                <line x1="20" y1="78" x2="90" y2="78" />
              </svg>

              {/* 7. Open Book (Left, 88%) */}
              <svg
                className="sb-motif-float"
                width="68"
                height="68"
                viewBox="0 0 140 110"
                fill="none"
                stroke="#CE93D8"
                strokeWidth="4.5"
                style={{ position: 'absolute', top: '88%', left: '20px', opacity: 0.78 }}
              >
                <path d="M10,20 Q45,5 70,20 L70,90 Q45,75 10,90 Z" />
                <path d="M130,20 Q95,5 70,20 L70,90 Q95,75 130,90 Z" />
                <line x1="25" y1="38" x2="55" y2="38" />
                <line x1="85" y1="38" x2="115" y2="38" />
              </svg>

              {/* Blue Pulse: Roaming Fishes, Sea Turtles, Octopuses & Jellyfish from top to bottom */}
              {litfestFilter === 'litfest2' && (
                <>
                  {/* Fish 1 (Top, 8%) */}
                  <svg
                    className="sb-swim-right"
                    width="64"
                    height="40"
                    viewBox="0 0 64 40"
                    fill="#7FE3E0"
                    style={{ position: 'absolute', top: '8%', left: 0, opacity: 0.52, animationDuration: '24s' }}
                  >
                    <path d="M48,20 C38,8 20,8 10,20 C20,32 38,32 48,20 Z" />
                    <polygon points="10,20 0,10 0,30" />
                    <circle cx="40" cy="17" r="2.2" fill="#061329" />
                  </svg>

                  {/* Sea Turtle 1 (20%) */}
                  <svg
                    className="sb-swim-left"
                    width="74"
                    height="50"
                    viewBox="0 0 80 54"
                    fill="#80CBC4"
                    style={{ position: 'absolute', top: '20%', left: 0, opacity: 0.55, animationDuration: '34s' }}
                  >
                    <ellipse cx="40" cy="27" rx="22" ry="15" fill="#4DB6AC" />
                    <circle cx="66" cy="27" r="8" />
                    <ellipse cx="48" cy="10" rx="8" ry="5" transform="rotate(-25 48 10)" />
                    <ellipse cx="48" cy="44" rx="8" ry="5" transform="rotate(25 48 44)" />
                    <ellipse cx="24" cy="12" rx="6" ry="4" transform="rotate(20 24 12)" />
                    <ellipse cx="24" cy="42" rx="6" ry="4" transform="rotate(-20 24 42)" />
                  </svg>

                  {/* Octopus 1 (34%) */}
                  <svg
                    className="sb-motif-float-slow"
                    width="68"
                    height="68"
                    viewBox="0 0 80 80"
                    fill="#FF8A80"
                    style={{ position: 'absolute', top: '34%', right: '28px', opacity: 0.58 }}
                  >
                    <circle cx="40" cy="28" r="18" />
                    <circle cx="33" cy="26" r="2.5" fill="#061329" />
                    <circle cx="47" cy="26" r="2.5" fill="#061329" />
                    <path d="M24,42 Q14,58 20,70 M32,44 Q28,60 32,74 M40,45 Q40,62 42,75 M48,44 Q52,60 50,74 M56,42 Q66,58 60,70" stroke="#FF8A80" strokeWidth="4" fill="none" strokeLinecap="round" />
                  </svg>

                  {/* Fish 2 (48%) */}
                  <svg
                    className="sb-swim-right"
                    width="46"
                    height="28"
                    viewBox="0 0 64 40"
                    fill="#F6E3A4"
                    style={{ position: 'absolute', top: '48%', left: 0, opacity: 0.52, animationDuration: '19s' }}
                  >
                    <path d="M48,20 C38,8 20,8 10,20 C20,32 38,32 48,20 Z" />
                    <polygon points="10,20 0,10 0,30" />
                    <circle cx="40" cy="17" r="2.2" fill="#061329" />
                  </svg>

                  {/* Sea Turtle 2 (62%) */}
                  <svg
                    className="sb-swim-right"
                    width="62"
                    height="42"
                    viewBox="0 0 80 54"
                    fill="#A5D6A7"
                    style={{ position: 'absolute', top: '62%', left: 0, opacity: 0.5, animationDuration: '30s' }}
                  >
                    <ellipse cx="40" cy="27" rx="22" ry="15" fill="#66BB6A" />
                    <circle cx="66" cy="27" r="8" />
                    <ellipse cx="48" cy="10" rx="8" ry="5" transform="rotate(-25 48 10)" />
                    <ellipse cx="48" cy="44" rx="8" ry="5" transform="rotate(25 48 44)" />
                  </svg>

                  {/* Octopus 2 (76%) */}
                  <svg
                    className="sb-motif-float"
                    width="56"
                    height="56"
                    viewBox="0 0 80 80"
                    fill="#CE93D8"
                    style={{ position: 'absolute', top: '76%', left: '24px', opacity: 0.55 }}
                  >
                    <circle cx="40" cy="28" r="18" />
                    <circle cx="33" cy="26" r="2.5" fill="#061329" />
                    <circle cx="47" cy="26" r="2.5" fill="#061329" />
                    <path d="M24,42 Q14,58 20,70 M32,44 Q28,60 32,74 M40,45 Q40,62 42,75 M48,44 Q52,60 50,74 M56,42 Q66,58 60,70" stroke="#CE93D8" strokeWidth="4" fill="none" strokeLinecap="round" />
                  </svg>

                  {/* Fish 3 (88%) */}
                  <svg
                    className="sb-swim-left"
                    width="54"
                    height="34"
                    viewBox="0 0 64 40"
                    fill="#4FC3F7"
                    style={{ position: 'absolute', top: '88%', left: 0, opacity: 0.52, animationDuration: '23s' }}
                  >
                    <path d="M48,20 C38,8 20,8 10,20 C20,32 38,32 48,20 Z" />
                    <polygon points="10,20 0,10 0,30" />
                    <circle cx="40" cy="17" r="2.2" fill="#061329" />
                  </svg>
                </>
              )}

              {/* Jungle Karma: Trees & Bushes */}
              {litfestFilter === 'litfest1' && (
                <>
                  {/* Left Tree */}
                  <svg
                    width="110"
                    height="160"
                    viewBox="0 0 110 160"
                    style={{ position: 'absolute', bottom: '0', left: '0', opacity: 0.42 }}
                  >
                    <rect x="46" y="85" width="16" height="75" fill="#6B4226" />
                    <circle cx="54" cy="65" r="36" fill="#2E6B40" />
                    <circle cx="32" cy="80" r="24" fill="#6A8D3A" />
                    <circle cx="76" cy="80" r="24" fill="#6A8D3A" />
                  </svg>
                  {/* Right Tree & Bush */}
                  <svg
                    width="120"
                    height="170"
                    viewBox="0 0 120 170"
                    style={{ position: 'absolute', bottom: '0', right: '0', opacity: 0.42 }}
                  >
                    <rect x="54" y="90" width="16" height="80" fill="#6B4226" />
                    <circle cx="62" cy="68" r="38" fill="#2E6B40" />
                    <circle cx="38" cy="86" r="26" fill="#6A8D3A" />
                    <circle cx="86" cy="86" r="26" fill="#6A8D3A" />
                  </svg>
                  {/* Mid-page Bush Clusters */}
                  <svg
                    width="90"
                    height="56"
                    viewBox="0 0 90 56"
                    fill="#6A8D3A"
                    style={{ position: 'absolute', top: '38%', left: '-12px', opacity: 0.35 }}
                  >
                    <circle cx="25" cy="36" r="20" />
                    <circle cx="48" cy="28" r="24" />
                    <circle cx="70" cy="38" r="18" />
                  </svg>
                  <svg
                    width="90"
                    height="56"
                    viewBox="0 0 90 56"
                    fill="#6A8D3A"
                    style={{ position: 'absolute', top: '66%', right: '-12px', opacity: 0.35 }}
                  >
                    <circle cx="25" cy="36" r="20" />
                    <circle cx="48" cy="28" r="24" />
                    <circle cx="70" cy="38" r="18" />
                  </svg>
                </>
              )}
            </div>

        <div className="container sb-content">
          <div style={{ marginBottom: '1.5rem', color: '#FDFBF6' }}>
            <h2
              style={{
                fontFamily: 'var(--sb-font-display)',
                fontSize: 'clamp(2.2rem, 4.5vw, 3.3rem)',
                color: '#FDFBF6',
                margin: '0 0 0.35rem',
              }}
            >
              LITFEST &amp; Shilpi Scrapbook
            </h2>
            <p style={{ color: 'rgb(253 251 246 / 0.88)', maxWidth: '64ch', fontSize: '1.02rem' }}>
              Featuring both documented editions: <strong>LITFEST 2.0 — Blue Pulse</strong> (Oct–Nov 2026)
              and <strong>LITFEST 2026 — Jungle Karma</strong> (Feb 2026), alongside the 9th and 10th
              editions of NIT Raipur’s annual college magazine <strong>Shilpi</strong>.
            </p>
          </div>

          <div className="sb-folder-tabs" role="group" aria-label="Filter LITFEST editions">
            <button
              type="button"
              className="sb-folder-tab"
              data-tab="all"
              aria-pressed={litfestFilter === 'all'}
              onClick={() => setLitfestFilter('all')}
            >
              All Documented Editions
            </button>
            <button
              type="button"
              className="sb-folder-tab"
              data-tab="litfest2"
              aria-pressed={litfestFilter === 'litfest2'}
              onClick={() => setLitfestFilter('litfest2')}
            >
              LITFEST 2.0 · Blue Pulse (Oct–Nov 2026)
            </button>
            <button
              type="button"
              className="sb-folder-tab"
              data-tab="litfest1"
              aria-pressed={litfestFilter === 'litfest1'}
              onClick={() => setLitfestFilter('litfest1')}
            >
              LITFEST 2026 · Jungle Karma (Feb 2026)
            </button>
          </div>

          <div key={litfestFilter} className="sb-stage">
            {(litfestFilter === 'all' || litfestFilter === 'litfest2') && (
              <article className="sb-page">
                <header className="sb-taped-header">
                  <div className="sb-title-wrap">
                    <h3 className="sb-heading">{LITFEST_META.litfest2.title}</h3>
                  </div>
                  <span className="sb-edition-tag is-blue">Blue Pulse Edition</span>
                </header>

                <div className="sb-edition-block">
                  <div className="sb-stamps">
                    <span className="sb-stamp">
                      <Calendar size={14} aria-hidden="true" /> {LITFEST_META.litfest2.dates}
                    </span>
                    <span className="sb-stamp">
                      <MapPin size={14} aria-hidden="true" /> {LITFEST_META.litfest2.venue}
                    </span>
                  </div>
                  <div className="sb-theme-note">Theme: {LITFEST_META.litfest2.theme}</div>
                  <p className="sb-body-text">
                    <strong>Dignitaries:</strong> {LITFEST_META.litfest2.dignitaries}
                  </p>
                  <div className="sb-polaroid-grid">
                    <button
                      type="button"
                      className="sb-polaroid"
                      onClick={() => onPreviewImage(LITFEST_META.litfest2.inaugurationImg)}
                      aria-label={`Open photo: ${LITFEST_META.litfest2.inaugurationImg.alt}`}
                    >
                      <img
                        src={LITFEST_META.litfest2.inaugurationImg.src}
                        alt={LITFEST_META.litfest2.inaugurationImg.alt}
                        loading="lazy"
                      />
                      <span className="sb-polaroid-caption">
                        {LITFEST_META.litfest2.inaugurationImg.caption}
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            )}

            {(litfestFilter === 'all' || litfestFilter === 'litfest1') && (
              <article className="sb-page">
                <header className="sb-taped-header">
                  <div className="sb-title-wrap">
                    <h3 className="sb-heading">{LITFEST_META.litfest1.title}</h3>
                  </div>
                  <span className="sb-edition-tag is-jungle">Jungle Karma Edition</span>
                </header>

                <div className="sb-edition-block">
                  <div className="sb-stamps">
                    <span className="sb-stamp">
                      <Calendar size={14} aria-hidden="true" /> {LITFEST_META.litfest1.dates}
                    </span>
                    <span className="sb-stamp">
                      <Users size={14} aria-hidden="true" /> {LITFEST_META.litfest1.participation}
                    </span>
                  </div>
                  <div className="sb-theme-note">Theme: {LITFEST_META.litfest1.theme}</div>
                  <p className="sb-body-text">
                    <strong>Dignitaries:</strong> {LITFEST_META.litfest1.dignitaries}
                  </p>
                  <div className="sb-polaroid-grid">
                    <button
                      type="button"
                      className="sb-polaroid"
                      onClick={() => onPreviewImage(LITFEST_META.litfest1.inaugurationImg)}
                      aria-label={`Open photo: ${LITFEST_META.litfest1.inaugurationImg.alt}`}
                    >
                      <img
                        src={LITFEST_META.litfest1.inaugurationImg.src}
                        alt={LITFEST_META.litfest1.inaugurationImg.alt}
                        loading="lazy"
                      />
                      <span className="sb-polaroid-caption">
                        {LITFEST_META.litfest1.inaugurationImg.caption}
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            )}

            {LITFEST_ITEMS.map((item, idx) => {
              if (item.id !== 'shilpi') {
                return (
                  <LitfestSectionCard
                    key={item.id}
                    item={item}
                    index={idx}
                    litfestFilter={litfestFilter}
                    onPreviewImage={onPreviewImage}
                  />
                );
              }

              const visibleEditions =
                litfestFilter === 'all'
                  ? item.editions
                  : item.editions.filter((e) => e.editionKey === litfestFilter);

              if (visibleEditions.length === 0) return null;

              return (
                <article key={item.id} className="sb-page">
                  <header className="sb-taped-header">
                    <div className="sb-title-wrap">
                      <h3 className="sb-heading">{item.title}</h3>
                    </div>
                    <span className="sb-chapter-pin">Annual Magazine</span>
                  </header>

                  {item.subtitle && (
                    <p className="sb-body-text" style={{ fontWeight: 700, marginBottom: '1rem' }}>
                      {item.subtitle}
                    </p>
                  )}

                  {visibleEditions.map((ed) => (
                    <div key={`${item.id}-${ed.editionKey}-${ed.label}`} className="sb-edition-block">
                      <span
                        className={`sb-edition-tag ${
                          ed.editionKey === 'litfest2' ? 'is-blue' : 'is-jungle'
                        }`}
                      >
                        {ed.editionBadge} · {ed.label}
                      </span>

                      <div className="sb-stamps">
                        <span className="sb-stamp">
                          <Calendar size={14} aria-hidden="true" /> {ed.date}
                        </span>
                        {ed.venue && (
                          <span className="sb-stamp">
                            <MapPin size={14} aria-hidden="true" /> {ed.venue}
                          </span>
                        )}
                      </div>

                      {ed.theme && <div className="sb-theme-note">Theme: {ed.theme}</div>}

                      <p className="sb-body-text">{ed.summary}</p>

                      {ed.bullets && (
                        <ul className="detail-list" style={{ fontSize: '1rem' }}>
                          {ed.bullets.map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                      )}

                      {ed.images.length > 0 && (
                        <div className="sb-polaroid-grid">
                          {ed.images.map((img) => (
                            <button
                              key={img.src}
                              type="button"
                              className="sb-polaroid"
                              onClick={() => onPreviewImage(img)}
                              aria-label={`Open cover: ${img.alt}`}
                            >
                              <img src={img.src} alt={img.alt} loading="lazy" />
                              <span className="sb-polaroid-caption">
                                {img.caption || img.alt}
                              </span>
                            </button>
                          ))}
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
                    </div>
                  ))}
                </article>
              );
            })}

            {litfestFilter !== 'litfest2' && (
              <article className="sb-page">
                <header className="sb-taped-header">
                  <div className="sb-title-wrap">
                    <h3 className="sb-heading">Additional LITFEST 2026 Segments</h3>
                  </div>
                  <span className="sb-edition-tag is-jungle">Jungle Karma Extras</span>
                </header>

                <div className="sb-subgrid">
                  {LITFEST_ARCHIVE_EXTRAS.map((extra) => (
                    <div key={extra.title} className="sb-subcard">
                      <h4>{extra.title}</h4>
                      <p className="sb-body-text" style={{ fontSize: '0.95rem', marginBottom: '0.75rem' }}>
                        {extra.description}
                      </p>
                      <button
                        type="button"
                        className="sb-polaroid"
                        style={{ width: '100%' }}
                        onClick={() => onPreviewImage(extra.image)}
                        aria-label={`View larger image: ${extra.image.caption}`}
                      >
                        <img src={extra.image.src} alt={extra.image.alt} loading="lazy" />
                        <span className="sb-polaroid-caption">{extra.image.caption}</span>
                      </button>
                    </div>
                  ))}
                </div>
              </article>
            )}
          </div>
        </div>
      </section>

      {/* ===========================
          MUN (DEDICATED SECTION)
          =========================== */}
      <section
        id="panel-mun"
        role="tabpanel"
        aria-labelledby="tab-mun"
        hidden={activeCategory !== 'mun'}
      >
        <MunShowcase onPreviewImage={onPreviewImage} />
      </section>
    </>
  );
}

