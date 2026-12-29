import { pageMetadata } from '@/lib/site-metadata';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return pageMetadata(lang, '/media', {
    title: 'Media | BLACK WARRIORS',
    description: 'Explore tournament images and esports highlights in the BLACK WARRIORS media gallery.',
  });
}

export default function MediaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
