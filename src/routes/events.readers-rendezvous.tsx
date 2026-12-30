import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, Clock3, MapPin, Quote, Sparkles, Users } from "lucide-react";
import {
  ScrollStack,
  ScrollStackItem,
} from "@/components/ocean/ScrollStack";
import { PixelCanvas } from "@/components/ocean/PixelCanvas";
import {
  rendezvousSessions,
  type RendezvousSession,
} from "@/data/readers-rendezvous";
import { useState } from "react";
import "@/styles/readers-rendezvous.css";

export const Route = createFileRoute("/events/readers-rendezvous")({
  head: () => ({
    meta: [
      { title: "Readers' Rendezvous — LitFest: Blue Pulse" },
      {
        name: "description",
        content:
          "Stories, perspectives and thoughtful conversations at Literati's Readers' Rendezvous.",
      },
    ],
  }),
  component: ReadersRendezvousPage,
});

const discoveryBooks = [
  {
    title: "The Book Thief",
    author: "Markus Zusak",
    accent: "cyan",
    coverSrc: "https://covers.openlibrary.org/b/id/11472796-L.jpg",
    fallbackCoverSrc:
      "https://thumb.wikimedia.org/wikipedia/en/thumb/8/8f/The_Book_Thief_by_Markus_Zusak_book_cover.jpg/250px-The_Book_Thief_by_Markus_Zusak_book_cover.jpg",
  },
  {
    title: "Meditations",
    author: "Marcus Aurelius",
    accent: "violet",
    coverSrc: "https://covers.openlibrary.org/b/id/8598311-L.jpg",
    fallbackCoverSrc:
      "https://upload.wikimedia.org/wikipedia/commons/3/32/Marcus_Aurelius_Meditations_English_edition.jpg",
  },
  {
    title: "The Kite Runner",
    author: "Khaled Hosseini",
    accent: "coral",
    coverSrc: "https://covers.openlibrary.org/b/id/12641921-L.jpg",
    fallbackCoverSrc: "https://covers.openlibrary.org/b/id/12641921-M.jpg",
  },
  {
    title: "The Vegetarian",
    author: "Han Kang",
    accent: "pearl",
    coverSrc: "https://covers.openlibrary.org/b/id/7412625-L.jpg",
    fallbackCoverSrc:
      "https://upload.wikimedia.org/wikipedia/commons/7/76/Han_Kang_Vegetarian_2015_title.jpg",
  },
  {
    title: "Sapiens",
    author: "Yuval Noah Harari",
    accent: "cyan",
    coverSrc: "https://covers.openlibrary.org/b/id/15253569-L.jpg",
    fallbackCoverSrc:
      "https://upload.wikimedia.org/wikipedia/commons/f/ff/Sapiens_-_A_Brief_History_of_Humankind.jpg",
  },
  {
    title: "Norwegian Wood",
    author: "Haruki Murakami",
    accent: "violet",
    coverSrc: "https://covers.openlibrary.org/b/id/14854435-M.jpg",
    fallbackCoverSrc:
      "https://upload.wikimedia.org/wikipedia/en/thumb/e/e0/Norwegian_Wood_%28novel%29_%28Book_Cover%29.jpeg/250px-Norwegian_Wood_%28novel%29_%28Book_Cover%29.jpeg",
  },
];

const PIXEL_CANVAS_COLORS = [
  "#ffffff",
  "#e0f2fe",
  "#67e8f9",
  "#22d3ee",
  "#14b8a6",
  "#0284c7",
];

