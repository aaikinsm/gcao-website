import { SankofaNews } from "@/components/previews/SankofaNews";
import { getPublishedNews } from "@/lib/news";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "News and publications",
  description:
    "News, community updates, newsletters, and annual reports from GCAO.",
  path: "/news",
});

export const revalidate = 120;

export default async function NewsPage() {
  const articles = await getPublishedNews();
  return <SankofaNews articles={articles} />;
}
