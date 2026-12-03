import { SankofaPrograms } from "@/components/previews/SankofaPrograms";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Programs",
  description:
    "Education, community wings, health and wellness, and advocacy programs serving Ghanaian-Canadians across Ontario.",
  path: "/programs",
});

export default function ProgramsPage() {
  return <SankofaPrograms />;
}
