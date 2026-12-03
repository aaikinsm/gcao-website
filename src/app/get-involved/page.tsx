import { SankofaGetInvolved } from "@/components/previews/SankofaGetInvolved";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Get involved",
  description:
    "Volunteer, join as a member, or ask about jobs with the Ghanaian-Canadian Association of Ontario.",
  path: "/get-involved",
});

export default function GetInvolvedPage() {
  return <SankofaGetInvolved />;
}
