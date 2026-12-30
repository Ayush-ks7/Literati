import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Coffee,
  Feather,
  Globe,
  Mic,
  Sparkles as SparklesIcon,
  X,
} from 'lucide-react';

import libraryImg from '../../../assets/literati/library.jpg';
import chaiImg from '../../../assets/literati/chai.jpg';
import poetryInkImg from '../../../assets/literati/poetry-ink.jpg';
import universeArchImg from '../../../assets/literati/universe-arch.jpg';
import stagePoetryImg from '../../../assets/literati/stage-poetry.jpg';

import {
  buildUniversePanels,
  buildInitiatives,
  buildExperienceGallery,
  buildFeaturedMoments,
  READING_ROOM_PROMPTS,
  type InitiativeItem,
} from './literatiData';
import { HorizontalScrollSection } from './HorizontalScrollSection';
import { BookFallback } from './BookFallback';
import { LiteratiClosingBook } from './LiteratiClosingBook';
import './LiteratiHome.css';

gsap.registerPlugin(ScrollTrigger);

// Lazy-load the heavy React Three Fiber 3D hero scene so initial paint stays instant
const LazyFloatingBookScene = lazy(() =>
  import('./FloatingBookScene').then((mod) => ({ default: mod.FloatingBookScene }))
);

interface LiteratiHomeProps {
  onOpenEventsModal?: () => void;
  onNavigateTimeline?: () => void;
  onNavigateAbout?: () => void;
  onRegisterClick?: () => void;
}

const INITIATIVE_ICONS: Record<string, React.ReactNode> = {
  events: <Mic size={18} />,
  'mini-events': <SparklesIcon size={18} />,
  litfest: <BookOpen size={18} />,
  mun: <Globe size={18} />,
  shilpi: <Feather size={18} />,
  'readers-rendezvous': <Coffee size={18} />,
};

/* ============================================================================
   3D Tilt Preview Card for Initiatives
   ============================================================================ */

interface InitiativeCardProps {
  item: InitiativeItem;
  onAction: (item: InitiativeItem) => void;
}

