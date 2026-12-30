import React from 'react';

export const BookFallback: React.FC = () => (
  <div className="literati-book-fallback" aria-label="Illustrated floating open book">
    <div className="fallback-halo" />
    <div className="fallback-book">
      <div className="fallback-cover fallback-cover-left" />
      <div className="fallback-cover fallback-cover-right" />
      <div className="fallback-page fallback-page-left">
        <span className="fallback-page-header">Literati</span>
        <p className="fallback-page-quote">“Where Ideas Find Their Voice.”</p>
        <div className="fallback-page-lines">
          <span />
          <span />
          <span />
          <span className="short" />
        </div>
      </div>
      <div className="fallback-page fallback-page-right">
        <span className="fallback-dropcap">E</span>
        <div className="fallback-page-lines">
          <span />
          <span />
          <span />
          <span />
          <span className="short" />
        </div>
      </div>
      <div className="fallback-page fallback-page-turning" />
      <div className="fallback-spine" />
    </div>
    <span className="fallback-glyph fallback-glyph-1" aria-hidden="true">अ</span>
    <span className="fallback-glyph fallback-glyph-2" aria-hidden="true">W</span>
    <span className="fallback-glyph fallback-glyph-3" aria-hidden="true">✦</span>
    <span className="fallback-glyph fallback-glyph-4" aria-hidden="true">क</span>
  </div>
);

export default BookFallback;
