import { Link } from 'react-router-dom';
import { BookOpen, Clock3, MapPin, Quote, Sparkles, Users } from 'lucide-react';
import { ScrollStack, ScrollStackItem } from '../../components/ScrollStack';
import {
  FocusCards,
  GlitterWarp,
  PixelCanvas,
  type FocusBookCardItem,
} from '../../components/effects';
import { rendezvousSessions, type RendezvousSession } from '../../data/readersRendezvous';
import chaiImg from '../../assets/literati/chai.jpg';
import libraryImg from '../../assets/literati/library.jpg';
import './ReadersRendezvousPage.css';

const DISCOVERY_BOOKS: FocusBookCardItem[] = [
  {
    title: 'The Book Thief',
    author: 'Markus Zusak',
    coverSrc: 'https://covers.openlibrary.org/b/id/11472796-L.jpg',
    fallbackCoverSrc:
      'https://thumb.wikimedia.org/wikipedia/en/thumb/8/8f/The_Book_Thief_by_Markus_Zusak_book_cover.jpg/250px-The_Book_Thief_by_Markus_Zusak_book_cover.jpg',
  },
  {
    title: 'Meditations',
    author: 'Marcus Aurelius',
    coverSrc: 'https://covers.openlibrary.org/b/id/8598311-L.jpg',
    fallbackCoverSrc:
      'https://upload.wikimedia.org/wikipedia/commons/3/32/Marcus_Aurelius_Meditations_English_edition.jpg',
  },
  {
    title: 'The Kite Runner',
    author: 'Khaled Hosseini',
    coverSrc: 'https://covers.openlibrary.org/b/id/12641921-L.jpg',
    fallbackCoverSrc: 'https://covers.openlibrary.org/b/id/12641921-M.jpg',
  },
  {
    title: 'The Vegetarian',
    author: 'Han Kang',
    coverSrc: 'https://covers.openlibrary.org/b/id/7412625-L.jpg',
    fallbackCoverSrc:
      'https://upload.wikimedia.org/wikipedia/commons/7/76/Han_Kang_Vegetarian_2015_title.jpg',
  },
  {
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    coverSrc: 'https://covers.openlibrary.org/b/id/15253569-L.jpg',
    fallbackCoverSrc:
      'https://upload.wikimedia.org/wikipedia/commons/f/ff/Sapiens_-_A_Brief_History_of_Humankind.jpg',
  },
  {
    title: 'Norwegian Wood',
    author: 'Haruki Murakami',
    coverSrc: 'https://covers.openlibrary.org/b/id/14854435-M.jpg',
    fallbackCoverSrc:
      'https://upload.wikimedia.org/wikipedia/en/thumb/e/e0/Norwegian_Wood_%28novel%29_%28Book_Cover%29.jpeg/250px-Norwegian_Wood_%28novel%29_%28Book_Cover%29.jpeg',
  },
];

const PIXEL_CANVAS_COLORS = ['#ffffff', '#e4f7f6', '#8be9e2', '#30cbbb', '#178f83', '#0f8792'];

