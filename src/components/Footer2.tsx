// import { useState, type MouseEvent } from 'react';
// import { ArrowUp, ArrowUpRight, Info } from 'lucide-react';
// import type { PageRoute } from './Header';
// import type { EventCategory } from '../pages/EventsPage';
// import { CLUB_INFO } from '../data/literatiData';

// interface Footer2Props {
//   onNavigate: (page: PageRoute) => void;
//   onOpenEventsCategory?: (category: EventCategory) => void;
// }

// type UnavailableChannel = 'linkedin' | 'email';

// const EXPLORE_LINKS: { label: string; href: string; page: PageRoute }[] = [
//   { label: 'Home', href: '#home', page: 'home' },
//   { label: 'Events', href: '#events', page: 'events' },
//   { label: 'Our Team', href: '#team', page: 'team' },
//   { label: 'Hall of Fame', href: '#hall-of-fame', page: 'hall-of-fame' },
// ];

// const INITIATIVE_LINKS: { label: string; category: EventCategory; href: string }[] = [
//   { label: 'LITFEST 2.0 — Blue Pulse', category: 'litfest', href: '#events/litfest' },
//   { label: 'NITRRMUN 2.0', category: 'litfest', href: '#events/litfest' },
//   { label: 'Shilpi 10th Edition', category: 'litfest', href: '#events/litfest' },
//   { label: "Readers' Rendezvous", category: 'readers', href: '#events/readers' },
//   { label: 'Online Presence', category: 'online', href: '#events/online' },
//   { label: 'Mini Events', category: 'mini', href: '#events/mini' },
// ];

// const UNAVAILABLE_DETAILS: Record<
//   UnavailableChannel,
//   { label: string; note: string }
// > = {
//   linkedin: {
//     label: 'LinkedIn',
//     note: 'LinkedIn profile URL is not published in the official club reports (2025–2027). Data unavailable.',
//   },
//   email: {
//     label: 'Official Email',
//     note: 'Official contact email is not published in the official club reports (2025–2027). Data unavailable.',
//   },
// };

// const FOOTER2_STYLES = `
// .f2-footer {
//   background: #111515;
//   color: #e4e8e6;
//   border-block-start: 3px solid var(--teal, #0f5c5c);
//   font-family: var(--font-sans, system-ui, sans-serif);
//   overflow-x: clip;
// }

// /* Band A — Masthead & Editorial Pull Statement */
// .f2-masthead {
//   padding-block: clamp(2.5rem, 5vw, 4rem) clamp(2rem, 4vw, 3rem);
//   border-block-end: 1px solid rgb(247 244 236 / 0.16);
// }

// .f2-kicker {
//   display: flex;
//   flex-wrap: wrap;
//   align-items: center;
//   justify-content: space-between;
//   gap: 0.5rem 1.5rem;
//   font-size: 0.68rem;
//   font-weight: 600;
//   text-transform: uppercase;
//   letter-spacing: 0.18em;
//   color: #96a6a3;
//   margin-block-end: clamp(1rem, 2.2vw, 1.5rem);
// }

// .f2-kicker-accent {
//   color: #9fd0d0;
// }

// .f2-statement {
//   font-family: var(--font-display, Georgia, serif);
//   font-size: clamp(2.1rem, 5.2vw, 4.15rem);
//   font-weight: 600;
//   line-height: 1.04;
//   letter-spacing: -0.025em;
//   color: var(--ivory-card, #fdfbf6);
//   max-inline-size: 19ch;
//   margin: 0;
// }

// .f2-statement em {
//   font-style: italic;
//   font-weight: 400;
//   color: #b7dede;
// }

// /* Band B — Structured Navigation Grid */
// .f2-nav-grid {
//   display: grid;
//   grid-template-columns: 1fr;
//   gap: 0;
//   border-block-end: 1px solid rgb(247 244 236 / 0.16);
// }

// .f2-col {
//   padding-block: 1.75rem;
//   border-block-end: 1px solid rgb(247 244 236 / 0.12);
// }

