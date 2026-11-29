import { HomeView, homeMetadata, pageParam } from "@/components/site/home-view";

export const dynamic = "force-dynamic";

export const generateMetadata = () => homeMetadata("zh");

export default async function HomePage({ searchParams }: { searchParams: Promise<{ page?: string | string[] }> }) {
  return <HomeView lang="zh" page={pageParam((await searchParams).page)} />;
}
