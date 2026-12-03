import { SankofaContact } from "@/components/previews/SankofaContact";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Reach GCAO at 10 Belfield Rd, Toronto, by phone at 1-416-243-2003, or at info@gcaocanada.org.",
  path: "/contact",
});

export default function ContactPage() {
  return <SankofaContact />;
}