// .f2-col:last-child {
//   border-block-end: 0;
// }

// @media (min-width: 640px) {
//   .f2-nav-grid {
//     grid-template-columns: repeat(2, minmax(0, 1fr));
//   }

//   .f2-col {
//     padding-block: 2.15rem;
//   }

//   .f2-col:nth-child(odd) {
//     padding-inline-end: 2rem;
//     border-inline-end: 1px solid rgb(247 244 236 / 0.12);
//   }

//   .f2-col:nth-child(even) {
//     padding-inline-start: 2rem;
//   }

//   .f2-col:nth-last-child(-n + 2) {
//     border-block-end: 0;
//   }
// }

// @media (min-width: 1024px) {
//   .f2-nav-grid {
//     grid-template-columns: 1.4fr 0.78fr 1.05fr 1.15fr;
//   }

//   .f2-col {
//     padding-block: 2.5rem;
//     padding-inline: 1.75rem;
//     border-block-end: 0;
//     border-inline-end: 1px solid rgb(247 244 236 / 0.12);
//   }

//   .f2-col:first-child {
//     padding-inline-start: 0;
//   }

//   .f2-col:last-child {
//     padding-inline-end: 0;
//     border-inline-end: 0;
//   }

//   .f2-col:nth-child(odd) {
//     padding-inline-end: 1.75rem;
//   }

//   .f2-col:nth-child(even) {
//     padding-inline-start: 1.75rem;
//   }
// }

// .f2-label {
//   font-family: var(--font-sans, system-ui, sans-serif);
//   font-size: 0.68rem;
//   font-weight: 700;
//   text-transform: uppercase;
//   letter-spacing: 0.18em;
//   color: #96a6a3;
//   margin: 0 0 1.1rem;
// }

// .f2-intro {
//   font-size: 0.92rem;
//   line-height: 1.65;
//   color: #c9d3d0;
//   max-inline-size: 38ch;
//   margin: 0 0 1.4rem;
// }

// .f2-archive {
//   padding-block-start: 1rem;
//   border-block-start: 1px solid rgb(247 244 236 / 0.12);
// }

// .f2-archive-list {
//   list-style: none;
//   margin: 0;
//   padding: 0;
//   display: grid;
//   gap: 0.45rem;
//   font-size: 0.8rem;
//   color: #a8b7b4;
// }

// .f2-archive-list strong {
//   color: var(--ivory-card, #fdfbf6);
//   font-weight: 500;
// }

// .f2-list {
//   list-style: none;
//   margin: 0;
//   padding: 0;
//   display: grid;
//   gap: 0.58rem;
// }

// .f2-link {
//   display: inline-flex;
//   align-items: center;
//   gap: 0.35rem;
//   font-size: 0.92rem;
//   font-weight: 500;
//   color: #dfe6e4;
//   text-decoration: none;
//   text-underline-offset: 0.28em;
//   text-decoration-thickness: 1px;
//   text-decoration-color: transparent;
//   transition: color 0.16s ease, text-decoration-color 0.16s ease;
// }

// .f2-link:hover {
//   color: var(--ivory-card, #fdfbf6);
//   text-decoration-color: #9fd0d0;
// }

// .f2-handle {
//   display: block;
//   font-size: 0.78rem;
//   color: #96a6a3;
//   margin-block-start: 0.15rem;
// }

// .f2-unavailable-btn {
//   display: flex;
//   flex-wrap: wrap;
//   align-items: center;
//   justify-content: space-between;
//   gap: 0.35rem 0.65rem;
//   inline-size: 100%;
//   background: transparent;
//   border: 0;
//   border-block-end: 1px dashed rgb(247 244 236 / 0.2);
//   padding: 0.35rem 0;
//   color: #c9d3d0;
//   font-family: inherit;
//   font-size: 0.9rem;
//   font-weight: 500;
//   text-align: start;
//   cursor: pointer;
//   transition: color 0.16s ease, border-color 0.16s ease;
// }