function SessionCard({ session }: { session: RendezvousSession }) {
  return (
    <article
      className={`rr-session-card ${session.featured ? "rr-session-featured" : ""}`}
    >
      <div className="rr-session-heading">
        <div>
          <p className="rr-eyebrow">
            {session.featured ? "Highest participation" : "Session archive"}
          </p>
          <h3>
            Session {session.number}
            <span>{session.date}</span>
          </h3>
        </div>
        {session.featured && (
          <div className="rr-featured-mark" aria-label="Featured session">
            <Sparkles size={16} />
            Featured
          </div>
        )}
      </div>

      <div className="rr-session-layout">
        <aside className="rr-session-meta">
          <div>
            <Clock3 size={16} />
            <span>{session.time}</span>
          </div>
          <div>
            <MapPin size={16} />
            <span>{session.venue}</span>
          </div>
          {session.convenor && (
            <p>
              <strong>Convenor</strong>
              {session.convenor}
            </p>
          )}
          {session.coConvenor && (
            <p>
              <strong>Co-Convenor</strong>
              {session.coConvenor}
            </p>
          )}
          {session.chronicler && (
            <p>
              <strong>Chronicler</strong>
              {session.chronicler}
            </p>
          )}
          {session.photographer && (
            <p>
              <strong>Photographer</strong>
              {session.photographer}
            </p>
          )}
        </aside>

        <div className="rr-session-reads">
          <p className="rr-eyebrow">Featured reads</p>
          <div className="rr-read-grid">
            {session.reads.map((read) => (
              <div className="rr-read" key={`${read.title}-${read.author}`}>
                <span className="rr-read-mark" aria-hidden="true">
                  {read.type === "Poem" ? "“”" : "B"}
                </span>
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
              {session.highlights.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          )}

          {session.recommendations && (
            <details className="rr-recommendations">
              <summary>Additional recommendations</summary>
              <div>
                {session.recommendations.map((read) => (
                  <p key={read.title}>
                    <strong>{read.title}</strong> — {read.author}
                  </p>
                ))}
              </div>
            </details>
          )}
          {session.recommendationsNote && (
            <details className="rr-recommendations">
              <summary>Additional recommendations</summary>
              <p>{session.recommendationsNote}</p>
            </details>
          )}
        </div>
      </div>
    </article>
  );
}

function ReadersRendezvousPage() {
  const [hoveredBook, setHoveredBook] = useState<number | null>(null);
  const [failedCovers, setFailedCovers] = useState<Record<number, number>>({});

  return (
    <main className="rr-page">
      <section className="rr-hero">
        <PixelCanvas
          colors={PIXEL_CANVAS_COLORS}
          gap={18}
          speed={22}
          active
          className="opacity-25"
        />
        <div className="rr-hero-glow" />
        <div className="rr-hero-inner">
          <div className="rr-hero-copy">
            <p className="rr-kicker">
              <span />
              Literati · NIT Raipur
              <span />
            </p>
            <h1>
              Every Book Has a Story.
              <em>Every Reader Has a Perspective.</em>
            </h1>
            <p className="rr-hero-text">
              Readers' Rendezvous is where stories turn into conversations,
              perspectives meet, and every reader brings something new to the
              table. A book, a poem, an article, or simply an idea—there's always
              something worth sharing over a cup of chai.
            </p>
            <a className="rr-primary-button" href="#sessions">
              Explore the sessions
              <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className="rr-book-visual" aria-hidden="true">
            <div className="rr-orbit rr-orbit-one">Chapter</div>
            <div className="rr-orbit rr-orbit-two">Page</div>
            <div className="rr-open-book">
              <div className="rr-page rr-page-left">
                <span>Stories</span>
                <i />
                <i />
                <i />
              </div>
              <div className="rr-page rr-page-right">
                <span>Perspectives</span>
                <i />
                <i />
                <i />
              </div>
            </div>
            <div className="rr-chai-cup">
              <span />
            </div>
          </div>
        </div>
      </section>

      <section className="rr-about rr-section">
        <div className="rr-section-heading rr-about-heading">
          <p className="rr-kicker rr-kicker-left">The Gathering</p>
          <h2>One table. Many stories.</h2>
        </div>
        <div className="rr-about-grid">
          <blockquote>
            <Quote size={28} />
            <p>
              "A reader lives a thousand lives before he dies."
            </p>
          </blockquote>
          <div className="rr-about-copy">
            <p className="rr-dropcap">
              Readers' Rendezvous is an initiative of Literati—the Literary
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
              The conversation moves across young adult fiction, true crime,
              philosophy and more, in Hindi, English, Marathi, Telugu and other
              languages.
            </p>
          </div>
          <div className="rr-about-note">
            <BookOpen size={22} />
            <p>
              Each participant shares feelings, interpretations and takeaways.
              Questions open new perspectives on the same piece of literature.
            </p>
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
            {
              number: "01",
              title: "Bring Your Read",
              text: "Bring a book, poem, article or any piece of literature you want to share.",
            },
            {
              number: "02",
              title: "Share Your Perspective",
              text: "Talk about what you read, what you felt and what stayed with you.",
            },
            {
              number: "03",
              title: "Listen and Discover",
              text: "Explore different interpretations and discover new perspectives.",
            },
            {
              number: "04",
              title: "Enjoy the Conversation",
              text: "Connect with fellow readers through thoughtful discussions and chai.",
            },
          ].map((step) => (
            <article className="rr-step" key={step.number}>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="sessions" className="rr-sessions rr-section">
        <div className="rr-section-heading rr-sessions-heading">
          <p className="rr-kicker rr-kicker-left">Session archive</p>
          <h2>Stories discussed around the table</h2>
          <p>
            Scroll through selected gatherings. Each card holds the voices,
            reads and ideas shared that day.
          </p>
        </div>

        <ScrollStack>
          {rendezvousSessions.map((session) => (
            <ScrollStackItem key={session.number}>
              <SessionCard session={session} />
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </section>

      <section className="rr-discoveries rr-section relative overflow-hidden">
        <PixelCanvas
          colors={PIXEL_CANVAS_COLORS}
          gap={14}
          speed={20}
          active
          className="opacity-30"
        />
        <div className="relative z-10">
          <div className="rr-section-heading">
            <p className="rr-kicker rr-kicker-left">Literary discoveries</p>
            <h2>Books that found their way into the conversation</h2>
          </div>
          <div
            className="rr-book-grid"
            onMouseLeave={() => setHoveredBook(null)}
          >
            {discoveryBooks.map((book, index) => {
              const isBlurred = hoveredBook !== null && hoveredBook !== index;
              const isActive = hoveredBook === index;
              const stage = failedCovers[index] ?? 0;
              const imgSrc =
                stage === 0
                  ? book.coverSrc
                  : stage === 1
                    ? book.fallbackCoverSrc
                    : undefined;

              return (
                <article
                  className={`rr-book-card rr-book-${book.accent} ${isBlurred ? "is-blurred" : ""} ${isActive ? "is-active" : ""}`}
                  key={book.title}
                  onMouseEnter={() => setHoveredBook(index)}
                  onMouseLeave={() => setHoveredBook(null)}
                  onFocus={() => setHoveredBook(index)}
                  onBlur={() => setHoveredBook(null)}
                  tabIndex={0}
                >
                  {imgSrc && (
                    <img
                      src={imgSrc}
                      alt={`Book cover of ${book.title} by ${book.author}`}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="rr-book-cover-img"
                      onError={() =>
                        setFailedCovers((prev) => {
                          const s = prev[index] ?? 0;
                          if (s === 0 && book.fallbackCoverSrc)
                            return { ...prev, [index]: 1 };
                          return { ...prev, [index]: 2 };
                        })
                      }
                    />
                  )}
                  <div className="rr-book-cover-scrim" aria-hidden="true" />
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <p>Readers' Rendezvous</p>
                    <h3>{book.title}</h3>
                    <small>{book.author}</small>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="rr-languages rr-section">
        <div className="rr-language-copy">
          <p className="rr-kicker rr-kicker-left">Linguistic diversity</p>
          <h2>Beyond language barriers</h2>
          <p>
            Meaning finds many forms. Readers bring works across languages,
            carrying the texture of every tongue into one shared conversation.
          </p>
        </div>
        <div className="rr-language-list" aria-label="Languages represented">
          {["Hindi", "English", "Marathi", "Telugu"].map((language, index) => (
            <div key={language}>
              <span>0{index + 1}</span>
              <strong>{language}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="rr-closing">
        <div className="rr-closing-cup" aria-hidden="true">
          <div className="rr-cup-rim" />
          <div className="rr-cup-body"><span /></div>
          <div className="rr-cup-saucer" />
        </div>
        <div>
          <p className="rr-kicker">The next conversation</p>
          <h2>A Cup of Chai. A World of Stories.</h2>
          <p>
            Bring a story, share a thought, and leave with a perspective you
            didn't have before.
          </p>
          <a className="rr-primary-button" href="#sessions">
            <Users size={17} />
            Be Part of the Conversation
          </a>
        </div>
      </section>
    </main>
  );
}
