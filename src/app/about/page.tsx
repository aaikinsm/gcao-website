import { SankofaAbout } from "@/components/previews/SankofaAbout";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Who we are, our mission and vision, our team, and where support goes at the Ghanaian-Canadian Association of Ontario.",
  path: "/about",
});

export default function AboutPage() {
  return <SankofaAbout />;
}