// .f2-unavailable-btn:hover,
// .f2-unavailable-btn[aria-expanded='true'] {
//   color: var(--ivory-card, #fdfbf6);
//   border-block-end-color: #9fd0d0;
// }

// .f2-unavailable-tag {
//   font-size: 0.66rem;
//   font-weight: 600;
//   text-transform: uppercase;
//   letter-spacing: 0.12em;
//   color: #9fd0d0;
// }

// .f2-unavailable-note {
//   display: flex;
//   align-items: flex-start;
//   gap: 0.45rem;
//   margin-block-start: 0.9rem;
//   padding: 0.7rem 0.85rem;
//   background: rgb(15 92 92 / 0.18);
//   border-inline-start: 2px solid #9fd0d0;
//   font-size: 0.79rem;
//   line-height: 1.5;
//   color: #d6e4e4;
// }

// .f2-unavailable-note svg {
//   flex-shrink: 0;
//   margin-block-start: 0.15rem;
//   color: #9fd0d0;
// }

// .f2-campus {
//   margin-block-start: 1.15rem;
//   padding-block-start: 0.85rem;
//   border-block-start: 1px solid rgb(247 244 236 / 0.12);
//   font-size: 0.79rem;
//   line-height: 1.55;
//   color: #96a6a3;
// }

// /* Band C — Monumental Editorial Wordmark */
// .f2-wordmark-band {
//   padding-block: clamp(1.35rem, 3.6vw, 2.75rem) clamp(1rem, 2.6vw, 2rem);
//   border-block-end: 1px solid rgb(247 244 236 / 0.16);
//   text-align: center;
// }

// .f2-wordmark {
//   display: block;
//   margin: 0;
//   font-family: var(--font-display, Georgia, serif);
//   font-size: clamp(3rem, 14.2vw, 12.8rem);
//   font-weight: 700;
//   line-height: 0.84;
//   letter-spacing: 0.06em;
//   text-transform: uppercase;
//   color: var(--ivory-card, #fdfbf6);
//   user-select: none;
//   white-space: nowrap;
// }

// .f2-wordmark-sub {
//   display: flex;
//   flex-wrap: wrap;
//   justify-content: center;
//   gap: 0.4rem 1.25rem;
//   margin-block-start: 0.9rem;
//   font-size: 0.68rem;
//   font-weight: 600;
//   text-transform: uppercase;
//   letter-spacing: 0.2em;
//   color: #96a6a3;
// }

// /* Band D — Colophon Bottom Bar */
// .f2-colophon {
//   display: flex;
//   flex-wrap: wrap;
//   align-items: center;
//   justify-content: space-between;
//   gap: 0.85rem 1.5rem;
//   padding-block: 1.25rem 1.65rem;
//   font-size: 0.76rem;
//   color: #96a6a3;
// }

// .f2-colophon-meta {
//   display: flex;
//   flex-wrap: wrap;
//   gap: 0.35rem 1.25rem;
// }

// .f2-back-top {
//   display: inline-flex;
//   align-items: center;
//   gap: 0.4rem;
//   background: transparent;
//   border: 0;
//   border-block-end: 1px solid rgb(247 244 236 / 0.35);
//   padding: 0.2rem 0;
//   font-size: 0.72rem;
//   font-weight: 700;
//   text-transform: uppercase;
//   letter-spacing: 0.16em;
//   color: var(--ivory-card, #fdfbf6);
//   cursor: pointer;
//   transition: color 0.16s ease, border-color 0.16s ease;
// }

// .f2-back-top:hover {
//   color: #9fd0d0;
//   border-block-end-color: #9fd0d0;
// }

// .f2-footer :where(a, button):focus-visible {
//   outline: 2px solid #9fd0d0;
//   outline-offset: 3px;
// }

// @media (forced-colors: active) {
//   .f2-unavailable-btn,
//   .f2-back-top,
//   .f2-unavailable-note {
//     border: 1px solid CanvasText;
//   }
// }

// @media (prefers-reduced-motion: reduce) {
//   .f2-link,
//   .f2-unavailable-btn,
//   .f2-back-top {
//     transition: none;
//   }
// }
// `;

