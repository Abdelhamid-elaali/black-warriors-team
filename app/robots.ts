import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site-metadata';

const DOMAIN = SITE_URL;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/private/'],
    },
    sitemap: `${DOMAIN}/sitemap.xml`,
  };
}
