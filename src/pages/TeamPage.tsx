import {
  Award,
  BookOpen,
  Camera,
  Feather,
  FileQuestion,
  Globe2,
  Mic2,
  Sparkles,
  UserRound,
  Users,
} from 'lucide-react';
import { TEAM_MEMBERS, type TeamMember } from '../data/literatiData';

function getInitials(name: string) {
  const clean = name
    .replace(/^(Dr\.|Mr\.|Ms\.|Prof\.)\s+/i, '')
    .replace(/&.*/, '')
    .replace(/,.*/, '')
    .trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'LT';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function getMemberIcon(role: string) {
  const lower = role.toLowerCase();
  if (lower.includes('photo')) return Camera;
  if (lower.includes('chronicler')) return Feather;
  if (lower.includes('anchor')) return Mic2;
  if (lower.includes('convenor')) return BookOpen;
  if (lower.includes('head')) return Sparkles;
  return Users;
}

interface PlaceholderSlot {
  id: string;
  role: string;
  wing: string;
  note: string;
}

const ROSTER_PLACEHOLDERS: PlaceholderSlot[] = [
  {
    id: 'ph-overall',
    role: 'Overall Coordinator',
    wing: 'Executive Leadership',
    note: 'Name, branch, and photograph not yet available.',
  },
  {
    id: 'ph-core-editorial',
    role: 'Core Coordinator',
    wing: 'Editorial & Shilpi',
    note: 'Name, branch, and photograph not yet available.',
  },
  {
    id: 'ph-core-events',
    role: 'Core Coordinator',
    wing: 'Events & Operations',
    note: 'Name, branch, and photograph not yet available.',
  },
  {
    id: 'ph-core-design',
    role: 'Core Coordinator',
    wing: 'Design, Media & PR',
    note: 'Name, branch, and photograph not yet available.',
  },
  {
    id: 'ph-executives',
    role: 'Executive Members',
    wing: 'Committee Wing',
    note: 'Full roster of executive members is currently unavailable.',
  },
  {
    id: 'ph-volunteers',
    role: 'Volunteers',
    wing: 'General Team',
    note: 'Full list of student volunteers is currently unavailable.',
  },
];

const MUN_PLACEHOLDERS: PlaceholderSlot[] = [
  {
    id: 'ph-mun-sg',
    role: 'Secretary-General',
    wing: 'NITRRMUN ’26 Secretariat',
    note: 'Name and photograph unavailable.',
  },
  {
    id: 'ph-mun-dg',
    role: 'Director-General / OC Lead',
    wing: 'Organizing Committee',
    note: 'Name and photograph unavailable.',
  },
  {
    id: 'ph-mun-rap',
    role: 'Committee Rapporteurs',
    wing: 'UNSC · UNHRC · AIPPM',
    note: 'Rapporteur names are currently unavailable.',
  },
];

const MUN_COMMITTEES = [
  {
    code: 'UNSC',
    fullName: 'United Nations Security Council',
    logo: 'images/unsc-logo.jpg',
    match: 'UNSC',
  },
  {
    code: 'UNHRC',
    fullName: 'United Nations Human Rights Council',
    logo: 'images/unhrc-logo.jpg',
    match: 'UNHRC',
  },
  {
    code: 'AIPPM',
    fullName: 'All-India Political Parties Meet',
    logo: 'images/aippm-logo.jpg',
    match: 'AIPPM',
  },
];

const SECTION_LINKS = [
  { id: 'team-faculty', label: 'Faculty' },
  { id: 'team-students', label: 'Student Leads' },
  { id: 'team-mun', label: 'NITRRMUN ’26' },
  { id: 'team-patrons', label: 'Patrons & Guests' },
];

function PlaceholderCard({ slot, compact = false }: { slot: PlaceholderSlot; compact?: boolean }) {
  return (
    <article
      className={`team-placeholder-card${compact ? ' team-placeholder-card-compact' : ''}`}
      aria-label={`${slot.role} — Data unavailable`}
    >
      <div className="team-placeholder-top">
        <div className="team-placeholder-avatar" aria-hidden="true">
          <UserRound size={compact ? 20 : 24} strokeWidth={1.6} />
        </div>
        <span className="data-unavailable-inline">
          <FileQuestion size={13} aria-hidden="true" />
          <span>Data unavailable</span>
        </span>
      </div>

      <div className="team-placeholder-body">
        <span className="team-placeholder-wing">{slot.wing}</span>
        <h4 className="team-placeholder-role">{slot.role}</h4>
        <div className="team-placeholder-lines" aria-hidden="true">
          <span className="team-skel team-skel-name" />
          <span className="team-skel team-skel-meta" />
        </div>
        <p className="team-placeholder-note">{slot.note}</p>
      </div>
    </article>
  );
}

function StudentCard({ member, featured = false }: { member: TeamMember; featured?: boolean }) {
  const RoleIcon = getMemberIcon(member.role);
  return (
    <article className={`team-student-card${featured ? ' team-student-card-featured' : ''}`}>
      <div className="team-student-head">
        <div className={`team-monogram${featured ? ' team-monogram-teal' : ''}`} aria-hidden="true">
          {getInitials(member.name)}
        </div>
        <span className="team-role-pill">
          <RoleIcon size={12} aria-hidden="true" />
          <span>{featured ? 'Head Coordinator' : 'Event Lead'}</span>
        </span>
      </div>
      <div className="team-student-body">
        <h3 className="person-name">{member.name}</h3>
        <div className="person-role">{member.role}</div>
        <p className="person-context">{member.context}</p>
      </div>
      <div className="team-card-foot">
        <span>Branch &amp; photo unavailable</span>
      </div>
    </article>
  );
}

export function TeamPage() {
  const faculty = TEAM_MEMBERS.filter((m) => m.group === 'faculty');
  const coordinators = TEAM_MEMBERS.filter((m) => m.group === 'coordinator');
  const headCoordinators = coordinators.filter((m) =>
    m.role.toLowerCase().includes('head coordinator'),
  );
  const otherCoordinators = coordinators.filter(
    (m) => !m.role.toLowerCase().includes('head coordinator'),
  );
  const mun = TEAM_MEMBERS.filter((m) => m.group === 'mun');
  const dignitaries = TEAM_MEMBERS.filter((m) => m.group === 'dignitary');
  const guests = TEAM_MEMBERS.filter((m) => m.group === 'guest');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <div className="team-page">
      {/* Editorial Hero */}
      <section className="page-hero team-hero">
        <div className="container team-hero-grid">
          <div className="team-hero-copy">
            <span className="eyebrow eyebrow-light">People &amp; Leadership</span>
            <h1>Our Team</h1>
            <p>
              The faculty mentors, student coordinators, NITRRMUN ’26 Executive Board, institute
              patrons, and visiting voices guiding Literati at NIT Raipur.
            </p>
          </div>

          <dl className="team-hero-stats" aria-label="Team directory overview">
            <div>
              <dt>Faculty Advisors</dt>
              <dd>{faculty.length}</dd>
            </div>
            <div>
              <dt>Named Student Leads</dt>
              <dd>{coordinators.length}</dd>
            </div>
            <div>
              <dt>MUN ’26 Chairs</dt>
              <dd>{mun.length}</dd>
            </div>
            <div>
              <dt>Patrons &amp; Guests</dt>
              <dd>{dignitaries.length + guests.length}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Sticky Section Jump Nav */}
      <nav className="team-subnav" aria-label="Team sections">
        <div className="container team-subnav-inner">
          {SECTION_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              className="subtab-btn team-subnav-btn"
              onClick={() => scrollToSection(link.id)}
            >
              {link.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Guiding Faculty */}
      <section id="team-faculty" className="page-section team-anchor-section">
        <div className="container">
          <div className="section-header-row">
            <div className="section-header" style={{ marginBlockEnd: 0 }}>
              <span className="eyebrow">Guiding Faculty</span>
              <h2 className="section-title">Professor &amp; Faculty In-Charges</h2>
              <p className="section-desc">
                Academic mentors providing oversight, direction, and institutional support across
                every Literati initiative.
              </p>
            </div>
            <span className="badge badge-muted">Photographs pending</span>
          </div>

          <div className="team-faculty-grid">
            {faculty.map((m, idx) => (
              <article key={m.name} className="team-faculty-card">
                <div className="team-faculty-portrait">
                  <span className="team-faculty-index" aria-hidden="true">
                    0{idx + 1}
                  </span>
                  <div className="team-faculty-monogram" aria-hidden="true">
                    {getInitials(m.name)}
                  </div>
                  <span className="team-photo-pending">
                    <Camera size={12} aria-hidden="true" />
                    <span>Photo unavailable</span>
                  </span>
                </div>
                <div className="team-faculty-body">
                  <span className="badge">
                    {m.role.toLowerCase().includes('professor') ? 'Professor In-Charge' : 'Faculty In-Charge'}
                  </span>
                  <h3 className="team-faculty-name">{m.name}</h3>
                  <p className="person-context">{m.context}</p>
                </div>
                <div className="team-card-foot">
                  <span>Department &amp; contact unavailable</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Student Coordinators & Full Committee Roster */}
      <section id="team-students" className="page-section page-section-alt team-anchor-section">
        <div className="container">
          <div className="section-header-row">
            <div className="section-header" style={{ marginBlockEnd: 0 }}>
              <span className="eyebrow">Student Leadership</span>
              <h2 className="section-title">Student Coordinators &amp; Event Leads</h2>
              <p className="section-desc">
                Students coordinating Readers&apos; Rendezvous, editorial chronicling, photography,
                stage hosting, and flagship competitions.
              </p>
            </div>
            <span className="badge">{coordinators.length} Named Leads</span>
          </div>

          {/* Head Coordinators highlight row */}
          <div className="team-heads-grid">
            {headCoordinators.map((m) => (
              <StudentCard key={`${m.name}-${m.role}`} member={m} featured />
            ))}
          </div>

          {/* Other Named Student Leads */}
          <div className="team-students-grid">
            {otherCoordinators.map((m) => (
              <StudentCard key={`${m.name}-${m.role}`} member={m} />
            ))}
          </div>

          {/* Placeholder Roster for Missing Committee Data */}
          <div className="team-roster-block">
            <div className="team-roster-head">
              <div>
                <span className="eyebrow">Roster Incomplete</span>
                <h3 className="team-roster-title">Full Committee Member Roster</h3>
                <p className="section-desc">
                  Names, branch details, and photographs for the remaining committee roles are not
                  currently available. Placeholder cards mark each pending slot below.
                </p>
              </div>
              <span className="badge badge-muted">{ROSTER_PLACEHOLDERS.length} Pending Slots</span>
            </div>

            <div className="team-placeholder-grid">
              {ROSTER_PLACEHOLDERS.map((slot) => (
                <PlaceholderCard key={slot.id} slot={slot} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* NITRRMUN '26 Executive Board */}
      <section id="team-mun" className="page-section team-anchor-section">
        <div className="container">
          <div className="section-header-row">
            <div className="section-header" style={{ marginBlockEnd: 0 }}>
              <span className="eyebrow">LITFEST 2.0 · 1st November 2026</span>
              <h2 className="section-title">NITRRMUN ’26 Executive Board</h2>
              <p className="section-desc">
                Executive chairs presiding over the three committees of NIT Raipur&apos;s second
                Model United Nations conference.
              </p>
            </div>
            <span className="badge">
              <Globe2 size={13} aria-hidden="true" />
              <span>3 Committees</span>
            </span>
          </div>

          <div className="team-mun-grid">
            {MUN_COMMITTEES.map((committee) => {
              const chairs = mun.filter((m) =>
                m.role.toUpperCase().includes(committee.match),
              );
              return (
                <article key={committee.code} className="team-mun-panel">
                  <div className="team-mun-panel-head">
                    <img
                      src={committee.logo}
                      alt={`${committee.code} emblem`}
                      className="team-mun-logo"
                      loading="lazy"
                    />
                    <div>
                      <span className="team-mun-code">{committee.code}</span>
                      <h3>{committee.fullName}</h3>
                    </div>
                  </div>
                  <ul className="team-mun-chairs">
                    {chairs.map((chair) => (
                      <li key={`${chair.name}-${chair.role}`} className="team-mun-chair-row">
                        <div className="person-initials person-initials-charcoal" aria-hidden="true">
                          {getInitials(chair.name)}
                        </div>
                        <div>
                          <div className="person-name">{chair.name}</div>
                          <div className="person-role">{chair.role}</div>
                          <div className="person-context">{chair.context}</div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          {/* Placeholder cards for MUN Secretariat & Rapporteurs */}
          <div className="team-roster-block team-roster-block-compact">
            <div className="team-roster-head">
              <div>
                <span className="eyebrow">Additional Conference Roles</span>
                <h3 className="team-roster-title">Secretariat &amp; Rapporteurs</h3>
              </div>
              <span className="badge badge-muted">Data unavailable</span>
            </div>
            <div className="team-placeholder-grid team-placeholder-grid-3">
              {MUN_PLACEHOLDERS.map((slot) => (
                <PlaceholderCard key={slot.id} slot={slot} compact />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Institute Dignitaries, Guests & Judges */}
      <section id="team-patrons" className="page-section page-section-alt team-anchor-section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Patrons &amp; Visiting Voices</span>
            <h2 className="section-title">Institute Dignitaries, Guests &amp; Judges</h2>
            <p className="section-desc">
              Institute leadership, keynote speakers, guest authors, and adjudicators who enriched
              Literati&apos;s flagship gatherings.
            </p>
          </div>

          <div className="team-subgroup">
            <h3 className="team-subgroup-title">
              <Award size={18} aria-hidden="true" />
              <span>Institute Dignitaries &amp; Patrons</span>
            </h3>
            <div className="team-dignitary-grid">
              {dignitaries.map((m) => (
                <article key={`${m.name}-${m.role}`} className="team-dignitary-card">
                  <div className="person-initials person-initials-charcoal" aria-hidden="true">
                    {getInitials(m.name)}
                  </div>
                  <div>
                    <h4 className="person-name">{m.name}</h4>
                    <div className="person-role">{m.role}</div>
                    <p className="person-context">{m.context}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="team-subgroup">
            <h3 className="team-subgroup-title">
              <Mic2 size={18} aria-hidden="true" />
              <span>Visiting Guests, Speakers &amp; Judges</span>
            </h3>
            <div className="team-guests-grid">
              {guests.map((m) => (
                <article key={`${m.name}-${m.role}`} className="team-guest-card">
                  <div className="person-initials" aria-hidden="true">
                    {getInitials(m.name)}
                  </div>
                  <div>
                    <h4 className="person-name">{m.name}</h4>
                    <div className="person-role">{m.role}</div>
                    <p className="person-context">{m.context}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="note-banner team-archive-note" role="note">
            <FileQuestion size={18} aria-hidden="true" style={{ flexShrink: 0, marginTop: '0.1rem' }} />
            <span>
              <strong>Note on incomplete records:</strong> Missing member names, branch details,
              email addresses, and photographs are marked with placeholder cards and labels until
              updated committee records are published.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}