function SessionCard({ session }: { session: RendezvousSession }) {
  return (
    <article className={`rr-session-card ${session.featured ? 'rr-session-featured' : ''}`}>
      <header className="rr-session-heading">
        <div>
          <p className="rr-session-label">{session.featured ? 'Highest participation' : 'Session archive'}</p>
          <h3>Session {session.number}<span>{session.date}</span></h3>
        </div>
        {session.featured && <span className="rr-featured-mark"><Sparkles size={15} />Featured</span>}
      </header>

      <div className="rr-session-layout">
        <aside className="rr-session-meta">
          <div><Clock3 size={16} /><span>{session.time}</span></div>
          <div><MapPin size={16} /><span>{session.venue}</span></div>
          {session.convenor && <p><strong>Convenor</strong>{session.convenor}</p>}
          {session.coConvenor && <p><strong>Co-Convenor</strong>{session.coConvenor}</p>}
          {session.chronicler && <p><strong>Chronicler</strong>{session.chronicler}</p>}
          {session.photographer && <p><strong>Photographer</strong>{session.photographer}</p>}
        </aside>

        <div className="rr-session-reads">
          <p className="rr-session-label">Featured reads</p>
          <div className="rr-read-grid">
            {session.reads.map((read) => (
              <div className="rr-read" key={`${read.title}-${read.author}`} tabIndex={0}>
                <span className="rr-read-mark" aria-hidden="true">{read.kind === 'Poem' ? '“”' : 'B'}</span>
                <div>
                  <h4>{read.title}</h4>
                  <p>{read.author}</p>
                  {read.language && <small>{read.language}</small>}
                </div>
              </div>
            ))}
          </div>
          {session.highlights && (
            <div className="rr-highlights">
              <span>Also in conversation</span>
              {session.highlights.map((item) => <p key={item}>{item}</p>)}
            </div>
          )}
          {session.featured || session.number === 4 ? (
            <details className="rr-recommendations">
              <summary>Additional recommendations</summary>
              <p>No additional recommendations were listed in the session report.</p>
            </details>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function ReadersRendezvousPage() {
  return (
    <main className="rr-page">
      <section className="rr-hero">
        <PixelCanvas
          colors={PIXEL_CANVAS_COLORS}
          gap={18}
          speed={22}
          active
          style={{ opacity: 0.24 }}
        />
        <GlitterWarp
          className="rr-hero-glitter"
          layers={2}
          accentMix={0.5}
          sparkle={0.75}
          depthOfField={0.5}
          iridescence={0.18}
          spikes={0.55}
          streak={0.3}
          opacity={0.28}
          speed={0.18}
          clickFlash={false}
          baseColor="#f0fdfa"
          accentColor="#22d3ee"
          secondaryAccent="#14b8a6"
        />
        <div className="rr-hero-inner">
          <div className="rr-hero-copy">
            <p className="rr-kicker"><span />Literati · NIT Raipur<span /></p>
            <h1>Every Book Has a Story.<em>Every Reader Has a Perspective.</em></h1>
            <p className="rr-hero-text">
              Readers’ Rendezvous is where stories turn into conversations,
              perspectives meet, and every reader brings something new to the
              table. A book, a poem, an article, or simply an idea—there’s
              always something worth sharing over a cup of chai.
            </p>
            <a className="rr-primary-button" href="#sessions">Explore the sessions <span>↓</span></a>
          </div>
          <div className="rr-book-visual" aria-hidden="true">
            <div className="rr-open-book">
              <div className="rr-page rr-page-left"><strong>Stories</strong><i /><i /><i /></div>
              <div className="rr-page rr-page-right"><strong>Perspectives</strong><i /><i /><i /></div>
            </div>
            <div className="rr-chai-cup"><span /></div>
          </div>
        </div>
      </section>

      <section className="rr-section rr-about">
        <div className="rr-section-heading rr-about-heading">
          <p className="rr-kicker rr-kicker-left">The Gathering</p>
          <h2>One table. Many stories.</h2>
        </div>
        <div className="rr-about-grid">
          <blockquote>
            <Quote size={28} />
            <p>“A reader lives a thousand lives before he dies.”</p>
          </blockquote>
          <div className="rr-about-copy">
            <p className="rr-dropcap">
              Readers’ Rendezvous is an initiative of Literati—the Literary
              Committee of NIT Raipur. It cultivates a culture of reading and
              articulating thoughts among students.
            </p>
            <p>
              The gathering takes place once a month, generally on the second
              Saturday. Students from different semesters and branches discuss
              novels, poems, articles and everything they have been reading—
              over chai.
            </p>
            <p>
              Conversations span young adult fiction, true crime and more, in
              Hindi, English, Marathi, Telugu and other languages.
            </p>
          </div>
          <div className="rr-about-note">
            <BookOpen size={22} />
            <p>Each participant shares feelings, interpretations and takeaways. Questions open new perspectives on the same piece of literature.</p>
          </div>
        </div>
      </section>

      <section className="rr-how rr-section">
        <div className="rr-section-heading">
          <p className="rr-kicker rr-kicker-left">How it works</p>
          <h2>From a page to a conversation</h2>
        </div>
        <div className="rr-steps">
          {[
            ['01', 'Bring Your Read', 'Bring a book, poem, article or any piece of literature you want to share.'],
            ['02', 'Share Your Perspective', 'Talk about what you read, what you felt and what stayed with you.'],
            ['03', 'Listen and Discover', 'Explore different interpretations and discover new perspectives.'],
            ['04', 'Enjoy the Conversation', 'Connect with fellow readers through thoughtful discussions and chai.'],
          ].map(([number, title, text]) => (
            <article className="rr-step" key={number}>
              <span>{number}</span><h3>{title}</h3><p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="sessions" className="rr-section rr-sessions">
        <div className="rr-section-heading rr-sessions-heading">
          <p className="rr-kicker rr-kicker-left">Session archive</p>
          <h2>Stories discussed around the table</h2>
          <p>Scroll through selected gatherings. Each card holds the voices, reads and ideas shared that day.</p>
        </div>
        <ScrollStack
          className="rr-scroll-stack"
          useWindowScroll
          smoothScroll={false}
          itemDistance={100}
          itemStackDistance={26}
          stackPosition="14%"
          itemScale={0.045}
          baseScale={0.82}
          dimAmount={0.18}
          blurAmount={0}
          tiltAmount={2}
          rotationAmount={0.6}
          holdDistance={220}
        >
          {rendezvousSessions.map((session) => (
            <ScrollStackItem key={session.number} itemClassName="rr-scroll-stack-item">
              <SessionCard session={session} />
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </section>

      <section className="rr-section rr-discoveries">
        <PixelCanvas
          colors={PIXEL_CANVAS_COLORS}
          gap={14}
          speed={20}
          active
          style={{ opacity: 0.28 }}
        />
        <div className="rr-discoveries-inner">
          <div className="rr-section-heading">
            <p className="rr-kicker rr-kicker-left">Literary discoveries</p>
            <h2>Books that found their way into the conversation</h2>
          </div>
          <FocusCards cards={DISCOVERY_BOOKS} />
        </div>
      </section>

      <section className="rr-section rr-languages">
        <div className="rr-language-copy">
          <p className="rr-kicker rr-kicker-left">Linguistic diversity</p>
          <h2>Beyond language barriers</h2>
          <p>Meaning finds many forms. Readers bring works across languages, carrying the texture of every tongue into one shared conversation.</p>
        </div>
        <div className="rr-language-list">
          {['Hindi', 'English', 'Marathi', 'Telugu'].map((language, index) => (
            <div key={language}><span>0{index + 1}</span><strong>{language}</strong></div>
          ))}
        </div>
      </section>

      <section className="rr-closing">
        <img src={chaiImg} alt="" className="rr-closing-image" loading="lazy" decoding="async" />
        <div>
          <p className="rr-kicker rr-kicker-left">The next conversation</p>
          <h2>A Cup of Chai. A World of Stories.</h2>
          <p>Bring a story, share a thought, and leave with a perspective you didn’t have before.</p>
          <a className="rr-primary-button" href="#sessions"><Users size={17} />Be Part of the Conversation</a>
        </div>
      </section>
    </main>
  );
}

export function EventsPage() {
  return (
    <main className="rr-events-landing">
      <section className="rr-events-hero">
        <img src={libraryImg} alt="" decoding="async" />
        <div className="rr-events-overlay" />
        <PixelCanvas
          colors={PIXEL_CANVAS_COLORS}
          gap={18}
          speed={18}
          active
          style={{ opacity: 0.22 }}
        />
        <div>
          <p className="rr-kicker"><span />Literati · Events<span /></p>
          <h1>Where Ideas Meet in the Open</h1>
          <p>Explore Literati’s literary gathering, Readers’ Rendezvous.</p>
        </div>
      </section>
      <section className="rr-events-list">
        <Link className="rr-events-feature" to="/events/readers-rendezvous">
          <img src={chaiImg} alt="Chai and books at Readers' Rendezvous" loading="lazy" decoding="async" />
          <div>
            <p>Reading Room</p>
            <h2>Readers’ Rendezvous</h2>
            <span>Books, poems, perspectives and chai</span>
          </div>
          <b>Enter →</b>
        </Link>
      </section>
    </main>
  );
}
