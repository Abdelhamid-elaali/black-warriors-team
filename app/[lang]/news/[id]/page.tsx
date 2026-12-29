import { redirect } from 'next/navigation';
import { getGarenaNews } from '@/lib/garena-news';

export default async function ArticlePage({ params }: { params: Promise<{ lang: string; id: string }> }) {
  const { lang, id } = await params;
  const { articles } = await getGarenaNews();
  const article = articles.find((item) => item.id === id || `ff-${item.id}` === id);
  redirect(article?.source ?? `/${['en', 'fr', 'ar'].includes(lang) ? lang : 'en'}/news`);
}
