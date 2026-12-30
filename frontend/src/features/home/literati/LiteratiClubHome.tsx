import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowRight,
  Feather,
} from 'lucide-react';

import libraryImg from '../../../assets/literati/library.jpg';
import universeArchImg from '../../../assets/literati/universe-arch.jpg';
import { BookFallback } from './BookFallback';
import { LiteratiClosingBook } from './LiteratiClosingBook';
import {
  DriftWall,
  GlitterWarp,
  SpecularButton,
  type DriftWallItem,
} from '../../../components/effects';
import './LiteratiClubHome.css';

gsap.registerPlugin(ScrollTrigger);

// Lazy-load the heavy React Three Fiber 3D hero book scene
const LazyFloatingBookScene = lazy(() =>
  import('./FloatingBookScene').then((mod) => ({ default: mod.FloatingBookScene }))
);

const galleryImages = import.meta.glob('../../../assets/gallery/*.png', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

// Deduplicate the 24 gallery files down to the 12 unique authentic Literati photographs
// (the duplicate copies carry an extra leading UUID prefix before the canonical UUID).
const CANONICAL_PHOTO_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}-clipboard\.png$/i;

const galleryItems: DriftWallItem[] = Object.entries(galleryImages)
  .filter(([path]) => {
    const filename = path.split('/').pop() ?? '';
    return CANONICAL_PHOTO_RE.test(filename);
  })
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, image], index) => ({
    image,
    alt: `Literati campus gathering photograph ${index + 1}`,
  }));

// Safety fallback in case filenames change
const effectiveGalleryItems: DriftWallItem[] =
  galleryItems.length > 0
    ? galleryItems
    : Object.entries(galleryImages)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([, image], index) => ({
          image,
          alt: `Literati campus gathering photograph ${index + 1}`,
        }));

/* ============================================================================
   Official Literati Club Homepage — NIT Raipur
   ============================================================================ */

