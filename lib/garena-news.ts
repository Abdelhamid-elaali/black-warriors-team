import 'server-only';
import snapshot from '@/data/garena-news-snapshot.json';
import type { NewsArticle } from '@/data/news';

const NEWS_URL = 'https://ff.garena.com/en/news/';

function decodeText(value: string) {
  const named: Record<string, string> = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: '’' };
  return value.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (entity, name: string) => {
    if (name[0] !== '#') return named[name.toLowerCase()] ?? entity;
    const code = name[1]?.toLowerCase() === 'x' ? parseInt(name.slice(2), 16) : Number(name.slice(1));
    return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : entity;
  });
}

export function parseGarenaNews(html: string): NewsArticle[] {
  const articles: NewsArticle[] = [];
  const blocks = html.match(/<li\b[^>]*class="[^"]*news-item[^"]*"[^>]*>[\s\S]*?<\/li>/g) ?? [];
  for (const block of blocks) {
    const id = block.match(/href="\/en\/article\/(\d+)\/"/)?.[1];
    const title = block.match(/<h4[^>]*class="news-title"[^>]*>([\s\S]*?)<\/h4>/)?.[1];
    const date = block.match(/<span[^>]*class="news-time"[^>]*>(\d{2})\/(\d{2})\/(\d{4})<\/span>/);
    const category = block.match(/<span[^>]*class="news-category"[^>]*>([\s\S]*?)<\/span>/)?.[1];
    const image = block.match(/data-src="(https:\/\/cdn\.wildflamestudio\.com\/[^"]+)"/)?.[1];
    if (!id || !title || !date || !image || articles.some((article) => article.id === id)) continue;
    articles.push({
      id, title: decodeText(title.replace(/<[^>]*>/g, '').trim()),
      date: `${date[3]}-${date[2]}-${date[1]}`,
      category: decodeText(category?.trim() || 'News'), image,
      source: `https://ff.garena.com/en/article/${id}/`,
    });
  }
  return articles.sort((a, b) => b.date.localeCompare(a.date));
}

export async function getGarenaNews(): Promise<{ articles: NewsArticle[]; live: boolean }> {
  try {
    const response = await fetch(NEWS_URL, {
      headers: { 'User-Agent': 'Mozilla/5.0' },
      next: { revalidate: 1800 },
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error('Provider unavailable');
    const articles = parseGarenaNews(await response.text());
    if (!articles.length) throw new Error('Provider layout changed');
    return { articles, live: true };
  } catch (error) {
    console.warn('Garena news feed unavailable:', error instanceof Error ? error.message : 'Unknown error');
    return { articles: snapshot, live: false };
  }
}
