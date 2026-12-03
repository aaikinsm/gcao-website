import { readFile } from "node:fs/promises";
import path from "node:path";
import { uploadFilePath } from "@/lib/uploads";

const TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".pdf": "application/pdf",
};

/**
 * Serves CMS uploads. They live in UPLOAD_DIR (a folder that survives redeploys) or, as a
 * fallback, in the bundled `public/` folder. Next only serves `public/` files that existed at
 * startup, so this route is what makes new uploads visible without a restart.
 */
export async function serveUpload(prefix: "/images/uploads" | "/publications/uploads", segments: string[]) {
  const url = `${prefix}/${segments.join("/")}`;
  const target = uploadFilePath(url);
  const type = target ? TYPES[path.extname(target).toLowerCase()] : undefined;
  if (!target || !type) return new Response("Not found", { status: 404 });

  try {
    const bytes = await readFile(target);
    return new Response(new Uint8Array(bytes), {
      headers: {
        "Content-Type": type,
        "Content-Length": String(bytes.length),
        "Cache-Control": "public, max-age=3600",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
