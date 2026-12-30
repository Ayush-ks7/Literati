import React, { useState } from 'react';
import './FocusCards.css';

export interface FocusBookCardItem {
  title: string;
  author: string;
  coverSrc: string;
  fallbackCoverSrc?: string;
  accent?: string;
  label?: string;
}

interface FocusCardsProps {
  cards: FocusBookCardItem[];
  className?: string;
}

/**
 * FocusCards — Aceternity UI Focus Cards adapted for literary book covers.
 * Focusing or hovering a book brings it sharply forward with a refined teal
 * specular glow while subtly blurring and dimming the neighboring cards.
 */
export const FocusCards: React.FC<FocusCardsProps> = ({ cards, className = '' }) => {
  const [hovered, setHovered] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<number, number>>({});

  const handleImageError = (index: number, fallback?: string) => {
    setFailedImages((prev) => {
      const stage = prev[index] ?? 0;
      if (stage === 0 && fallback) return { ...prev, [index]: 1 };
      return { ...prev, [index]: 2 };
    });
  };

  return (
    <div
      className={`ac-focus-cards-grid ${className}`}
      onMouseLeave={() => setHovered(null)}
    >
      {cards.map((card, index) => {
        const isBlurred = hovered !== null && hovered !== index;
        const isActive = hovered === index;
        const stage = failedImages[index] ?? 0;
        const imgSrc =
          stage === 0 ? card.coverSrc : stage === 1 ? card.fallbackCoverSrc : undefined;

        return (
          <article
            key={`${card.title}-${card.author}`}
            className={`ac-focus-card ${isBlurred ? 'is-blurred' : ''} ${isActive ? 'is-active' : ''}`}
            onMouseEnter={() => setHovered(index)}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered(index)}
            onBlur={() => setHovered(null)}
            tabIndex={0}
            aria-label={`${card.title} by ${card.author}`}
          >
            <div className="ac-focus-card-media">
              {imgSrc ? (
                <img
                  src={imgSrc}
                  alt={`Book cover of ${card.title} by ${card.author}`}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => handleImageError(index, card.fallbackCoverSrc)}
                />
              ) : (
                <div className="ac-focus-card-fallback" aria-hidden="true">
                  <span>{card.title}</span>
                  <small>{card.author}</small>
                </div>
              )}
              <div className="ac-focus-card-scrim" aria-hidden="true" />
              <div className="ac-focus-card-sheen" aria-hidden="true" />
            </div>

            <span className="ac-focus-card-index">
              {String(index + 1).padStart(2, '0')}
            </span>

            <div className="ac-focus-card-meta">
              <p className="ac-focus-card-kicker">{card.label ?? 'Readers’ Rendezvous'}</p>
              <h3>{card.title}</h3>
              <small>{card.author}</small>
            </div>
          </article>
        );
      })}
    </div>
  );
};

export default FocusCards;