// export function Footer2({ onNavigate, onOpenEventsCategory }: Footer2Props) {
//   const [openNotice, setOpenNotice] = useState<UnavailableChannel | null>(null);

//   const goPage = (e: MouseEvent<HTMLAnchorElement>, page: PageRoute) => {
//     e.preventDefault();
//     onNavigate(page);
//   };

//   const goCategory = (e: MouseEvent<HTMLAnchorElement>, category: EventCategory) => {
//     e.preventDefault();
//     if (onOpenEventsCategory) {
//       onOpenEventsCategory(category);
//       return;
//     }
//     window.history.replaceState(null, '', `#events/${category}`);
//     onNavigate('events');
//   };

//   const toggleNotice = (channel: UnavailableChannel) => {
//     setOpenNotice((current) => (current === channel ? null : channel));
//   };

//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   return (
//     <footer className="f2-footer" aria-label="Site footer">
//       <style>{FOOTER2_STYLES}</style>

//       <div className="container">
//         {/* A. Editorial Masthead & Pull Statement */}
//         <div className="f2-masthead">
//           <div className="f2-kicker">
//             <span>NIT Raipur · The Official Literary Committee</span>
//             <span className="f2-kicker-accent">Vol. 2026–2027</span>
//           </div>

//           <p className="f2-statement">
//             Words, spoken or written — <em>built to question,</em> not just decorate.
//           </p>
//         </div>

//         {/* B. Structured Editorial Navigation Grid */}
//         <div className="f2-nav-grid">
//           {/* Column 1: About & Report Archive */}
//           <div className="f2-col">
//             <h2 className="f2-label">About the Committee</h2>
//             <p className="f2-intro">
//               {CLUB_INFO.tagline}. A campus platform uniting literature, debate, dialogue, design,
//               and our annual magazine <em>Shilpi</em>.
//             </p>

//             <div className="f2-archive">
//               <h3 className="f2-label" style={{ marginBlockEnd: '0.65rem' }}>
//                 Source Reports
//               </h3>
//               <ul className="f2-archive-list">
//                 {[...CLUB_INFO.sourceReports].reverse().map((report) => (
//                   <li key={report.file}>
//                     <strong>{report.file}</strong> — {report.label.replace('Annual Report | ', '')}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>

//           {/* Column 2: Explore */}
//           <nav className="f2-col" aria-label="Explore">
//             <h2 className="f2-label">Explore</h2>
//             <ul className="f2-list">
//               {EXPLORE_LINKS.map((item) => (
//                 <li key={item.page}>
//                   <a
//                     href={item.href}
//                     className="f2-link"
//                     onClick={(e) => goPage(e, item.page)}
//                   >
//                     {item.label}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </nav>

//           {/* Column 3: Key Initiatives */}
//           <nav className="f2-col" aria-label="Key initiatives">
//             <h2 className="f2-label">Key Initiatives</h2>
//             <ul className="f2-list">
//               {INITIATIVE_LINKS.map((item) => (
//                 <li key={item.label}>
//                   <a
//                     href={item.href}
//                     className="f2-link"
//                     onClick={(e) => goCategory(e, item.category)}
//                   >
//                     {item.label}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </nav>

//           {/* Column 4: Connect (Verified + Clickable Data Unavailable Buttons) */}
//           <div className="f2-col">
//             <h2 className="f2-label">Connect</h2>
//             <ul className="f2-list">
//               <li>
//                 <a
//                   href="https://www.instagram.com/literary.nitrr/"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="f2-link"
//                 >
//                   <span>Instagram</span>
//                   <ArrowUpRight size={14} aria-hidden="true" />
//                 </a>
//                 <span className="f2-handle">@literary.nitrr</span>
//               </li>

//               <li>
//                 <a
//                   href="https://linktr.ee/literati.nitrr"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="f2-link"
//                 >
//                   <span>Linktree</span>
//                   <ArrowUpRight size={14} aria-hidden="true" />
//                 </a>
//                 <span className="f2-handle">linktr.ee/literati.nitrr</span>
//               </li>

