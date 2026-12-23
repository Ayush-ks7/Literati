import { Calendar, Clock, MapPin, Scale, Users } from 'lucide-react';

const committees = [
  {
    code: 'UNHRC',
    name: 'United Nations Human Rights Council',
    agenda: 'Protecting human rights, urgent humanitarian crises and civil liberties.',
    image: '/images/unhrc-logo.jpg',
  },
  {
    code: 'UNSC',
    name: 'United Nations Security Council',
    agenda: 'International peace and security, armed conflicts, peacekeeping and sanctions.',
    image: '/images/unsc-logo.jpg',
  },
  {
    code: 'AIPPM',
    name: 'All India Political Parties Meet',
    agenda: 'A parliamentary simulation on legislative governance and constitutional policy reform.',
    image: '/images/aippm-logo.jpg',
  },
];

export function MunPage() {
  return (
    <div className="mun-page">
      <section className="mun-hero">
        <div className="container mun-hero-inner">
          <div className="mun-emblem" aria-label="MUN logo">
            <span>MUN</span>
          </div>
          <div>
            <span className="eyebrow eyebrow-light">Literati presents</span>
            <h1>NITRRMUN 2026–27</h1>
            <p>
              The Model United Nations at NIT Raipur. This year&apos;s theme is <strong>Blue Pulse</strong>:
              marine life conservation, fragile aquatic ecosystems and ocean governance.
            </p>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="mun-intro">
            <div>
              <span className="eyebrow">Diplomacy in practice</span>
              <h2 className="section-title">What is MUN?</h2>
              <p className="section-desc">
                A Model United Nations is a simulation of international diplomacy. Delegates represent a
                portfolio, research global issues, debate them and negotiate towards decisions by consensus.
                It builds diplomacy, research, critical thinking, public speaking and problem-solving skills.
              </p>
            </div>
            <article className="mun-theme-card">
              <Scale size={28} aria-hidden="true" />
              <h3>Blue Pulse</h3>
              <p>
                Marine life conservation, fragile aquatic ecosystems and environmental responsibility. Delegates
                confront pressing ocean crises with bold, sustainable solutions and champion ocean governance
                and stewardship of our shared planet.
              </p>
            </article>
          </div>

          <div className="section-header" style={{ marginTop: '3.5rem' }}>
            <span className="eyebrow">Conference Committees</span>
            <h2 className="section-title">Three Forums. Three Real-World Agendas.</h2>
          </div>

          <div className="committee-grid">
            {committees.map((committee) => (
              <article className="committee-card mun-committee-card" key={committee.code}>
                <img src={committee.image} alt="" loading="lazy" />
                <div>
                  <span className="badge">{committee.code}</span>
                  <h3>{committee.name}</h3>
                  <p>{committee.agenda}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mun-resources">
            <article>
              <h3>Delegate Resources</h3>
              <h4>Committee background guides</h4>
              <p>Review your committee&apos;s mandate, agenda and procedural framework before beginning research.</p>
              <h4>Rules of procedure</h4>
              <p>These cover debate, motions, points and voting; they will be published once available.</p>
            </article>
            <article>
              <h3>Code of Conduct</h3>
              <p>
                Every participant is expected to demonstrate respect, integrity, inclusivity and responsible
                representation throughout the conference.
              </p>
              <h4>Awards and recognition</h4>
              <p>Recognition principles and confirmed assessment criteria will be communicated to delegates.</p>
            </article>
          </div>

          <div className="section-header" style={{ marginTop: '3.5rem' }}>
            <span className="eyebrow">Conference Programme</span>
            <h2 className="section-title">From Opening to Closing Ceremony</h2>
          </div>
          <ol className="mun-programme">
            {['Opening ceremony', 'Session 1', 'Lunch', 'Session 2', 'Break', 'Session 3', 'Closing ceremony'].map(
              (item) => (
                <li key={item}>{item}</li>
              ),
            )}
          </ol>

          <div className="mun-recap">
            <div className="section-header">
              <span className="eyebrow">Last Time · LITFEST 2026</span>
              <h2 className="section-title">MUN 2026 at a Glance</h2>
              <p className="section-desc">
                A platform for diplomacy, debate and intellectual engagement, where delegates represented countries
                or political portfolios on global and national issues.
              </p>
            </div>
            <div className="mun-facts">
              <div><Calendar size={22} aria-hidden="true" /><b>6 February 2026</b></div>
              <div><Clock size={22} aria-hidden="true" /><b>9:30 AM–6:30 PM</b></div>
              <div><MapPin size={22} aria-hidden="true" /><b>Architecture Department</b></div>
              <div><Users size={22} aria-hidden="true" /><b>3+ schools &amp; several colleges</b></div>
            </div>
            <div className="mun-recap-grid">
              <article>
                <h3>Committees and agendas</h3>
                <dl>
                  <div><dt>UNHRC</dt><dd>Racial, religious and ethnic discrimination, with emphasis on minority rights.</dd></div>
                  <div><dt>Lok Sabha Simulation</dt><dd>Countering terrorism and legislative measures on anti-state activities.</dd></div>
                </dl>
              </article>
              <article>
                <h3>How delegates worked</h3>
                <ul className="detail-list">
                  <li>Moderated and unmoderated caucuses</li>
                  <li>Presenting arguments</li>
                  <li>Negotiating positions</li>
                  <li>Drafting resolutions together</li>
                </ul>
              </article>
              <article>
                <h3>What students gained</h3>
                <ul className="detail-list">
                  <li>Diplomacy, negotiation and policy understanding</li>
                  <li>Public speaking, research and structured argument</li>
                  <li>Confidence on real-world global and political issues</li>
                  <li>Networking across institutions and engagement beyond academics</li>
                </ul>
              </article>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}