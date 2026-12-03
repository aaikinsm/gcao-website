import { SankofaPartners } from "@/components/previews/SankofaPartners";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Partners and funders",
  description:
    "The funders, agencies, and community organizations that work with GCAO.",
  path: "/partners",
});

export default function PartnersPage() {
  return <SankofaPartners />;
}
