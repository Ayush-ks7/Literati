import { useRef, useState } from 'react';
import { Calendar, Clock, Info, MapPin, Trophy, Users } from 'lucide-react';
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
import { MunShowcase } from '../components/MunShowcase';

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
                      {EXTRA_ONLINE_INITIATIVE.subtitle} Â· {EXTRA_ONLINE_INITIATIVE.cadence}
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
                      <caption>Books &amp; Pieces Discussed â€” {selectedSession.title}</caption>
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
                                    {w.detail ? ` â€” ${w.detail}` : ''}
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
      >
        <div className="page-section">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">Flagship Annual Festival</span>
              <h2 className="section-title">LITFEST &amp; Shilpi</h2>
              <p className="section-desc">
                Featuring both documented editions: <strong>LITFEST 2.0 — Blue Pulse</strong> (Oct–Nov 2026)
                and <strong>LITFEST 2026 — Jungle Karma</strong> (Feb 2026), alongside the 9th and 10th
                editions of NIT Raipur’s annual college magazine <strong>Shilpi</strong>.
              </p>
            </div>

            <div className="subtab-bar" role="group" aria-label="Filter LITFEST editions">
              <button
                type="button"
                className="subtab-btn"
                aria-pressed={litfestFilter === 'all'}
                onClick={() => setLitfestFilter('all')}
              >
                All Documented Editions
              </button>
              <button
                type="button"
                className="subtab-btn"
                aria-pressed={litfestFilter === 'litfest2'}
                onClick={() => setLitfestFilter('litfest2')}
              >
                LITFEST 2.0 · Blue Pulse (Oct–Nov 2026)
              </button>
              <button
                type="button"
                className="subtab-btn"
                aria-pressed={litfestFilter === 'litfest1'}
                onClick={() => setLitfestFilter('litfest1')}
              >
                LITFEST 2026 · Jungle Karma (Feb 2026)
              </button>
            </div>

            {/* Edition Overview Banner */}
            {(litfestFilter === 'all' || litfestFilter === 'litfest2') && (
              <div className="showcase-card" style={{ marginBottom: '1.5rem' }}>
                <div className="showcase-card-top">
                  <div>
                    <span className="badge badge-dark" style={{ marginBottom: '0.45rem' }}>
                      LITFEST 2.0 REPORT.docx
                    </span>
                    <h3>{LITFEST_META.litfest2.title}</h3>
                    <div className="event-meta" style={{ marginTop: '0.45rem' }}>
                      <span>
                        <Calendar size={14} aria-hidden="true" /> {LITFEST_META.litfest2.dates}
                      </span>
                      <span>
                        <MapPin size={14} aria-hidden="true" /> {LITFEST_META.litfest2.venue}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="showcase-card-body showcase-two-col">
                  <div style={{ display: 'grid', gap: '0.75rem' }}>
                    <p style={{ fontSize: '0.95rem', color: 'var(--charcoal)' }}>
                      <strong>Theme:</strong> {LITFEST_META.litfest2.theme}
                    </p>
                    <p style={{ fontSize: '0.88rem', color: 'var(--charcoal-muted)' }}>
                      <strong style={{ color: 'var(--charcoal)' }}>Dignitaries:</strong>{' '}
                      {LITFEST_META.litfest2.dignitaries}
                    </p>
                  </div>
                  <GalleryStrip
                    images={[LITFEST_META.litfest2.inaugurationImg]}
                    onSelect={onPreviewImage}
                    ariaLabel="LITFEST 2.0 Inauguration photo"
                  />
                </div>
              </div>
            )}

            {(litfestFilter === 'all' || litfestFilter === 'litfest1') && (
              <div className="showcase-card" style={{ marginBottom: '2rem' }}>
                <div className="showcase-card-top">
                  <div>
                    <span className="badge" style={{ marginBottom: '0.45rem' }}>
                      Literati Report 2025-26.docx
                    </span>
                    <h3>{LITFEST_META.litfest1.title}</h3>
                    <div className="event-meta" style={{ marginTop: '0.45rem' }}>
                      <span>
                        <Calendar size={14} aria-hidden="true" /> {LITFEST_META.litfest1.dates}
                      </span>
                      <span>
                        <Users size={14} aria-hidden="true" /> {LITFEST_META.litfest1.participation}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="showcase-card-body showcase-two-col">
                  <div style={{ display: 'grid', gap: '0.75rem' }}>
                    <p style={{ fontSize: '0.95rem', color: 'var(--charcoal)' }}>
                      <strong>Theme:</strong> {LITFEST_META.litfest1.theme}
                    </p>
                    <p style={{ fontSize: '0.88rem', color: 'var(--charcoal-muted)' }}>
                      <strong style={{ color: 'var(--charcoal)' }}>Dignitaries:</strong>{' '}
                      {LITFEST_META.litfest1.dignitaries}
                    </p>
                  </div>
                  <GalleryStrip
                    images={[LITFEST_META.litfest1.inaugurationImg]}
                    onSelect={onPreviewImage}
                    ariaLabel="LITFEST 2026 Jungle Karma Inauguration photo"
                  />
                </div>
              </div>
            )}

            {/* Main 8 Requested Components */}
            <div className="showcase-stack">
              {LITFEST_ITEMS.map((item) => {
                const visibleEditions =
                  litfestFilter === 'all'
                    ? item.editions
                    : item.editions.filter((e) => e.editionKey === litfestFilter);

                return (
                  <article key={item.id} className="showcase-card">
                    <div className="showcase-card-top">
                      <div>
                        <h3>{item.title}</h3>
                        {item.subtitle && (
                          <p style={{ fontSize: '0.9rem', color: 'var(--teal-dark)', fontWeight: 600 }}>
                            {item.subtitle}
                          </p>
                        )}
                      </div>
                      {visibleEditions.length === 0 && <DataUnavailable compact />}
                    </div>

                    <div className="showcase-card-body">
                      {visibleEditions.length === 0 ? (
                        <DataUnavailable
                          note={`${item.title} has no entry recorded for the selected LITFEST edition.`}
                        />
                      ) : (
                        visibleEditions.map((ed, idx) => (
                          <div
                            key={`${item.id}-${ed.editionKey}-${ed.label}`}
                            style={{
                              display: 'grid',
                              gap: '1.1rem',
                              paddingBottom: idx < visibleEditions.length - 1 ? '1.35rem' : 0,
                              borderBottom:
                                idx < visibleEditions.length - 1
                                  ? '1px dashed var(--rule-strong)'
                                  : 'none',
                            }}
                          >
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
                              <span className={`badge ${ed.editionKey === 'litfest2' ? 'badge-dark' : ''}`}>
                                {ed.editionBadge}
                              </span>
                              <span className="badge badge-muted">{ed.label}</span>
                              {ed.collaboration && (
                                <span className="badge badge-muted">Collab: {ed.collaboration}</span>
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
                              <p style={{ fontSize: '0.91rem', color: 'var(--teal-dark)' }}>
                                <strong>Theme / Agenda:</strong> {ed.theme}
                              </p>
                            )}

                            {/* Special Shilpi Cover Split */}
                            {item.id === 'shilpi' && ed.images.length > 0 ? (
                              <div className="showcase-two-col">
                                <div style={{ display: 'grid', gap: '0.9rem' }}>
                                  <p style={{ fontSize: '0.94rem', color: 'var(--charcoal-muted)' }}>
                                    {ed.summary}
                                  </p>
                                  {ed.bullets && (
                                    <ul className="detail-list">
                                      {ed.bullets.map((b) => (
                                        <li key={b}>{b}</li>
                                      ))}
                                    </ul>
                                  )}
                                </div>
                                <button
                                  type="button"
                                  className="shilpi-cover"
                                  onClick={() => onPreviewImage(ed.images[0])}
                                  aria-label={`View larger cover for ${ed.label}`}
                                >
                                  <img src={ed.images[0].src} alt={ed.images[0].alt} loading="lazy" />
                                </button>
                              </div>
                            ) : (
                              <>
                                <p style={{ fontSize: '0.94rem', color: 'var(--charcoal-muted)' }}>
                                  {ed.summary}
                                </p>
                                {ed.bullets && (
                                  <ul className="detail-list">
                                    {ed.bullets.map((b) => (
                                      <li key={b}>{b}</li>
                                    ))}
                                  </ul>
                                )}
                              </>
                            )}

                            {ed.attendees && (
                              <p style={{ fontSize: '0.84rem', color: 'var(--charcoal-muted)' }}>
                                <strong style={{ color: 'var(--charcoal)' }}>Judges / Dignitaries:</strong>{' '}
                                {ed.attendees}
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

                            {ed.committees && (
                              <div className="committee-grid">
                                {ed.committees.map((c) => (
                                  <div key={c.name} className="committee-card">
                                    <span className="station-num">{c.name}</span>
                                    <h4>{c.fullName}</h4>
                                    <p>
                                      <strong style={{ color: 'var(--charcoal)' }}>Agenda:</strong> {c.agenda}
                                    </p>
                                    {c.chairs && (
                                      <p style={{ color: 'var(--teal-dark)', fontWeight: 600 }}>
                                        {c.chairs}
                                      </p>
                                    )}
                                  </div>
                                ))}
                              </div>
                            )}

                            {ed.stations && (
                              <div className="stations-grid">
                                {ed.stations.map((st) => (
                                  <div key={st.title} className="station-card">
                                    <span className="station-num">
                                      {st.number}
                                      {st.maxPoints ? ` · ${st.maxPoints}` : ''}
                                    </span>
                                    <h4>{st.title}</h4>
                                    <p>{st.description}</p>
                                  </div>
                                ))}
                              </div>
                            )}

                            {ed.winners && (
                              <div className="impact-box">
                                <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                                  <Trophy size={14} aria-hidden="true" /> Results &amp; Winners
                                </strong>
                                <ul className="detail-list" style={{ marginTop: '0.4rem' }}>
                                  {ed.winners.map((w) => (
                                    <li key={`${w.position}-${w.name}`}>
                                      <strong>{w.position}:</strong> {w.name}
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

                            {item.id !== 'shilpi' && ed.images.length > 0 && (
                              <GalleryStrip
                                images={ed.images}
                                onSelect={onPreviewImage}
                                ariaLabel={`${item.title} ${ed.editionBadge} photos`}
                              />
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            {litfestFilter !== 'litfest2' && (
              <div style={{ marginTop: '2.75rem' }}>
                <div className="section-header" style={{ marginBottom: '1.25rem' }}>
                  <span className="eyebrow">Archive · February 2026</span>
                  <h3 style={{ fontSize: '1.85rem' }}>Additional LITFEST 2026 Segments</h3>
                </div>
                <div className="highlights-grid">
                  {LITFEST_ARCHIVE_EXTRAS.map((extra) => (
                    <article key={extra.title} className="highlight-card">
                      <button
                        type="button"
                        className="highlight-media"
                        style={{ padding: 0, border: 0, cursor: 'pointer', width: '100%' }}
                        onClick={() => onPreviewImage(extra.image)}
                        aria-label={`View larger image: ${extra.image.caption}`}
                      >
                        <img src={extra.image.src} alt={extra.image.alt} loading="lazy" />
                      </button>
                      <div className="highlight-body">
                        <h4 style={{ fontSize: '1.35rem' }}>{extra.title}</h4>
                        <p>{extra.description}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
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