//               <li>
//                 <button
//                   type="button"
//                   className="f2-unavailable-btn"
//                   aria-expanded={openNotice === 'linkedin'}
//                   aria-controls="f2-connect-notice"
//                   onClick={() => toggleNotice('linkedin')}
//                 >
//                   {/* <span>LinkedIn</span>
//                   <span className="f2-unavailable-tag">Data unavailable</span> */}
//                 </button>
//               </li>

//               <li>
//                 <button
//                   type="button"
//                   className="f2-unavailable-btn"
//                   aria-expanded={openNotice === 'email'}
//                   aria-controls="f2-connect-notice"
//                   onClick={() => toggleNotice('email')}
//                 >
//                   {/* <span>Official Email</span>
//                   <span className="f2-unavailable-tag">Data unavailable</span> */}
//                 </button>
//               </li>
//             </ul>

//             {openNotice && (
//               <div
//                 id="f2-connect-notice"
//                 className="f2-unavailable-note"
//                 role="status"
//                 aria-live="polite"
//               >
//                 <Info size={14} aria-hidden="true" />
//                 <span>{UNAVAILABLE_DETAILS[openNotice].note}</span>
//               </div>
//             )}

//             <p className="f2-campus">
//               {CLUB_INFO.institute}
//               <br />
//               Pi Chai · Hira Hall · Hira Auditorium
//             </p>
//           </div>
//         </div>

//         {/* C. Monumental Editorial Wordmark */}
//         <div className="f2-wordmark-band" aria-hidden="true">
//           <span className="f2-wordmark">{CLUB_INFO.name}</span>
//           <div className="f2-wordmark-sub">
//             <span>Reading</span>
//             <span>·</span>
//             <span>Writing</span>
//             <span>·</span>
//             <span>Debate</span>
//             {/* <span>·</span>
//             <span>Shilpi</span> */}
//             {/* <span>·</span>
//             <span>Raipur</span> */}
//           </div>
//         </div>

//         {/* D. Bottom Colophon Bar */}
//         <div className="f2-colophon">
//           <div className="f2-colophon-meta">
//             <span>© 2026–2027 {CLUB_INFO.name} — {CLUB_INFO.institute}</span>
//             {/* <span>Compiled strictly from official club reports</span> */}
//           </div>

//           <button type="button" className="f2-back-top" onClick={scrollToTop}>
//             <ArrowUp size={13} aria-hidden="true" />
//             <span>Back to top</span>
//           </button>
//         </div>
//       </div>
//     </footer>
//   );
// }
import type { MouseEvent } from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import type { PageRoute } from './Header';
import type { EventCategory } from '../pages/EventsPage';
import { CLUB_INFO } from '../data/literatiData';

interface Footer2Props {
  onNavigate: (page: PageRoute) => void;
  onOpenEventsCategory?: (category: EventCategory) => void;
}

// Add the official address here; the email link appears once this is filled.
const OFFICIAL_EMAIL: string = '';

const MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=National+Institute+of+Technology+Raipur';

const EXPLORE_LINKS: { label: string; page: PageRoute }[] = [
  { label: 'Home', page: 'home' },
  { label: 'Events', page: 'events' },
  { label: 'Our Team', page: 'team' },
  { label: 'Hall of Fame', page: 'hall-of-fame' },
];

const INITIATIVE_LINKS: { label: string; category: EventCategory }[] = [
  { label: 'LITFEST 2.0: Blue Pulse', category: 'litfest' },
  { label: 'NITRRMUN 2.0', category: 'litfest' },
  { label: 'Shilpi 10th Edition', category: 'litfest' },
  { label: "Readers' Rendezvous", category: 'readers' },
  { label: 'Mini Events', category: 'mini' },
];

const SOCIAL_LINKS = [
  { label: 'Instagram', handle: '@literary.nitrr', href: 'https://www.instagram.com/literary.nitrr/' },
  { label: 'Linktree', handle: 'linktr.ee/literati.nitrr', href: 'https://linktr.ee/literati.nitrr' },
];

