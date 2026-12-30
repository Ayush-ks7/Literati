import React from 'react';
import { BookOpen } from 'lucide-react';

/**
 * Lightweight CSS 3D magical open book centerpiece for the Closing Section.
 * Reserves full WebGL rendering for the hero while delivering tactile depth,
 * fluttering parchment leaves, and antique-gold aura.
 */
export const LiteratiClosingBook: React.FC = () => {
  return (
    <div className="lh-closing-book-stage" aria-hidden="true">
      <div className="lh-closing-aura" />

      {/* Drifting parchment sparks */}
      <span className="lh-drift-leaf lh-drift-leaf-1" />
      <span className="lh-drift-leaf lh-drift-leaf-2" />
      <span className="lh-drift-leaf lh-drift-leaf-3" />

      <div className="lh-closing-book">
        {/* Back leather covers */}
        <div className="lh-cb-cover lh-cb-cover-left" />
        <div className="lh-cb-cover lh-cb-cover-right" />

        {/* Left spread */}
        <div className="lh-cb-page lh-cb-page-left">
          <span className="lh-cb-folio">Literati • NIT Raipur</span>
          <div className="lh-cb-ornament"><BookOpen size={22} strokeWidth={1.5} /></div>
          <p className="lh-cb-quote">“Where ideas find their voice.”</p>
          <div className="lh-cb-rule" />
        </div>

        {/* Right spread */}
        <div className="lh-cb-page lh-cb-page-right">
          <span className="lh-cb-folio">Your Chapter</span>
          <div className="lh-cb-lines">
            <span />
            <span />
            <span className="lh-cb-line-short" />
            <span />
            <span className="lh-cb-line-med" />
          </div>
          <span className="lh-cb-sign">Write with us</span>
        </div>

        {/* Animated turning leaves */}
        <div className="lh-cb-turn-leaf lh-cb-turn-1" />
        <div className="lh-cb-turn-leaf lh-cb-turn-2" />

        {/* Spine */}
        <div className="lh-cb-spine" />
        {/* Silk bookmark */}
        <div className="lh-cb-ribbon" />
      </div>
    </div>
  );
};

export default LiteratiClosingBook;
