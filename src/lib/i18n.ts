/** Languages of the public site. Chinese lives at /, English at /en. Safe to import from client code. */

import type { ProjectKind } from "./project-kinds";

export const LANGS = ["zh", "en"] as const;
export type Lang = (typeof LANGS)[number];

export const DEFAULT_LANG: Lang = "zh";

export const isLang = (value: unknown): value is Lang => value === "zh" || value === "en";

export const otherLang = (lang: Lang): Lang => (lang === "zh" ? "en" : "zh");

/** BCP 47 tags for lang attributes and hreflang. */
export const HTML_LANG: Record<Lang, string> = { zh: "zh-CN", en: "en" };

export const LANG_NAME: Record<Lang, string> = { zh: "中文", en: "English" };

export const homePath = (lang: Lang) => (lang === "zh" ? "/" : "/en");

export const postPath = (lang: Lang, slug: string) => (lang === "zh" ? `/${slug}` : `/en/${slug}`);

export const feedPath = (lang: Lang) => (lang === "zh" ? "/feed.xml" : "/en/feed.xml");

/** Path segment of the projects page (reserved, so no post can take it). */
export const PROJECTS_SEGMENT = "projects";

export const projectsPath = (lang: Lang) => (lang === "zh" ? `/${PROJECTS_SEGMENT}` : `/en/${PROJECTS_SEGMENT}`);

export const UI = {
  zh: {
    noPosts: "还没有文章。",
    older: "上一篇",
    newer: "下一篇",
    moreNav: "更多文章",
    socialNav: "社交链接",
    draft: "草稿 · 仅你可见",
    words: (n: number) => `${n.toLocaleString("zh-CN")} 字`,
    readingTime: (m: number) => `约 ${m} 分钟`,
    like: "喜欢",
    likeAria: (n: number) => `喜欢这篇文章，已有 ${n} 人喜欢`,
    likedAria: (n: number) => `已喜欢，共 ${n} 人喜欢。再点一次取消`,
    notFoundTitle: "页面不存在",
    notFoundBody: "这篇文章可能已经被删除，或者地址改了。",
    backHome: "回到首页",
    switchTo: "EN",
    switchAria: "Read in English",
    home: "首页",
    contents: "目录",
    backToTop: "回到顶部",
    viewImage: "查看大图",
    imageViewer: "图片浏览",
    prevImage: "上一张",
    nextImage: "下一张",
    sections: "栏目",
    prevPage: "上一页",
    nextPage: "下一页",
    pagesNav: "文章分页",
    posts: "文章",
    projects: "项目",
    noProjects: "还没有项目。",
    source: "源码",
    projectsDescription: (name: string) => `${name} 做过的项目`,
    kinds: { website: "网站", app: "App", extension: "Chrome 插件", other: "其他" } satisfies Record<ProjectKind, string>,
  },
  en: {
    noPosts: "No posts yet.",
    older: "Previous",
    newer: "Next",
    moreNav: "More posts",
    socialNav: "Social links",
    draft: "Draft · only visible to you",
    words: (n: number) => `${n.toLocaleString("en-US")} words`,
    readingTime: (m: number) => `${m} min read`,
    like: "Like",
    likeAria: (n: number) => `Like this post. ${n} ${n === 1 ? "like" : "likes"} so far`,
    likedAria: (n: number) => `Liked. ${n} ${n === 1 ? "like" : "likes"}. Click again to undo`,
    notFoundTitle: "Page not found",
    notFoundBody: "This post may have been removed or moved.",
    backHome: "Back to home",
    switchTo: "中文",
    switchAria: "阅读中文版",
    home: "Home",
    contents: "Contents",
    backToTop: "Back to top",
    viewImage: "View larger",
    imageViewer: "Image viewer",
    prevImage: "Previous image",
    nextImage: "Next image",
    sections: "Sections",
    prevPage: "Newer",
    nextPage: "Older",
    pagesNav: "Post pages",
    posts: "Writing",
    projects: "Projects",
    noProjects: "No projects yet.",
    source: "Source",
    projectsDescription: (name: string) => `Things ${name} has made`,
    kinds: { website: "Websites", app: "Apps", extension: "Chrome extensions", other: "Other" } satisfies Record<ProjectKind, string>,
  },
} satisfies Record<Lang, Record<string, unknown>>;

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** Article date line: "2026 年 10 月 19 日" / "October 19, 2026". */
export function formatLongDate(date: string, lang: Lang): string {
  const [y, m, d] = date.split("-").map(Number);
  return lang === "zh" ? `${y} 年 ${m} 月 ${d} 日` : `${MONTHS[m - 1]} ${d}, ${y}`;
}
