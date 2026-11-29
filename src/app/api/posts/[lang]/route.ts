import { fail, json } from "@/lib/api";
import { isLang } from "@/lib/i18n";
import { postListPage } from "@/lib/post-pages";

/** One page of the home post list, for switching pages without reloading. GET ?page=2 */
export async function GET(req: Request, ctx: RouteContext<"/api/posts/[lang]">) {
  const { lang } = await ctx.params;
  if (!isLang(lang)) return fail("语言不存在", 404);
  const page = Number(new URL(req.url).searchParams.get("page") ?? "1");
  const data = await postListPage(lang, page);
  return data ? json(data) : fail("页面不存在", 404);
}
