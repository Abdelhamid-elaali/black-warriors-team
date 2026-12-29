'use client';

import Link from 'next/link';
import { ArrowRight, Quote } from 'lucide-react';
import { useParams } from 'next/navigation';
import en from '@/dictionaries/en.json';
import fr from '@/dictionaries/fr.json';
import ar from '@/dictionaries/ar.json';
import { WarriorEmblem } from './WarriorEmblem';
import styles from './HomeHero.module.css';

const dictionaries = { en, fr, ar } as const;
type Locale = keyof typeof dictionaries;

export function Hero() {
  const params = useParams();
  const currentLang = (params?.lang as Locale) || 'en';
  const dict = dictionaries[currentLang]?.home || en.home;

  return (
    <section className={styles.hero} aria-labelledby="home-hero-title">
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.panels} />
        <div className={styles.grid} />
        <div className={styles.sweep} />
        <span className={`${styles.corner} ${styles.topStart}`} />
        <span className={`${styles.corner} ${styles.bottomEnd}`} />
      </div>
      <div className={styles.inner}>
        <div className={styles.copy} dir={currentLang === 'ar' ? 'rtl' : 'ltr'}>
          <div className={styles.eyebrow}><span /> {dict.regionLabel}</div>
          <p className={styles.welcome}>{dict.welcome}</p>
          <h1 id="home-hero-title" className={styles.title}>
            <span>BLACK</span><span>WARRIORS</span>
          </h1>
          <p className={styles.description}>{dict.description}</p>
          <p className={styles.introduction}>{dict.established}</p>
          <div className={styles.experience}>
            <strong>6+</strong><span>{dict.experienceLabel}</span>
          </div>
          <div className={styles.actions}>
            <Link className={styles.primary} href={`/${currentLang}/squad`}>
              {dict.viewSquad} <ArrowRight size={19} className={styles.arrow} aria-hidden="true" />
            </Link>
            <Link className={styles.secondary} href={`/${currentLang}/recruitment`}>
              {dict.joinTeam}
            </Link>
          </div>
        </div>
        <div className={styles.art}>
          <div className={styles.halo} aria-hidden="true" />
          <div className={styles.ring} aria-hidden="true" />
          <div className={styles.emblem}><WarriorEmblem /></div>
          <div className={styles.shimmer} aria-hidden="true" />
          <div className={styles.quote} dir={currentLang === 'ar' ? 'rtl' : 'ltr'}>
            <Quote size={20} aria-hidden="true" />
            <p>{dict.saying}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
