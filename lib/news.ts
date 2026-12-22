import { newsTopics, type NewsTopic } from "@/data/editorial";
import { news } from "@/data/news";

export const newsPageSize = 12;
export const latestNews = [...news].sort((a, b) =>
  b.publishedAt.localeCompare(a.publishedAt)
  || (b.announcedAt ?? b.publishedAt).localeCompare(a.announcedAt ?? a.publishedAt),
);
export const newsPageCount = Math.max(1, Math.ceil(latestNews.length / newsPageSize));

export function getTopic(slug: string) {
  return newsTopics.find((topic) => topic === slug);
}

export function postsForTopic(topic: NewsTopic) {
  return latestNews.filter((post) => post.topics.includes(topic));
}

/** Un tema con menos noticias es un listado casi vacío: sigue accesible, pero con noindex y fuera del sitemap. */
export const minTopicPosts = 3;
export const isIndexableTopic = (topic: NewsTopic) => postsForTopic(topic).length >= minTopicPosts;

export function newsPagePath(page: number) {
  return page === 1 ? "/noticias" : `/noticias/pagina/${page}`;
}
