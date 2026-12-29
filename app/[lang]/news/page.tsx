import { getGarenaNews } from '@/lib/garena-news';
import { pageMetadata } from '@/lib/site-metadata';
import { ArrowUpRight, Radio } from 'lucide-react';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return pageMetadata(lang, '/news', {
    title: 'Free Fire News | BLACK WARRIORS',
    description: 'Latest official Free Fire announcements, patch notes and esports coverage from Garena.',
  });
}

const copy = {
  en: { title: 'Free Fire News', description: 'The latest announcements and esports coverage directly from Garena.', source: 'Official source', read: 'Read on Garena', saved: 'Showing the last verified snapshot while the official feed is unavailable.' },
  fr: { title: 'Actualités Free Fire', description: 'Les dernières annonces et actualités esport directement de Garena.', source: 'Source officielle', read: 'Lire sur Garena', saved: 'Dernière copie vérifiée affichée pendant une indisponibilité du flux officiel.' },
  ar: { title: 'أخبار فري فاير', description: 'آخر الإعلانات وأخبار الرياضات الإلكترونية من Garena مباشرة.', source: 'المصدر الرسمي', read: 'اقرأ على Garena', saved: 'نعرض آخر نسخة موثقة مؤقتاً عند تعذر الوصول إلى المصدر الرسمي.' },
};

export default async function NewsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = copy[lang as keyof typeof copy] ?? copy.en;
  const { articles, live } = await getGarenaNews();
  const locale = lang === 'ar' ? 'ar-MA' : lang === 'fr' ? 'fr-FR' : 'en-US';
  return (
    <main className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        <header className="mb-12">
          <div className="inline-flex items-center gap-2 text-accent text-sm font-semibold mb-4"><Radio size={18} /> Garena · {t.source}</div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">{t.title}</h1>
          <p className="text-lg text-muted-foreground">{t.description}</p>
          {!live && <p role="status" className="mt-3 text-sm text-muted-foreground">{t.saved}</p>}
        </header>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, index) => (
            <a key={article.id} href={article.source} target="_blank" rel="noopener noreferrer"
              className={`group overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-accent/60 ${index === 0 ? 'lg:col-span-2' : ''}`}>
              <div className="aspect-video overflow-hidden bg-muted">
                <img src={article.image} alt="" loading={index === 0 ? 'eager' : 'lazy'} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-3">
                  <span className="text-accent font-semibold">{article.category}</span>
                  <time dateTime={article.date}>{new Date(article.date + 'T12:00:00Z').toLocaleDateString(locale, { timeZone: 'UTC' })}</time>
                </div>
                <h2 className={`font-bold leading-tight ${index === 0 ? 'text-2xl md:text-3xl' : 'text-xl'}`}>{article.title}</h2>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent">{t.read} <ArrowUpRight size={16} /></span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
