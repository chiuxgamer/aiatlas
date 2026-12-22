import { postPath } from "@/data/editorial";
import { latestNews } from "@/lib/news";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

function xml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function GET() {
  const items = latestNews.slice(0, 25).map((post) => {
    const url = siteUrl + postPath(post);
    return `<item><title>${xml(post.title)}</title><link>${xml(url)}</link><guid>${xml(url)}</guid><description>${xml(post.excerpt)}</description><pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate></item>`;
  });
  const body = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>AIAtlas · Noticias de IA</title><link>${siteUrl}/noticias</link><description>Noticias de inteligencia artificial en español.</description><language>es</language>${items.join("")}</channel></rss>`;
  // El canal es para lectores de noticias, no para los resultados de búsqueda.
  return new Response(body, { headers: { "Content-Type": "application/rss+xml; charset=utf-8", "X-Robots-Tag": "noindex" } });
}
