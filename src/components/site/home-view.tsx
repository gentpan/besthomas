import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { feedPath, homePath, projectsPath, UI, type Lang } from "@/lib/i18n";
import { addLinkIcons } from "@/lib/link-icons";
import { renderMarkdown } from "@/lib/markdown";
import { delay } from "@/lib/motion";
import { listPagePath, postListPage } from "@/lib/post-pages";
import { listProjects } from "@/lib/projects";
import { getSiteSettings } from "@/lib/site";
import { PostPager } from "./post-pager";

export async function homeMetadata(lang: Lang, page = 1): Promise<Metadata> {
  const site = await getSiteSettings();
  const { name, description } = site[lang];
  return {
    title: { absolute: name },
    description,
    openGraph: { title: name, description, url: homePath(lang), type: "website", siteName: name },
    twitter: { card: "summary_large_image", title: name, description },
    alternates: {
      canonical: listPagePath(lang, page),
      languages: { "zh-CN": homePath("zh"), en: homePath("en") },
      types: { "application/rss+xml": feedPath(lang) },
    },
  };
}

export async function HomeView({ lang, page = 1 }: { lang: Lang; page?: number }) {
  const [site, list, projects] = await Promise.all([getSiteSettings(), postListPage(lang, page), listProjects(lang)]);
  if (!list) notFound();
  const { name, intro } = site[lang];
  const t = UI[lang];
  const introHtml = addLinkIcons(await renderMarkdown(intro), site.links);

  return (
    <main className="page home-page">
      <h1 className="home-name rise" style={delay(120)}>
        {/* A plain link on purpose: clicking the name reloads the home page in full. */}
        <a href={homePath(lang)}>{name}</a>
      </h1>

      {intro && <div className="intro rise" style={delay(260)} dangerouslySetInnerHTML={{ __html: introHtml }} />}

      {/* Header for the list below, and the way to the projects page (only once there are projects to show). */}
      {projects.items.length > 0 && (
        <nav className="section-nav rise" style={delay(400)} aria-label={t.sections}>
          <Link href={homePath(lang)} aria-current="page">
            {t.posts}
          </Link>
          <Link href={projectsPath(lang)}>{t.projects}</Link>
        </nav>
      )}

      {list.items.length > 0 ? (
        <PostPager lang={lang} initial={list} labels={{ prev: t.prevPage, next: t.nextPage, nav: t.pagesNav }} />
      ) : (
        <p className="empty-note rise" style={delay(480)}>
          {t.noPosts}
        </p>
      )}

      <div className="stars rise" style={delay(700)} aria-hidden="true">
        <span>*</span>
        <span>*</span>
        <span>*</span>
      </div>
    </main>
  );
}
