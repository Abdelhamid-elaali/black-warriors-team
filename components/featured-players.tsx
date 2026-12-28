'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useParams } from 'next/navigation';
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

        {/* Players Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PLAYERS.map((player) => (
            <Link
              key={player.id}
              href={`/${currentLang}/players/${player.id}`}
              className="player-card group"
            >
              <div className="player-art aspect-square">
                <PlayerImage
                  player={player}
                  alt={player.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="player-card-info">
                <div className="player-role">{player.role}</div>
                <h3 className="player-name">{player.nickname}</h3>
                <p className="player-detail">{player.name}</p>
              </div>
            </Link>
          ))}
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
