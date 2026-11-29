import { svgDataUri } from "./svg-icon";

type IconLink = { url: string; icon?: string };

const hostOf = (url: string): string | null => {
  try {
    return new URL(url).host.replace(/^www\./, "").toLowerCase();
  } catch {
    return null;
  }
};

/**
 * Put the footer icon of a social link in front of every link in rendered HTML that points to the same site,
 * e.g. a [GitHub](https://github.com/…) link in the intro gets the GitHub icon. The icon is a CSS mask, so
 * the SVG is never inlined into the page.
 */
export function addLinkIcons(html: string, links: IconLink[]): string {
  const icons = new Map<string, string>();
  for (const l of links) {
    const host = l.url && l.icon ? hostOf(l.url) : null;
    if (host && !icons.has(host)) icons.set(host, svgDataUri(l.icon!));
  }
  if (icons.size === 0) return html;
  return html.replace(/<a\b[^>]*\bhref="(https?:\/\/[^"]+)"[^>]*>/gi, (tag, href: string) => {
    const host = hostOf(href.replace(/&amp;/g, "&"));
    const uri = host ? icons.get(host) : undefined;
    if (!uri) return tag;
    return `${tag}<span class="link-icon" aria-hidden="true" style="--icon:url(&quot;${uri}&quot;)"></span>`;
  });
}
