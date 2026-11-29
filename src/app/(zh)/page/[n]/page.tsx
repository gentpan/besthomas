import { notFound, permanentRedirect } from "next/navigation";
import { HomeView, homeMetadata } from "@/components/site/home-view";
import { homePath } from "@/lib/i18n";

export const dynamic = "force-dynamic";

/** /page/2 → 2; anything that is not a plain whole number is not a page. */
const pageNumber = (n: string) => (/^[1-9]\d{0,4}$/.test(n) ? Number(n) : null);

export async function generateMetadata({ params }: PageProps<"/page/[n]">) {
  return homeMetadata("zh", pageNumber((await params).n) ?? 1);
}

export default async function ListPage({ params }: PageProps<"/page/[n]">) {
  const page = pageNumber((await params).n);
  if (page === null) notFound();
  if (page === 1) permanentRedirect(homePath("zh"));
  return <HomeView lang="zh" page={page} />;
}
