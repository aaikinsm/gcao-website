import { SankofaGallery } from "@/components/previews/SankofaGallery";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Gallery",
  description:
    "Photos from GCAO events, celebrations, and programs.",
  path: "/gallery",
});

export default function GalleryPage() {
  return <SankofaGallery />;
}
