import { SankofaFaq } from "@/components/previews/SankofaFaq";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "FAQ",
  description:
    "Answers about GCAO, membership, volunteering, donating, events, and news.",
  path: "/faq",
});

export default function FaqPage() {
  return <SankofaFaq />;
}
