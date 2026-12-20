import { TEAM_MEMBERS } from '../data/literatiData';
import { DataUnavailable } from '../components/DataUnavailable';

function getInitials(name: string) {
  const clean = name.replace(/^(Dr\.|Mr\.|Ms\.)\s+/i, '').replace(/&.*/, '').trim();
  const parts = clean.split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function TeamPage() {
  const faculty = TEAM_MEMBERS.filter((m) => m.group === 'faculty');
  const coordinators = TEAM_MEMBERS.filter((m) => m.group === 'coordinator');
  const mun = TEAM_MEMBERS.filter((m) => m.group === 'mun');
  const dignitaries = TEAM_MEMBERS.filter((m) => m.group === 'dignitary');
  const guests = TEAM_MEMBERS.filter((m) => m.group === 'guest');

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">People &amp; Leadership</span>
          <h1>Our Team</h1>
          <p>
            Faculty advisors, named student coordinators, and the NITRRMUN ’26 Executive Board documented
            across <strong>Literati Report 2025-26.docx</strong> and{' '}
            <strong>LITFEST 2.0 REPORT.docx</strong>.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Guiding Faculty</span>
            <h2 className="section-title">Professor &amp; Faculty In-Charges</h2>
          </div>
          <div className="team-grid">
            {faculty.map((m) => (
              <article key={m.name} className="person-card person-card-featured">
                <div className="person-initials" aria-hidden="true">
                  {getInitials(m.name)}
                </div>
                <div>
                  <h3 className="person-name">{m.name}</h3>
                  <div className="person-role">{m.role}</div>
                  <p className="person-context">{m.context}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section page-section-alt">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Named in Reports</span>
            <h2 className="section-title">Student Coordinators &amp; Event Leads</h2>
            <p className="section-desc">
              Only student office-bearers explicitly named in the attached reports are listed below.
            </p>
          </div>
          <div className="team-grid">
            {coordinators.map((m) => (
              <article key={`${m.name}-${m.role}`} className="person-card">
                <div className="person-initials" aria-hidden="true">
                  {getInitials(m.name)}
                </div>
                <div>
                  <h3 className="person-name">{m.name}</h3>
                  <div className="person-role">{m.role}</div>
                  <p className="person-context">{m.context}</p>
                </div>
              </article>
            ))}
          </div>

          <div style={{ marginTop: '2.25rem' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>
              Full Committee Member Roster (Overall / Head / Core Coordinators, Executives &amp; Volunteers)
            </h3>
            <DataUnavailable note="The reports reference Overall Coordinators, Head Coordinators, Core Coordinators, Executives, Volunteers, and the NITRRMUN '26 Secretariat as groups, without publishing full member name lists, branch details, or photographs." />
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">LITFEST 2.0 · 1st November 2026</span>
            <h2 className="section-title">NITRRMUN ’26 Executive Board</h2>
          </div>
          <div className="team-grid">
            {mun.map((m) => (
              <article key={`${m.name}-${m.role}`} className="person-card person-card-featured">
                <div className="person-initials person-initials-charcoal" aria-hidden="true">
                  {getInitials(m.name)}
                </div>
                <div>
                  <h3 className="person-name">{m.name}</h3>
                  <div className="person-role">{m.role}</div>
                  <p className="person-context">{m.context}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section page-section-alt">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Patrons &amp; Visiting Voices</span>
            <h2 className="section-title">Institute Dignitaries, Guests &amp; Judges</h2>
          </div>
          <div className="team-grid">
            {[...dignitaries, ...guests].map((m) => (
              <article key={`${m.name}-${m.role}`} className="person-card">
                <div className="person-initials person-initials-charcoal" aria-hidden="true">
                  {getInitials(m.name)}
                </div>
                <div>
                  <h3 className="person-name">{m.name}</h3>
                  <div className="person-role">{m.role}</div>
                  <p className="person-context">{m.context}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