const InitiativeCard: React.FC<InitiativeCardProps> = ({ item, onAction }) => {
  const cardRef = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--tilt-x', `${(-py * 9).toFixed(2)}deg`);
    el.style.setProperty('--tilt-y', `${(px * 11).toFixed(2)}deg`);
    el.style.setProperty('--spot-x', `${((px + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty('--spot-y', `${((py + 0.5) * 100).toFixed(1)}%`);
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <button
      type="button"
      ref={cardRef}
      className={`lh-initiative-card lh-init-${item.id}`}
      style={
        {
          '--card-accent': item.accentColor,
          '--card-tint': item.secondaryTint,
        } as React.CSSProperties
      }
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onAction(item)}
    >
      <div className="lh-init-media">
        <img src={item.image} alt={`${item.title} literary illustration`} loading="lazy" />
        <div className="lh-init-scrim" />
        <div className="lh-init-spotlight" aria-hidden="true" />
      </div>

      <div className="lh-init-top">
        <span className="lh-init-index">{item.index}</span>
        <span className="lh-init-tag">{item.tag}</span>
      </div>

      <div className="lh-init-body">
        <span className="lh-init-icon" aria-hidden="true">
          {INITIATIVE_ICONS[item.id]}
        </span>
        <h3 className="lh-init-title">{item.title}</h3>
        <p className="lh-init-subtitle">{item.subtitle}</p>
        <p className="lh-init-desc">{item.description}</p>
        <span className="lh-init-cta">
          <span>{item.ctaLabel}</span>
          {item.action === 'mun' ? <ArrowUpRight size={15} /> : <ArrowRight size={15} />}
        </span>
      </div>
    </button>
  );
};

/* ============================================================================
   Main Literati Home Experience
   ============================================================================ */

export const LiteratiHome: React.FC<LiteratiHomeProps> = ({
  onOpenEventsModal,
  onNavigateTimeline,
  onNavigateAbout,
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [readingRoomOpen, setReadingRoomOpen] = useState(false);
  const [previewInfo, setPreviewInfo] = useState<InitiativeItem | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const assets = useMemo(
    () => ({
      library: libraryImg,
      chai: chaiImg,
      poetryInk: poetryInkImg,
      universeArch: universeArchImg,
      stagePoetry: stagePoetryImg,
      diplomacyDesk: libraryImg,
    }),
    []
  );

  const universePanels = useMemo(() => buildUniversePanels(assets), [assets]);
  const initiatives = useMemo(() => buildInitiatives(assets), [assets]);
  const experiences = useMemo(() => buildExperienceGallery(assets), [assets]);
  const moments = useMemo(() => buildFeaturedMoments(assets), [assets]);

  // Subtle vertical reveal animations scoped to the home scroll container
  useEffect(() => {
    if (reducedMotion) return undefined;
    const scroller = document.querySelector(
      '.litfest-z-slide[data-slide-index="0"] .scrollable-content'
    ) as HTMLElement | null;
    if (!scroller || !rootRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.lh-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              scroller,
              start: 'top 84%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Smooth scroll inside slide 0
  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    const scroller = document.querySelector(
      '.litfest-z-slide[data-slide-index="0"] .scrollable-content'
    ) as HTMLElement | null;
    if (target && scroller) {
      const targetRect = target.getBoundingClientRect();
      const scrollerRect = scroller.getBoundingClientRect();
      const nextTop = targetRect.top - scrollerRect.top + scroller.scrollTop;
      scroller.scrollTo({
        top: Math.max(0, nextTop - 8),
        behavior: 'smooth',
      });
    } else if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleInitiativeAction = (item: InitiativeItem) => {
    if (item.action === 'shilpi') {
      navigate('/shilpi');
      return;
    }
    if (item.action === 'events') {
      if (onOpenEventsModal) {
        onOpenEventsModal();
      } else {
        setPreviewInfo(item);
      }
      return;
    }
    if (item.action === 'timeline') {
      if (onNavigateTimeline) {
        onNavigateTimeline();
      } else {
        setPreviewInfo(item);
      }
      return;
    }
    if (item.action === 'rendezvous') {
      scrollToSection('readers-rendezvous');
      return;
    }
    if (item.action === 'mun' && item.externalUrl) {
      window.open(item.externalUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setPreviewInfo(item);
  };

  return (
    <div
      ref={rootRef}
      className="literati-home-root"
      aria-label="Literati Literary Committee — The Literary Universe"
    >
      {/* Subtle parchment film grain overlay */}
      <div className="lh-grain-overlay" aria-hidden="true" />

      {/* ==================================================================
          1. HERO SECTION — Floating 3D Open Book
          ================================================================== */}
      <section id="literati-hero" className="lh-hero" aria-label="Literati Hero">
        <div className="lh-hero-backdrop" aria-hidden="true">
          <img src={universeArchImg} alt="" className="lh-hero-bg-art" />
          <div className="lh-hero-vignette" />
          <div className="lh-hero-glow-orb" />
        </div>

        <div className="lh-hero-grid">
          {/* Editorial Copy */}
          <motion.div
            className="lh-hero-copy"
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="lh-hero-eyebrow">
              <span className="lh-eyebrow-rule" aria-hidden="true" />
              <span>Literati Literary Committee • NIT Raipur</span>
            </p>

            <h1 className="lh-hero-title">
              Every Word
              <br />
              Opens a <em>World.</em>
            </h1>

            <p className="lh-hero-script" aria-hidden="true">
              Where every mind has a story
            </p>

            <p className="lh-hero-subtitle">
              A space for stories, ideas, imagination, and voices that deserve to be heard.
            </p>

            <div className="lh-hero-ctas">
              <button
                type="button"
                className="lh-btn-primary"
                onClick={() => scrollToSection('literary-universe')}
              >
                <span>Explore Literati</span>
                <ArrowRight size={16} />
              </button>
              <button
                type="button"
                className="lh-btn-secondary"
                onClick={() => scrollToSection('literati-about')}
              >
                <span>Discover Our World</span>
              </button>
            </div>
          </motion.div>

          {/* Realistic 3D Open Book (Lazy-loaded R3F + Drei with graceful fallback) */}
          <div className="lh-hero-book-stage">
            <Suspense fallback={<BookFallback />}>
              <LazyFloatingBookScene reducedMotion={reducedMotion} />
            </Suspense>
          </div>
        </div>

        <button
          type="button"
          className="lh-scroll-cue"
          onClick={() => scrollToSection('literary-universe')}
          aria-label="Scroll to Literary Universe"
        >
          <span className="lh-scroll-cue-text">Turn the first page</span>
          <span className="lh-scroll-cue-line" aria-hidden="true">
            <ArrowDown size={13} />
          </span>
        </button>
      </section>

      {/* ==================================================================
          2. LITERARY UNIVERSE — Horizontal Scrolling Experience #1
          ================================================================== */}
      <HorizontalScrollSection
        id="literary-universe"
        eyebrow="Chapter I"
        scriptAccent="the literary universe"
        heading="Enter Our Literary World"
        subheading="A sanctuary of books, ink, dialogue, and belonging — crafted by readers and writers across NIT Raipur."
        panelCount={universePanels.length}
        reducedMotion={reducedMotion}
        theme="ink"
      >
        {universePanels.map((panel) => (
          <article key={panel.id} className={`lh-universe-panel lh-panel-tone-${panel.tone}`}>
            <div className="lh-panel-art">
              <img src={panel.image} alt={panel.title} loading="lazy" />
              <div className="lh-panel-scrim" />
            </div>
            <div className="lh-panel-content">
              <div className="lh-panel-meta">
                <span className="lh-panel-roman">{panel.chapter}</span>
                <span className="lh-panel-eyebrow">{panel.eyebrow}</span>
                <span className="lh-panel-script">{panel.accentNote}</span>
              </div>
              <h3 className="lh-panel-title">{panel.title}</h3>
              <p className="lh-panel-desc">{panel.description}</p>
            </div>
          </article>
        ))}
      </HorizontalScrollSection>

      {/* ==================================================================
          3. ABOUT LITERATI — Vertical Editorial Layout
          ================================================================== */}
      <section id="literati-about" className="lh-about" aria-label="About Literati">
        <div className="lh-about-bg-word" aria-hidden="true">
          LITERATI
        </div>

        <div className="lh-about-inner">
          <div className="lh-about-visual lh-reveal">
            <div className="lh-about-frame">
              <img
                src={libraryImg}
                alt="Editorial illustration of a candlelit grand library"
                loading="lazy"
              />
              <div className="lh-about-frame-caption">
                <span className="lh-script-caption">a room of many voices</span>
              </div>
            </div>
            <div className="lh-about-floating-note" aria-hidden="true">
              <span className="lh-note-ornament">“</span>
              <p>Read deeply. Listen generously. Write without apology.</p>
            </div>
          </div>

          <div className="lh-about-copy lh-reveal">
            <p className="lh-eyebrow">
              <span className="lh-eyebrow-rule" aria-hidden="true" />
              <span>Chapter II • Who We Are</span>
            </p>
            <h2 className="lh-section-title lh-about-title">
              Beyond Words.
              <br />
              Beyond <em>Pages.</em>
            </h2>
            <p className="lh-body-lead">
              Literati is the literary community of NIT Raipur — a welcoming home for anyone who
              finds wonder in a well-turned phrase, courage in an open mic, or clarity in honest
              conversation.
            </p>
            <p className="lh-body-copy">
              We exist where reading meets expression. Across quiet book circles, creative writing
              desks, spirited debates, multilingual poetry, and our flagship literary celebrations,
              students gather not just to compete, but to discover what they truly think and feel.
            </p>

            <div className="lh-about-pillars">
              <div className="lh-pillar">
                <span className="lh-pillar-num">i.</span>
                <div>
                  <h4>Curiosity</h4>
                  <p>Reading across genres, eras, and mother tongues.</p>
                </div>
              </div>
              <div className="lh-pillar">
                <span className="lh-pillar-num">ii.</span>
                <div>
                  <h4>Expression</h4>
                  <p>Turning raw thought into poetry, prose, and rhetoric.</p>
                </div>
              </div>
              <div className="lh-pillar">
                <span className="lh-pillar-num">iii.</span>
                <div>
                  <h4>Belonging</h4>
                  <p>Warm tables where first drafts and new voices are safe.</p>
                </div>
              </div>
            </div>

            {onNavigateAbout && (
              <button type="button" className="lh-text-link" onClick={onNavigateAbout}>
                <span>Read more about LitFest &amp; our story</span>
                <ArrowRight size={15} />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ==================================================================
          4. EXPLORE OUR INITIATIVES — Horizontal Scrolling Experience #2
          ================================================================== */}
      <HorizontalScrollSection
        id="literati-initiatives"
        eyebrow="Chapter III"
        scriptAccent="our pillars"
        heading="Explore Our Initiatives"
        subheading="Six distinct doorways into Literati — previews of the stages, circles, publications, and conversations that shape our calendar."
        panelCount={initiatives.length}
        reducedMotion={reducedMotion}
        theme="burgundy"
      >
        {initiatives.map((item) => (
          <InitiativeCard key={item.id} item={item} onAction={handleInitiativeAction} />
        ))}
      </HorizontalScrollSection>

      {/* ==================================================================
          5. READERS RENDEZVOUS SPOTLIGHT — Cozy Reading Café Section
          ================================================================== */}
      <section
        id="readers-rendezvous"
        className="lh-rendezvous"
        aria-label="Readers Rendezvous Spotlight"
      >
        <div className="lh-rendezvous-glow" aria-hidden="true" />
        <div className="lh-rendezvous-inner">
          <div className="lh-rendezvous-copy lh-reveal">
            <p className="lh-eyebrow">
              <span className="lh-eyebrow-rule" aria-hidden="true" />
              <span>Chapter IV • Spotlight</span>
            </p>
            <h2 className="lh-section-title lh-rendezvous-title">
              Some Stories Are Better
              <br />
              When <em>Shared.</em>
            </h2>
            <p className="lh-hero-script lh-rendezvous-script" aria-hidden="true">
              Readers Rendezvous
            </p>
            <p className="lh-body-lead">
              Pull up a chair beside warm cups of chai. Readers Rendezvous is our unhurried literary
              gathering where students bring beloved novels, dog-eared poems, thought-provoking
              articles, and stubborn ideas to the table.
            </p>
            <p className="lh-body-copy">
              No syllabus. No stage fright. Just curious minds trading recommendations, reading a
              favorite stanza aloud, and letting one good line turn an evening into a conversation
              worth keeping.
            </p>

            <div className="lh-rendezvous-meta">
              <span>Books &amp; Novels</span>
              <span className="lh-dot" aria-hidden="true">•</span>
              <span>Poems &amp; Articles</span>
              <span className="lh-dot" aria-hidden="true">•</span>
              <span>Warm Chai &amp; Ideas</span>
            </div>

            <button
              type="button"
              className="lh-btn-primary lh-btn-amber"
              onClick={() => setReadingRoomOpen(true)}
            >
              <Coffee size={16} />
              <span>Enter the Reading Room</span>
            </button>
          </div>

          <div className="lh-rendezvous-visual lh-reveal">
            <div className="lh-chai-frame">
              <img
                src={chaiImg}
                alt="Editorial still life of steaming masala chai beside open vintage books"
                loading="lazy"
              />
              {/* Delicate rising steam animation */}
              {!reducedMotion && (
                <div className="lh-steam-group" aria-hidden="true">
                  <span className="lh-steam lh-steam-1" />
                  <span className="lh-steam lh-steam-2" />
                  <span className="lh-steam lh-steam-3" />
                </div>
              )}
              <div className="lh-chai-vignette" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================
          6. LITERARY EXPERIENCES — Horizontal Scrolling Experience #3
          ================================================================== */}
      <HorizontalScrollSection
        id="literary-experiences"
        eyebrow="Chapter V"
        scriptAccent="forms of wonder"
        heading="Literary Experiences"
        subheading="Six expressions that live inside our walls — from whispered verse to multilingual dialogue."
        panelCount={experiences.length}
        reducedMotion={reducedMotion}
        theme="sage"
      >
        {experiences.map((exp) => (
          <article key={exp.id} className={`lh-exp-card lh-exp-${exp.accent}`}>
            <div className="lh-exp-backdrop">
              <img src={exp.image} alt={exp.title} loading="lazy" />
              <div className="lh-exp-scrim" />
            </div>
            <span className="lh-exp-numeral" aria-hidden="true">
              {exp.numeral}
            </span>
            <div className="lh-exp-content">
              <span className="lh-exp-script">{exp.scriptLabel}</span>
              <h3 className="lh-exp-title">{exp.title}</h3>
              <p className="lh-exp-desc">{exp.description}</p>
              <blockquote className="lh-exp-quote">“{exp.quoteLine}”</blockquote>
            </div>
          </article>
        ))}
      </HorizontalScrollSection>

      {/* ==================================================================
          7. FEATURED MOMENTS — Horizontal Visual Strip #4
          ================================================================== */}
      <HorizontalScrollSection
        id="featured-moments"
        eyebrow="Chapter VI"
        scriptAccent="editorial vignettes"
        heading="Featured Moments"
        subheading="An atmospheric gallery of literary-themed illustrations capturing the spirit and textures of Literati’s world."
        panelCount={moments.length}
        reducedMotion={reducedMotion}
        theme="deep"
      >
        {moments.map((moment) => (
          <figure key={moment.id} className={`lh-moment-card lh-moment-${moment.aspect}`}>
            <div className="lh-moment-img-wrap">
              <img src={moment.image} alt={moment.title} loading="lazy" />
              <div className="lh-moment-frame-border" aria-hidden="true" />
            </div>
            <figcaption className="lh-moment-caption">
              <span className="lh-moment-label">{moment.label}</span>
              <h4>{moment.title}</h4>
              <p>{moment.caption}</p>
              <span className="lh-moment-motif">{moment.motif}</span>
            </figcaption>
          </figure>
        ))}
      </HorizontalScrollSection>

      {/* ==================================================================
          8. CLOSING SECTION — "Your Story Belongs Here."
          ================================================================== */}
      <section id="literati-closing" className="lh-closing" aria-label="Closing Invitation">
        <div className="lh-closing-glow" aria-hidden="true" />

        <div className="lh-closing-inner lh-reveal">
          <p className="lh-eyebrow lh-eyebrow-center">
            <span className="lh-eyebrow-rule" aria-hidden="true" />
            <span>Final Chapter • An Open Door</span>
            <span className="lh-eyebrow-rule" aria-hidden="true" />
          </p>

          <h2 className="lh-closing-title">
            Your Story
            <br />
            Belongs <em>Here.</em>
          </h2>

          <p className="lh-closing-subtitle">
            Bring a half-finished poem, a favorite paperback, or simply an open mind. There is
            always a seat waiting inside Literati.
          </p>

          <LiteratiClosingBook />

          <div className="lh-closing-ctas">
            <button
              type="button"
              className="lh-btn-primary"
              onClick={() => scrollToSection('literati-initiatives')}
            >
              <span>Explore Literati</span>
              <ArrowRight size={16} />
            </button>
            <button
              type="button"
              className="lh-btn-secondary"
              onClick={() => scrollToSection('literati-hero')}
            >
              <span>Back to the Opening Page</span>
            </button>
          </div>

          <div className="lh-colophon">
            <span>Literati Literary Committee</span>
            <span className="lh-dot" aria-hidden="true">•</span>
            <span>NIT Raipur</span>
            <span className="lh-dot" aria-hidden="true">•</span>
            <span className="lh-colophon-script">Every mind has a story</span>
          </div>
        </div>
      </section>

      {/* ==================================================================
          Preview Dialog: Reading Room (Readers Rendezvous)
          ================================================================== */}
      {readingRoomOpen && (
        <div
          className="lh-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Readers Rendezvous Reading Room"
          onClick={() => setReadingRoomOpen(false)}
          data-lenis-prevent
        >
          <div className="lh-modal-panel" onClick={(e) => e.stopPropagation()} data-lenis-prevent>
            <button
              type="button"
              className="lh-modal-close"
              onClick={() => setReadingRoomOpen(false)}
              aria-label="Close Reading Room"
            >
              <X size={18} />
            </button>

            <p className="lh-eyebrow">
              <span className="lh-eyebrow-rule" aria-hidden="true" />
              <span>Readers Rendezvous • Preview</span>
            </p>
            <h3 className="lh-modal-title">Welcome to the Reading Room</h3>
            <p className="lh-modal-desc">
              Picture a quiet circle, warm chai, and open books on wooden tables. Here are a few
              conversation prompts that capture the spirit of our gatherings:
            </p>

            <div className="lh-prompt-list">
              {READING_ROOM_PROMPTS.map((prompt) => (
                <div key={prompt.id} className="lh-prompt-card">
                  <span>{prompt.label}</span>
                  <p>“{prompt.text}”</p>
                </div>
              ))}
            </div>

            <div className="lh-modal-actions">
              <button
                type="button"
                className="lh-btn-primary"
                onClick={() => {
                  setReadingRoomOpen(false);
                  scrollToSection('literary-experiences');
                }}
              >
                <span>Explore Literary Experiences</span>
                <ArrowRight size={15} />
              </button>
              <button
                type="button"
                className="lh-btn-secondary"
                onClick={() => setReadingRoomOpen(false)}
              >
                <span>Close</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================
          Preview Dialog: Initiative Info (Mini Events / Shilpi)
          ================================================================== */}
      {previewInfo && (
        <div
          className="lh-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${previewInfo.title} preview`}
          onClick={() => setPreviewInfo(null)}
          data-lenis-prevent
        >
          <div className="lh-modal-panel" onClick={(e) => e.stopPropagation()} data-lenis-prevent>
            <button
              type="button"
              className="lh-modal-close"
              onClick={() => setPreviewInfo(null)}
              aria-label="Close preview"
            >
              <X size={18} />
            </button>
            <p className="lh-eyebrow">
              <span className="lh-eyebrow-rule" aria-hidden="true" />
              <span>Initiative Preview • {previewInfo.tag}</span>
            </p>
            <h3 className="lh-modal-title">{previewInfo.title}</h3>
            <p className="lh-modal-subtitle">{previewInfo.subtitle}</p>
            <p className="lh-modal-desc">{previewInfo.description}</p>
            <p className="lh-modal-note">
              This card is a Home page preview. Detailed pages and schedules for individual
              initiatives are maintained in their dedicated sections.
            </p>
            <div className="lh-modal-actions">
              <button
                type="button"
                className="lh-btn-secondary"
                onClick={() => setPreviewInfo(null)}
              >
                <span>Return to Home</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LiteratiHome;
