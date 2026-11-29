"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { delay } from "@/lib/motion";

type Item = { slug: string; title: string; date: string; label: string; href: string };
type Page = { page: number; pageCount: number; items: Item[] };

type Props = {
  lang: "zh" | "en";
  initial: Page;
  labels: { prev: string; next: string; nav: string };
};

const pathFor = (lang: Props["lang"], page: number) =>
  page > 1 ? `${lang === "zh" ? "" : "/en"}/page/${page}` : lang === "zh" ? "/" : "/en";

/** Page number encoded in the current URL (/page/3 or /en/page/3), 1 for the home page. */
const pageFromLocation = () => Number(/\/page\/(\d+)\/?$/.exec(window.location.pathname)?.[1] ?? "1");

/**
 * The home post list with previous / next page links. Switching pages fetches the list as JSON and swaps
 * it in place (updating the address bar), so the rest of the page stays put and nothing replays its
 * entrance animation. The links are real URLs, so they also work without JavaScript.
 */
export function PostPager({ lang, initial, labels }: Props) {
  const [data, setData] = useState(initial);
  const [loading, setLoading] = useState(false);
  // Only the first render plays the staggered entrance; pages swapped in later just appear.
  const [animate, setAnimate] = useState(true);
  const listRef = useRef<HTMLUListElement>(null);
  const request = useRef(0);

  const load = useCallback(
    async (page: number, push: boolean) => {
      const id = ++request.current;
      setLoading(true);
      try {
        const res = await fetch(`/api/posts/${lang}?page=${page}`);
        if (!res.ok) throw new Error(String(res.status));
        const next = (await res.json()) as Page;
        if (id !== request.current) return;
        setAnimate(false);
        setData(next);
        listRef.current?.scrollTo({ top: 0 });
        if (push) window.history.pushState({ page }, "", pathFor(lang, page));
      } catch {
        // Fall back to an ordinary page load.
        window.location.assign(pathFor(lang, page));
      } finally {
        if (id === request.current) setLoading(false);
      }
    },
    [lang],
  );

  useEffect(() => {
    const onPop = () => void load(pageFromLocation(), false);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [load]);

  const go = (page: number) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (page !== data.page) void load(page, true);
  };

  const { page, pageCount, items } = data;
  const rise = (ms: number) => (animate ? { className: "rise", style: delay(ms) } : {});

  return (
    <>
      <ul ref={listRef} className="post-list" aria-busy={loading || undefined}>
        {items.map((post, i) => (
          <li key={post.slug} {...rise(480 + Math.min(i, 12) * 40)}>
            <Link href={post.href} className="post-row">
              <span className="post-title">{post.title}</span>
              <span className="post-leader" aria-hidden="true" />
              <time className="post-date" dateTime={post.date}>
                {post.label}
              </time>
            </Link>
          </li>
        ))}
      </ul>

      {pageCount > 1 && (
        <nav className={animate ? "pager rise" : "pager"} style={animate ? delay(640) : undefined} aria-label={labels.nav}>
          {page > 1 ? (
            <a href={pathFor(lang, page - 1)} rel="prev" onClick={go(page - 1)}>
              <span aria-hidden="true">←</span> {labels.prev}
            </a>
          ) : (
            <span />
          )}
          <span className="pager-count">
            {page} / {pageCount}
          </span>
          {page < pageCount ? (
            <a href={pathFor(lang, page + 1)} rel="next" onClick={go(page + 1)}>
              {labels.next} <span aria-hidden="true">→</span>
            </a>
          ) : (
            <span />
          )}
        </nav>
      )}
    </>
  );
}