export const LiteratiClubHome: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Editorial scroll-triggered reveals + subtle hero handwritten parallax
  useEffect(() => {
    if (reducedMotion || !rootRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.lc-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 84%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      gsap.to('.lc-hero-handwriting-layer', {
        yPercent: -14,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement | number, o?: object) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(el, { offset: -76 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main ref={rootRef} className="literati-club-root">
      {/* Subtle atmospheric grain overlay */}
      <div className="lc-paper-grain" aria-hidden="true" />

      {/* ==================================================================
          1. HERO SECTION — "Where Words Create Worlds."
          ================================================================== */}
      <section id="hero" className="lc-hero" aria-label="Literati Hero">
        <div className="lc-hero-backdrop" aria-hidden="true">
          <img
            src={universeArchImg}
            alt=""
            className="lc-hero-bg-img"
            decoding="async"
          />
          <div className="lc-hero-vignette" />
          <div className="lc-hero-glow" />
          {/* Selective Glitter Warp atmospheric layer */}
          <GlitterWarp
            className="lc-hero-glitter-warp"
            layers={3}
            accentMix={0.48}
            sparkle={0.85}
            depthOfField={0.65}
            iridescence={0.2}
            spikes={0.75}
            streak={0.5}
            opacity={0.44}
            speed={0.22}
            cursorInteraction={!reducedMotion}
            cursorLight={0.85}
            cursorRadius={0.35}
            clickFlash={false}
            adaptiveQuality
            baseColor="#f0fdfa"
            accentColor="#22d3ee"
            secondaryAccent="#14b8a6"
          />
        </div>

        {/* Layered handwritten editorial background typography with parallax */}
        <div className="lc-hero-handwriting-layer" aria-hidden="true">
          <span className="lc-bg-script lc-bg-script-1">The World of Words</span>
          <span className="lc-bg-script lc-bg-script-2">where ideas find their voice</span>
          <span className="lc-bg-script lc-bg-script-3">prose • verse • dialogue • craft</span>
        </div>

        {/* Subtle ambient floating cyan/white luminous dust motes */}
        {!reducedMotion && (
          <div className="lc-dust-field" aria-hidden="true">
            <span className="lc-dust lc-dust-1" />
            <span className="lc-dust lc-dust-2" />
            <span className="lc-dust lc-dust-3" />
            <span className="lc-dust lc-dust-4" />
            <span className="lc-dust lc-dust-5" />
            <span className="lc-dust lc-dust-6" />
          </div>
        )}

        <div className="lc-hero-grid">
          <motion.div
            className="lc-hero-copy"
            initial={reducedMotion ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="lc-eyebrow">
              <span className="lc-eyebrow-rule" aria-hidden="true" />
              <span>Literary Committee • NIT Raipur</span>
            </p>

            <h1 className="lc-hero-title">
              Where Words
              <br />
              Create <em>Worlds.</em>
            </h1>

            <p className="lc-hero-tagline" aria-hidden="true">
              The World of Words — Where Ideas Find Their Voice
            </p>

            <p className="lc-hero-subtitle">
              Explore ideas, discover perspectives, express yourself, and become part of a
              community that believes in the power of words.
            </p>

            <div className="lc-hero-actions">
              <SpecularButton
                size="lg"
                radius={18}
                tint="#ffffff"
                tintOpacity={0.04}
                textColor="#f5f5f5"
                lineColor="#ffffff"
                baseColor="#525252"
                intensity={1}
                idleIntensity={0.35}
                shineSize={10}
                shineFade={34}
                thickness={1.2}
                glow={1}
                followMouse={true}
                proximity={250}
                onClick={() => scrollTo('about-literati')}
              >
                <span>Discover Literati</span>
                <ArrowRight size={16} />
              </SpecularButton>
              <SpecularButton
                size="lg"
                radius={18}
                tint="#ffffff"
                tintOpacity={0.04}
                textColor="#f5f5f5"
                lineColor="#ffffff"
                baseColor="#525252"
                intensity={1}
                idleIntensity={0.35}
                shineSize={10}
                shineFade={34}
                thickness={1.2}
                glow={1}
                followMouse={true}
                proximity={250}
                onClick={() => scrollTo('gallery')}
              >
                <span>Explore Our World</span>
              </SpecularButton>
            </div>
          </motion.div>

          {/* Realistic 3D Floating Open Book (lazy-loaded React Three Fiber + Three.js) */}
          <div className="lc-hero-book-stage">
            <Suspense fallback={<BookFallback />}>
              <LazyFloatingBookScene reducedMotion={reducedMotion} />
            </Suspense>
          </div>
        </div>

        <button
          type="button"
          className="lc-scroll-hint"
          onClick={() => scrollTo('about-literati')}
          aria-label="Scroll to About Literati"
        >
          <span>Begin reading</span>
          <span className="lc-scroll-arrow" aria-hidden="true">
            <ArrowDown size={13} />
          </span>
        </button>
      </section>

      {/* ==================================================================
          2. ABOUT LITERATI — Editorial Magazine Split-Screen Layout
          ================================================================== */}
      <section id="about-literati" className="lc-about" aria-label="About Literati">
        <div className="lc-about-watermark" aria-hidden="true">
          LITERATI
        </div>

        <div className="lc-about-grid">
          {/* Left Sticky Editorial Column */}
          <aside className="lc-about-aside">
            <div className="lc-about-sticky-box">
              <p className="lc-eyebrow">
                <span className="lc-eyebrow-rule" aria-hidden="true" />
                <span>About Literati</span>
              </p>

              <h2 className="lc-about-heading">
                The Official Literary Committee of <em>NIT Raipur</em>
              </h2>

              <div className="lc-manuscript-card lc-reveal">
                <div className="lc-manuscript-img">
                  <img
                    src={libraryImg}
                    alt="Editorial illustration of a warm candlelit vintage library"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="lc-manuscript-overlay" />
                </div>
                <div className="lc-manuscript-footer">
                  <span className="lc-quote-mark" aria-hidden="true">“</span>
                  <p>
                    Building a campus culture that values the <em>power of words</em> spoken or
                    written.
                  </p>
                  <span className="lc-manuscript-script">Academic Year 2025–2026</span>
                </div>
              </div>

              {/* Compact animated manuscript emblem */}
              <Link className="lc-shilpi-callout lc-reveal" to="/shilpi" aria-label="Open Shilpi annual college magazine">
                <span className="lc-shilpi-label">Signature Project</span>
                <div className="lc-shilpi-row">
                  <Feather size={18} className="lc-shilpi-icon" aria-hidden="true" />
                  <div>
                    <h3 className="lc-shilpi-title">Shilpi</h3>
                    <p className="lc-shilpi-desc">Annual College Magazine</p>
                  </div>
                </div>
              </Link>
            </div>
          </aside>

          {/* Right Magazine Column — Faithful Complete About Text */}
          <div className="lc-about-editorial">
            <div className="lc-editorial-paper">
              <div className="lc-editorial-corner lc-corner-tl" aria-hidden="true" />
              <div className="lc-editorial-corner lc-corner-tr" aria-hidden="true" />
              <div className="lc-editorial-corner lc-corner-bl" aria-hidden="true" />
              <div className="lc-editorial-corner lc-corner-br" aria-hidden="true" />

              <span className="lc-big-quote" aria-hidden="true">“</span>

              <p className="lc-editorial-lead lc-dropcap lc-reveal">
                Literati, the official Literary Committee of NIT Raipur, serves as a vibrant
                platform for students to explore and cultivate their literary flair through a wide
                array of creative, intellectual, and cultural engagements. Rooted in the spirit of
                expression and <mark className="lc-highlight">critical thought</mark>, the
                committee envisions building a campus culture that values the{' '}
                <mark className="lc-highlight">power of words</mark> spoken or written and
                encourages a literary temperament.
              </p>

              <p className="lc-editorial-para lc-reveal">
                The committee aims to sharpen communication skills, foster a diplomatic culture,
                and provide holistic grooming that benefits students in placements, interviews, and
                interpersonal development. Whether that be placement interviews, team discussions,
                leadership roles, or simply navigating life with empathy and clarity.
              </p>

              <div className="lc-editorial-divider" aria-hidden="true">
                <span />
                <span className="lc-div-star">✦</span>
                <span />
              </div>

              <blockquote className="lc-pullquote lc-reveal">
                “Strong communication skills, analytical thinking, ethical clarity, and cultural
                literacy are no longer optional — they are essential.”
              </blockquote>

              <p className="lc-editorial-para lc-reveal">
                In today’s competitive job environment, strong communication skills, analytical
                thinking, ethical clarity, and cultural literacy are no longer optional but are
                essential. With this understanding, Literati has consciously designed events and
                initiatives that contribute to{' '}
                <mark className="lc-highlight">holistic student development</mark>.
              </p>

              <p className="lc-editorial-para lc-reveal">
                Our engagements blend reading, writing, dialogue, design, and community work in
                ways that directly align with the skill sets sought in professional spaces.
                Literati ensures that students not only express but also engage critically with the
                world around them.
              </p>

              <div className="lc-editorial-divider" aria-hidden="true">
                <span />
                <span className="lc-div-star">✦</span>
                <span />
              </div>

              <p className="lc-editorial-para lc-reveal">
                Throughout the academic year 2025–2026, Literati curated numerous thematic events,
                including design competitions, writing contests, and debates. Many of these
                initiatives were integrated with national-level platforms and cross-committee
                collaborations, ensuring a far-reaching impact.
              </p>

              <p className="lc-editorial-signature lc-reveal">
                And not to forget our most ambitious and signature project, the annual college
                magazine <mark className="lc-highlight-gold">‘Shilpi’.</mark>
              </p>

              <div className="lc-editorial-footnote" aria-hidden="true">
                <span>Literati • NIT Raipur</span>
                <span className="lc-footnote-script">where words endure</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PHOTOGRAPHIC GALLERY — React Bits DriftWall */}
      <section id="gallery" className="lc-gallery" aria-label="Literati gallery">
        <div className="lc-gallery-heading lc-reveal">
          <p className="lc-eyebrow lc-eyebrow-center">
            <span className="lc-eyebrow-rule" aria-hidden="true" />
            <span>Gallery</span>
            <span className="lc-eyebrow-rule" aria-hidden="true" />
          </p>
          <h2>Moments at Literati</h2>
          <p>A glimpse into the conversations, creativity, and memories we've created together.</p>
        </div>
        <div className="lc-gallery-carousel lc-reveal">
          <DriftWall
            items={effectiveGalleryItems}
            columns={5}
            tileWidth={200}
            tileHeight={132}
            gap={18}
            radius={14}
            tilt={16}
            turn={-14}
            perspective={1200}
            depth={120}
            speed={42}
            direction="up"
            variance={0.45}
            parallax={0.6}
            pauseOnHover={false}
            lift={64}
            fade={0.6}
            dim={0.55}
            grayscale={false}
            overlayColor="rgba(6, 28, 40, 0.56)"
          />
        </div>
      </section>

      {/* ==================================================================
          5. FINAL CLOSING SECTION — "Every Voice Has a Story. What's Yours?"
          ================================================================== */}
      <section id="closing" className="lc-closing" aria-label="Closing Invitation">
        <div className="lc-closing-glow" aria-hidden="true" />
        <GlitterWarp
          className="lc-closing-glitter-warp"
          layers={2}
          accentMix={0.5}
          sparkle={0.75}
          depthOfField={0.5}
          iridescence={0.18}
          spikes={0.6}
          streak={0.35}
          opacity={0.34}
          speed={0.18}
          cursorInteraction={!reducedMotion}
          cursorLight={0.7}
          cursorRadius={0.32}
          clickFlash={false}
          adaptiveQuality
          baseColor="#f0fdfa"
          accentColor="#67e8f9"
          secondaryAccent="#0d9488"
        />

        <div className="lc-closing-inner lc-reveal">
          <p className="lc-eyebrow lc-eyebrow-center">
            <span className="lc-eyebrow-rule" aria-hidden="true" />
            <span>The Open Chapter</span>
            <span className="lc-eyebrow-rule" aria-hidden="true" />
          </p>

          <h2 className="lc-closing-title">
            Every Voice Has a Story.
            <br />
            <em>What’s Yours?</em>
          </h2>

          <p className="lc-closing-subtitle">
            Be a part of a community that celebrates expression, curiosity, creativity, and the
            power of ideas.
          </p>

          <LiteratiClosingBook />

          <footer className="lc-footer">
            <span className="lc-footer-brand">LITERATI</span>
            <span className="lc-footer-dot" aria-hidden="true">•</span>
            <span>Official Literary Committee, NIT Raipur</span>
            <span className="lc-footer-dot" aria-hidden="true">•</span>
            <span className="lc-footer-script">Where ideas find their voice</span>
          </footer>
        </div>
      </section>
    </main>
  );
};

export default LiteratiClubHome;