const FOOTER2_STYLES = `
.f2-footer {
  background: #111515;
  color: #dfe6e4;
  border-block-start: 3px solid var(--teal, #0f5c5c);
  font-family: var(--font-sans, system-ui, sans-serif);
  overflow-x: clip;
}
.f2-statement {
  margin: 0;
  max-inline-size: 24ch;
  font-family: var(--font-display, Georgia, serif);
  font-size: clamp(2rem, 4.2vw, 3.25rem);
  font-weight: 600;
  line-height: 1.2;
  color: var(--ivory-card, #fdfbf6);
}
.f2-statement em { font-weight: 400; color: #b7dede; }
.f2-top {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 2rem;
  padding-block: 3rem 2.5rem;
  text-align: center;
}
.f2-books {
  inline-size: min(100%, 13rem);
  fill: none;
  stroke: #c9a24b;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.f2-books:last-child { justify-self: end; }
@media (max-width: 767px) {
  .f2-top { grid-template-columns: 1fr 1fr; gap: 1.25rem; }
  .f2-statement { grid-column: 1 / -1; grid-row: 2; }
  .f2-books { inline-size: min(100%, 8rem); }
}
.f2-nav-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  padding-block: 2.25rem;
  border-block: 1px solid rgb(247 244 236 / 0.16);
}
@media (min-width: 640px) {
  .f2-nav-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (min-width: 1024px) {
  .f2-nav-grid { grid-template-columns: 1.4fr 0.8fr 1.1fr 1.1fr; }
}
.f2-label {
  margin: 0 0 0.75rem;
  font-family: inherit;
  font-size: 0.95rem;
  font-weight: 700;
  color: #9fd0d0;
}
.f2-label + .f2-label, .f2-sub { margin-block-start: 1.25rem; }
.f2-text {
  margin: 0;
  max-inline-size: 38ch;
  font-size: 0.92rem;
  line-height: 1.65;
  color: #c9d3d0;
}
.f2-list { list-style: none; margin: 0; padding: 0; }
.f2-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  min-block-size: 2.25rem;
  font-size: 0.92rem;
  font-weight: 500;
  color: #dfe6e4;
  text-decoration: underline transparent;
  text-underline-offset: 0.28em;
  transition: color 0.16s ease, text-decoration-color 0.16s ease;
}
.f2-link:hover { color: #fdfbf6; text-decoration-color: #9fd0d0; }
.f2-handle { font-size: 0.78rem; font-weight: 400; color: #a8b7b4; }
.f2-wordmark-band {
  padding-block: 2rem 1.5rem;
  border-block-end: 1px solid rgb(247 244 236 / 0.16);
  text-align: center;
}
.f2-wordmark {
  display: block;
  font-family: var(--font-display, Georgia, serif);
  font-size: clamp(2.75rem, 12vw, 9rem);
  font-weight: 700;
  line-height: 0.9;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  white-space: nowrap;
  user-select: none;
  color: var(--ivory-card, #fdfbf6);
}
.f2-wordmark-sub { margin-block-start: 0.75rem; font-size: 0.85rem; color: #a8b7b4; }
.f2-colophon {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem 1.5rem;
  padding-block: 1rem 1.25rem;
  font-size: 0.8rem;
  color: #a8b7b4;
}
.f2-back-top {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-block-size: 2.75rem;
  background: transparent;
  border: 0;
  padding: 0;
  font-family: inherit;
  font-size: 0.85rem;
  font-weight: 600;
  color: #fdfbf6;
  cursor: pointer;
}
.f2-back-top:hover { color: #9fd0d0; }
.f2-footer :where(a, button):focus-visible {
  outline: 2px solid #9fd0d0;
  outline-offset: 3px;
}
@media (prefers-reduced-motion: reduce) {
  .f2-link { transition: none; }
}
`;

