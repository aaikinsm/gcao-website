import { SankofaEvents } from "@/components/previews/SankofaEvents";
import { getPublishedEvents } from "@/lib/events";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Events",
  description:
    "Upcoming gatherings, campaigns, and past events from GCAO across Ontario.",
  path: "/events",
});

export const revalidate = 120;

export default async function EventsPage() {
  const events = await getPublishedEvents();
  return <SankofaEvents events={events} />;
}
