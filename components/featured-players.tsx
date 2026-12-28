'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowRight, MoveHorizontal } from 'lucide-react';
import { useParams } from 'next/navigation';
import useEmblaCarousel from 'embla-carousel-react';
import { useCallback, useEffect, useState } from 'react';
import en from '@/dictionaries/en.json';
import fr from '@/dictionaries/fr.json';
import ar from '@/dictionaries/ar.json';

import { PLAYERS } from '@/data/players';
import { PlayerImage } from '@/components/PlayerImage';

const allDicts = { en, fr, ar } as const;
type Locale = keyof typeof allDicts;

export function FeaturedPlayers() {
  const params = useParams();
  const currentLang = (params?.lang as Locale) || 'en';
  const t = allDicts[currentLang]?.home || allDicts.en.home;
  const isRtl = currentLang === 'ar';
  const [viewportRef, carousel] = useEmblaCarousel({
    align: 'start',
    direction: isRtl ? 'rtl' : 'ltr',
    containScroll: 'trimSnaps',
    slidesToScroll: 1,
  });
  const [position, setPosition] = useState(0);
  const [snapCount, setSnapCount] = useState(0);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(false);

  const updateControls = useCallback(() => {
    if (!carousel) return;
    setPosition(carousel.selectedScrollSnap());
    setSnapCount(carousel.scrollSnapList().length);
    setCanGoBack(carousel.canScrollPrev());
    setCanGoForward(carousel.canScrollNext());
  }, [carousel]);

  useEffect(() => {
    if (!carousel) return;
    updateControls();
    carousel.on('select', updateControls);
    carousel.on('reInit', updateControls);
    return () => {
      carousel.off('select', updateControls);
      carousel.off('reInit', updateControls);
    };
  }, [carousel, updateControls]);

  const goTo = (index: number) => {
    carousel?.scrollTo(index, window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  };

  return (
    <section className="squad-showcase py-20 md:py-32 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-accent">{t.meetSquad}</span>
            </h2>
            <p className="text-muted-foreground max-w-xl">{t.meetSquadDesc}</p>
          </div>
          <Link
            href={`/${currentLang}/squad`}
            className="hidden md:flex items-center gap-2 text-accent font-semibold hover:gap-4 transition-smooth"
          >
            {t.viewFullSquad} <ArrowRight size={20} />
          </Link>
        </div>

        <div className="squad-carousel" role="region" aria-label={t.meetSquad} aria-roledescription="carousel" dir={isRtl ? 'rtl' : 'ltr'}>
          <div
            className="squad-carousel-viewport"
            ref={viewportRef}
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.target !== event.currentTarget) return;
              if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
                event.preventDefault();
                const forward = (event.key === 'ArrowRight') !== isRtl;
                goTo(position + (forward ? 1 : -1));
              }
            }}
            onDragStart={(event) => event.preventDefault()}
          >
            <div className="squad-carousel-track">
              {PLAYERS.map((player) => (
                <div key={player.id} className="squad-carousel-slide">
                  <Link href={`/${currentLang}/players/${player.id}`} className="player-card squad-carousel-card">
                    <div className="player-art aspect-square">
                      <PlayerImage player={player} alt={player.nickname} className="w-full h-full object-contain" />
                    </div>
                    <div className="player-card-info">
                      <div className="player-role">{player.role}</div>
                      <h3 className="player-name">{player.nickname}</h3>
                      <p className="player-detail">{player.name}</p>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
          <div className="squad-carousel-controls">
            <span className="squad-carousel-hint"><MoveHorizontal size={17} aria-hidden="true" /> {t.swipeHint}</span>
            <div className="squad-carousel-dots">
              {Array.from({ length: snapCount }, (_, index) => (
                <button key={index} type="button" className="squad-carousel-dot" aria-label={`${t.squadSlide} ${index + 1}`} aria-current={position === index ? 'true' : undefined} onClick={() => goTo(index)} />
              ))}
            </div>
            <div className="squad-carousel-arrows">
              <button type="button" aria-label={t.previousPlayers} disabled={!canGoBack} onClick={() => goTo(position - 1)}>
                {isRtl ? <ArrowRight size={20} /> : <ArrowLeft size={20} />}
              </button>
              <button type="button" aria-label={t.nextPlayers} disabled={!canGoForward} onClick={() => goTo(position + 1)}>
                {isRtl ? <ArrowLeft size={20} /> : <ArrowRight size={20} />}
              </button>
            </div>
          </div>
        </div>

        <div className="flex md:hidden justify-center mt-12">
          <Link
            href={`/${currentLang}/squad`}
            className="px-8 py-3 border-2 border-accent text-accent font-semibold rounded-full transition-smooth hover:bg-accent/10 flex items-center gap-2"
          >
            View Full Squad <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}