export function Footer2({ onNavigate, onOpenEventsCategory }: Footer2Props) {
  const goPage = (e: MouseEvent<HTMLAnchorElement>, page: PageRoute) => {
    e.preventDefault();
    onNavigate(page);
  };

  const goCategory = (e: MouseEvent<HTMLAnchorElement>, category: EventCategory) => {
    e.preventDefault();
    if (onOpenEventsCategory) {
      onOpenEventsCategory(category);
      return;
    }
    window.history.replaceState(null, '', `#events/${category}`);
    onNavigate('events');
  };

  const scrollToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <footer className="f2-footer" aria-label="Site footer">
      <style>{FOOTER2_STYLES}</style>

      <div className="container">
        <div className="f2-top">
          {/* Left: stack of books */}
          <svg className="f2-books" viewBox="0 0 200 160" aria-hidden="true">
            <path d="M20 122h150v24H20zM36 122v24M48 122v24" />
            <path d="M34 98h140v24H34zM150 98v24M160 98v24" />
            <path d="M26 76h132v22H26zM44 76v22M56 87h70" />
            <path d="M62 74 50 16l20-4 12 58zM53 28l20-4" />
            <path d="M86 76V22h18v54M86 34h18M86 64h18" />
            <path d="M10 146h180" />
          </svg>

          <p className="f2-statement">
            Words, spoken or written  <em>built to question,</em> not just decorate.
          </p>

          {/* Right: open book */}
          <svg className="f2-books" viewBox="0 0 200 160" aria-hidden="true">
            <path d="M100 50C78 34 46 32 18 40v88c28-8 60-6 82 10 22-16 54-18 82-10V40c-28-8-60-6-82 10zM100 50v88" />
            <path d="M18 50H8v90c34-8 66-6 92 6 26-12 58-14 92-6V50h-10" />
            <path d="M34 60c18-3 36-1 50 7M34 78c18-3 36-1 50 7M34 96c18-3 36-1 50 7" />
            <path d="M116 67c14-8 32-10 50-7M116 85c14-8 32-10 50-7M116 103c14-8 32-10 50-7" />
            <path d="M100 26V10M82 30 72 18M118 30l10-12" />
          </svg>
        </div>

        <div className="f2-nav-grid">
          <div>
            <h2 className="f2-label">About the Committee</h2>
            <p className="f2-text">
              {CLUB_INFO.tagline}. A campus platform uniting literature, debate, dialogue, design,
              and our annual magazine <em>Shilpi</em>.
            </p>
          </div>

          <nav aria-label="Explore">
            <h2 className="f2-label">Explore</h2>
            <ul className="f2-list">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.page}>
                  <a href={`#${item.page}`} className="f2-link" onClick={(e) => goPage(e, item.page)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Initiatives">
            <h2 className="f2-label">Initiatives</h2>
            <ul className="f2-list">
              {INITIATIVE_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={`#events/${item.category}`}
                    className="f2-link"
                    onClick={(e) => goCategory(e, item.category)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="f2-label">Contact</h2>
            <ul className="f2-list">
              {OFFICIAL_EMAIL && (
                <li>
                  <a href={`mailto:${OFFICIAL_EMAIL}`} className="f2-link">
                    {OFFICIAL_EMAIL}
                  </a>
                </li>
              )}
              {SOCIAL_LINKS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="f2-link">
                    {item.label}
                    <span className="f2-handle">{item.handle}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>

            <h2 className="f2-label f2-sub">Venues</h2>
            <p className="f2-text">Pi Chai · Hira Hall · Hira Auditorium</p>
            <a href={MAP_URL} target="_blank" rel="noopener noreferrer" className="f2-link">
              View NIT Raipur on map
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="f2-wordmark-band" aria-hidden="true">
          <span className="f2-wordmark">{CLUB_INFO.name}</span>
          <div className="f2-wordmark-sub">Reading · Writing · Debate</div>
        </div>

        <div className="f2-colophon">
          <span>
            © 2026 {CLUB_INFO.name}, {CLUB_INFO.institute}
          </span>
          <button type="button" className="f2-back-top" onClick={scrollToTop}>
            <ArrowUp size={14} aria-hidden="true" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
