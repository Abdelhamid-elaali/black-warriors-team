import type { Metadata } from 'next';

export const SITE_URL = 'https://black-warriors.vercel.app';
export const SOCIAL_IMAGE = {
  url: `${SITE_URL}/og/black-warriors-social-v1.jpg`,
  width: 1200,
  height: 630,
  type: 'image/jpeg',
  alt: 'BLACK WARRIORS — Free Fire esports organization',
};

const locales = ['en', 'fr', 'ar'] as const;
type Locale = (typeof locales)[number];
const ogLocales: Record<Locale, string> = { en: 'en_US', fr: 'fr_FR', ar: 'ar_MA' };

const homeCopy: Record<Locale, { title: string; description: string }> = {
  en: {
    title: 'BLACK WARRIORS | Professional Esports Organization',
    description: 'Explore BLACK WARRIORS, a MENA Free Fire esports organization. Meet the squad, discover tournament results, and follow the latest team news.',
  },
  fr: {
    title: 'BLACK WARRIORS | Organisation esport professionnelle',
    description: 'Découvrez BLACK WARRIORS, une organisation esport Free Fire de la région MENA. Retrouvez les joueurs, les résultats et les actualités de l’équipe.',
  },
  ar: {
    title: 'BLACK WARRIORS | منظمة رياضات إلكترونية محترفة',
    description: 'اكتشف بلاك واريورز، فريق فري فاير للرياضات الإلكترونية في منطقة الشرق الأوسط وشمال أفريقيا. تعرف على اللاعبين والنتائج وآخر أخبار الفريق.',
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
