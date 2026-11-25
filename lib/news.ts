import { newestPosts, newsTopics, type NewsTopic } from "@/data/editorial";
import { news } from "@/data/news";

export const newsPageSize = 12;
export const latestNews = newestPosts(news);
export const newsPageCount = Math.max(1, Math.ceil(latestNews.length / newsPageSize));

export function getTopic(slug: string) {
  return newsTopics.find((topic) => topic === slug);
}

export function postsForTopic(topic: NewsTopic) {
  return latestNews.filter((post) => post.topics.includes(topic));
}

export function newsPagePath(page: number) {
  return page === 1 ? "/noticias" : `/noticias/pagina/${page}`;
}
