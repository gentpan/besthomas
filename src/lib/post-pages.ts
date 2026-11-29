import "server-only";
import { formatListDate } from "./dates";
import { homePath, postPath, type Lang } from "./i18n";
import { listPosts } from "./posts";
import { getSiteSettings } from "./site";

/** Posts shown on one page of the home list. */
export const PAGE_SIZE = 10;

export type PostListItem = { slug: string; title: string; date: string; label: string; href: string };
export type PostListPage = { page: number; pageCount: number; items: PostListItem[] };

/** URL of one page of the home list: the home page itself for page 1, then /page/2, /en/page/2… */
export const listPagePath = (lang: Lang, page: number) =>
  page > 1 ? `${lang === "zh" ? "" : "/en"}/page/${page}` : homePath(lang);

/** One page of published posts, newest first. Returns null when the page does not exist. */
export async function postListPage(lang: Lang, page: number): Promise<PostListPage | null> {
  const [site, posts] = await Promise.all([getSiteSettings(), listPosts({ lang })]);
  const pageCount = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));
  if (!Number.isInteger(page) || page < 1 || page > pageCount) return null;
  const items = posts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map((p) => ({
    slug: p.slug,
    title: p.title,
    date: p.date,
    label: formatListDate(p.date, site.listDate),
    href: postPath(lang, p.slug),
  }));
  return { page, pageCount, items };
}
