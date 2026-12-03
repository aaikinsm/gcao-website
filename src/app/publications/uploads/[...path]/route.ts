import { serveUpload } from "@/lib/upload-serve";

export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  return serveUpload("/publications/uploads", path);
}
