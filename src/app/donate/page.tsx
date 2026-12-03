import { SankofaDonate } from "@/components/previews/SankofaDonate";
import { stripeConfigured } from "@/lib/stripe";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Donate",
  description:
    "Give once, or monthly, to support GCAO programs for Ghanaian-Canadian communities across Ontario.",
  path: "/donate",
});

export default function DonatePage() {
  return <SankofaDonate configured={stripeConfigured()} />;
}
