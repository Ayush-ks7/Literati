import { Award, Trophy } from 'lucide-react';
import {
  HALL_OF_FAME_ENTRIES,
  UNLISTED_HOF_EVENTS,
  type GalleryImage,
} from '../data/literatiData';
import { DataUnavailable } from '../components/DataUnavailable';

interface HallOfFamePageProps {
  onPreviewImage: (img: GalleryImage) => void;
}

export function HallOfFamePage({ onPreviewImage }: HallOfFamePageProps) {
  return (
    <div className="hof-page">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">Honour Roll</span>
          <h1>Hall of Fame</h1>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow"> Winners</span>
            <h2 className="section-title">Champions &amp; Awardees</h2>
          </div>

          <div className="hof-event-grid">
            {HALL_OF_FAME_ENTRIES.map((entry) => (
              <article key={entry.id} className="hof-card">
                <div className="hof-card-head">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                    <span className="badge badge-outline-light">{entry.date}</span>
                    <Trophy size={18} aria-hidden="true" color="#D4AF37" />
                  </div>
                  <h3>{entry.event}</h3>
                  <p>{entry.edition}</p>
                </div>

                <ul className="winner-list">
                  {entry.winners.map((w) => (
                    <li key={`${entry.id}-${w.name}`} className="winner-row">
                      <span className={`rank-badge ${w.rankClass}`}>{w.position}</span>
                      <div>
                        <div className="winner-name">{w.name}</div>
                        {w.detail && <div className="winner-meta">{w.detail}</div>}
                      </div>
                    </li>
                  ))}
                </ul>

                {entry.note && (
                  <div
                    className="hof-note"
                  >
                    {entry.note}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Spotlight for the Winning Shilpi Cover */}
      <section className="page-section page-section-alt">
        <div className="container showcase-two-col" style={{ alignItems: 'center' }}>
          <div style={{ display: 'grid', gap: '0.85rem' }}>
            <span className="eyebrow">Signature Distinction</span>
            <h2 className="section-title">SHILPI 10th Edition Cover Winner</h2>
            <p className="section-desc">
              Through the two-round <strong>Design-O-Mania 2.0</strong> competition (January 2026),{' '}
              <strong>Harshit Jhariya (IT, 4th Sem)</strong> secured first place with his interpretation of{' '}
              <em>“The Jungle Karma”</em>—selected as the official cover of NIT Raipur’s 10th annual
              magazine edition, <strong>SHILPI</strong>.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span className="badge">
                <Award size={14} aria-hidden="true" /> 1st: Harshit Jhariya (IT, 4th Sem)
              </span>
              <span className="badge badge-muted">2nd: Roshan Thakur (CHEM, 4th Sem)</span>
              <span className="badge badge-muted">3rd: Komma Anushka (MME, 2nd Sem)</span>
            </div>
          </div>

          <button
            type="button"
            className="shilpi-cover"
            onClick={() =>
              onPreviewImage({
                src: 'images/shilpi-10.png',
                alt: 'Shilpi 10th Edition official cover by Harshit Jhariya',
                caption: 'Shilpi 10th Edition (2026) — Jungle Karma · Winning cover by Harshit Jhariya',
              })
            }
            aria-label="Open larger preview of Harshit Jhariya's winning Shilpi cover"
          >
            <img
              src="images/shilpi-10.png"
              alt="Shilpi 10th Edition official cover by Harshit Jhariya"
              loading="lazy"
            />
          </button>
        </div>
      </section>

      {/* Events awaiting winner details */}
      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Results</span>
            <h2 className="section-title">Events Without Published Winner Lists</h2>
            <p className="section-desc">
              To avoid adding placeholder or dummy names, winner details for these competitions are currently
              <strong> unavailable</strong>.
            </p>
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <caption>Competitions pending published winner names</caption>
              <thead>
                <tr>
                  <th scope="col">Competition</th>
                  <th scope="col">Edition / Date</th>
                  <th scope="col">Details</th>
                  <th scope="col">Winners</th>
                </tr>
              </thead>
              <tbody>
                {UNLISTED_HOF_EVENTS.map((row) => (
                  <tr key={row.event}>
                    <td>
                      <strong>{row.event}</strong>
                    </td>
                    <td>{row.edition}</td>
                    <td>{row.detail}</td>
                    <td>
                      <DataUnavailable compact />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}

