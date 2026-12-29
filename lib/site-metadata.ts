import type { Metadata } from 'next';

export const SITE_URL = 'https://black-warriors.vercel.app';
export const SOCIAL_IMAGE = {
  url: `${SITE_URL}/og/black-warriors-official-v2.jpg`,
  width: 1200,
  height: 630,
  type: 'image/jpeg',
  alt: 'BLACK WARRIORS — gold and silver lion esports artwork',
};

const locales = ['en', 'fr', 'ar'] as const;
type Locale = (typeof locales)[number];
const ogLocales: Record<Locale, string> = { en: 'en_US', fr: 'fr_FR', ar: 'ar_MA' };

const homeCopy: Record<Locale, { title: string; description: string }> = {
  en: {
    title: 'BLACK WARRIORS | Competitive Esports Squad',
    description: 'Meet BLACK WARRIORS, a leading Free Fire esports squad in MENA, especially Morocco, with more than six years of competitive experience.',
  },
  fr: {
    title: 'BLACK WARRIORS | Équipe esport compétitive',
    description: 'Découvrez BLACK WARRIORS, une équipe de premier plan sur Free Fire en Afrique du Nord et au Moyen-Orient, notamment au Maroc, avec plus de six ans d’expérience.',
  },
  ar: {
    title: 'BLACK WARRIORS | فريق رياضات إلكترونية محترف',
    description: 'تعرف على بلاك واريورز، أحد أبرز فرق فري فاير في الشرق الأوسط وشمال أفريقيا والمغرب خصوصًا، بخبرة تتجاوز ست سنوات في اللعب التنافسي.',
  },
};

export function pageMetadata(locale: string, path = '', copy?: { title: string; description: string }): Metadata {
  const lang: Locale = locales.find((item) => item === locale) ?? 'en';
  const { title, description } = copy ?? homeCopy[lang];
  const url = `${SITE_URL}/${lang}${path}`;
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: Object.fromEntries(locales.map((item) => [item, `${SITE_URL}/${item}${path}`])),
    },
    openGraph: {
      type: 'website',
      url,
      siteName: 'BLACK WARRIORS',
      locale: ogLocales[lang],
      alternateLocale: locales.filter((item) => item !== lang).map((item) => ogLocales[item]),
      title,
      description,
      images: [SOCIAL_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [{ url: SOCIAL_IMAGE.url, alt: SOCIAL_IMAGE.alt }],
    },
  };
}
