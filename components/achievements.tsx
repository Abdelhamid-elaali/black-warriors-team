'use client';

import Link from 'next/link';
import { ArrowUpRight, Crosshair, Trophy, Target } from 'lucide-react';
import { useParams } from 'next/navigation';
import { PLAYERS } from '@/data/players';
import en from '@/dictionaries/en.json';
import fr from '@/dictionaries/fr.json';
import ar from '@/dictionaries/ar.json';
import styles from './Achievements.module.css';

const dictionaries = { en, fr, ar };
type Locale = keyof typeof dictionaries;
const milestones = [
  { player: '6', metric: 'kills', icon: Crosshair },
  { player: '7', metric: 'kills', icon: Target },
  { player: '7', metric: 'wins', icon: Trophy },
] as const;

export function Achievements() {
  const params = useParams();
  const lang = (params?.lang as Locale) || 'en';
  const dict = dictionaries[lang] ?? en;
  const copy = {
    en: { description: 'Competitive performance milestones from the current squad profiles.', label: 'Player milestone', profile: 'View profile' },
    fr: { description: 'Performances compétitives issues des profils de l’équipe actuelle.', label: 'Performance joueur', profile: 'Voir le profil' },
    ar: { description: 'محطات الأداء التنافسي من ملفات لاعبي التشكيلة الحالية.', label: 'إنجاز اللاعب', profile: 'عرض الملف' },
  }[lang] ?? { description: '', label: '', profile: '' };
  const numberLocale = lang === 'ar' ? 'ar-MA' : lang === 'fr' ? 'fr-FR' : 'en-US';

  return (
    <section className={styles.section} aria-labelledby="achievements-title">
      <div className="container mx-auto px-4">
        <div className={styles.heading}>
          <span className={styles.line} aria-hidden="true" />
          <h2 id="achievements-title">{dict.achievements.title}</h2>
          <p>{copy.description}</p>
        </div>
        <div className={styles.grid}>
          {milestones.map(({ player: id, metric, icon: Icon }, index) => {
            const player = PLAYERS.find((item) => item.id === id);
            if (!player?.stats) return null;
            return (
              <Link key={`${id}-${metric}`} href={`/${lang}/players/${id}`} className={styles.card}>
                <div className={styles.cardTop}>
                  <span className={styles.icon}><Icon size={25} aria-hidden="true" /></span>
                  <span className={styles.index}>0{index + 1}</span>
                </div>
                <div className={styles.metric}>
                  <strong>{player.stats[metric].toLocaleString(numberLocale)}</strong>
                  <span>{dict.squad[metric]}</span>
                </div>
                <div className={styles.bottom}>
                  <div><span className={styles.label}>{copy.label}</span><h3>{player.nickname}</h3></div>
                  <span className={styles.arrow} aria-label={copy.profile}><ArrowUpRight size={19} /></span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
