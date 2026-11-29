import { HomeView, homeMetadata, pageParam } from "@/components/site/home-view";

export const dynamic = "force-dynamic";

export const generateMetadata = () => homeMetadata("en");

export default async function EnglishHomePage({ searchParams }: { searchParams: Promise<{ page?: string | string[] }> }) {
  return <HomeView lang="en" page={pageParam((await searchParams).page)} />;
}
