import { SankofaMentalHealth } from "@/components/previews/SankofaMentalHealth";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Mental Health First Aid",
  description:
    "Mental Health First Aid for Africans in the Diaspora: culturally focused courses and training for Black Canadians and African diaspora communities.",
  path: "/programs/health",
});

export default function MentalHealthPage() {
  return <SankofaMentalHealth />;
}
