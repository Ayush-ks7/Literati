import type { PageRoute } from './Header';
import { CLUB_INFO } from '../data/literatiData';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const go = (e: React.MouseEvent<HTMLAnchorElement>, page: PageRoute) => {
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h2>Literati — NIT Raipur editing now</h2>
            <p style={{ fontSize: '0.9rem', color: '#cde3e3', maxWidth: '40ch' }}>
              {CLUB_INFO.tagline}. Building a campus culture rooted in expression, dialogue, literature,
              and critical thought.
            </p>
          </div>

          <div>
            <h2>Explore</h2>
            <ul className="footer-links">
              <li>
                <a href="#home" onClick={(e) => go(e, 'home')}>
                  Home
                </a>
              </li>
              <li>
                <a href="#events" onClick={(e) => go(e, 'events')}>
                  Events
                </a>
              </li>
              <li>
                <a href="#team" onClick={(e) => go(e, 'team')}>
                  Our Team
                </a>
              </li>
              <li>
                <a href="#hall-of-fame" onClick={(e) => go(e, 'hall-of-fame')}>
                  Hall of Fame
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2>Source Reports</h2>
            <ul className="footer-links" style={{ fontSize: '0.85rem', color: '#b7c4c4' }}>
              <li>Literati Report 2025-26.docx (Apr 2025 – Apr 2026)</li>
              <li>LITFEST 2.0 REPORT.docx (Mar 2026 – Apr 2027)</li>
              <li style={{ marginTop: '0.35rem', color: '#9ab0b0' }}>
                Unpublished details are transparently marked “Data unavailable”.
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© Literati — National Institute of Technology Raipur</span>
          <span>Frontend Archive · Compiled strictly from official club reports</span>
        </div>
      </div>
    </footer>
  );
}

