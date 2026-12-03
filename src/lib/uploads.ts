import { existsSync } from "node:fs";
import { access, constants, copyFile, mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { slugify } from "@/lib/slug";

const MAX_BYTES = 4 * 1024 * 1024;
type ImageExt = "png" | "jpg" | "webp";
const MIME_TO_EXT: Record<string, ImageExt> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

const MAX_EDGE = 2000;

type UploadFolder = "images" | "publications";

/** The files bundled with each deploy. Read-only fallback; may be replaced on every deploy. */
function bundledRoot() {
  return path.join(process.cwd(), "public");
}

/**
 * Where new uploads are written. Set UPLOAD_DIR to a folder that survives redeploys; without it
 * uploads go into the build folder's public/ directory (fine locally, lost on redeploy in production).
 */
function uploadRoot() {
  const configured = process.env.UPLOAD_DIR?.trim();
  return configured ? path.resolve(configured) : bundledRoot();
}

let warnedEphemeral = false;

/** Create the target folder and confirm it can be written to, or fail with a clear message. */
async function writableUploadDir(folder: UploadFolder) {
  if (process.env.NODE_ENV === "production" && !process.env.UPLOAD_DIR?.trim() && !warnedEphemeral) {
    warnedEphemeral = true;
    console.warn(
      "UPLOAD_DIR is not set: uploads are stored in the build folder and will be lost on redeploy.",
    );
  }
  const dir = path.join(uploadRoot(), folder, "uploads");
  try {
    await mkdir(dir, { recursive: true });
    await access(dir, constants.W_OK);
  } catch {
    console.warn(`The uploads folder for ${folder} cannot be created or written to. Check UPLOAD_DIR.`);
    throw new Error("The uploads folder is not writable. Ask the site admin to check UPLOAD_DIR.");
  }
  return dir;
}

/** Downscale oversized photos and apply EXIF rotation; falls back to the original bytes. */
async function optimizeImage(bytes: Buffer, ext: ImageExt) {
  try {
    const image = sharp(bytes).rotate().resize({
      width: MAX_EDGE,
      height: MAX_EDGE,
      fit: "inside",
      withoutEnlargement: true,
    });
    const out =
      ext === "jpg"
        ? await image.jpeg({ quality: 82, mozjpeg: true }).toBuffer()
        : ext === "webp"
          ? await image.webp({ quality: 82 }).toBuffer()
          : await image.png({ compressionLevel: 9 }).toBuffer();
    return out.length < bytes.length ? out : bytes;
  } catch {
    return bytes;
  }
}

export async function saveCmsImage(file: File | null, existingUrl?: string) {
  if (!file || file.size === 0) {
    return existingUrl ?? "";
  }

  if (file.size > MAX_BYTES) {
    throw new Error("Image must be 4MB or smaller.");
  }

  const ext = MIME_TO_EXT[file.type];
  if (!ext) {
    throw new Error("Use a JPG, PNG, or WebP image.");
  }

  const original = path.basename(file.name).replace(/\.[^.]+$/, "");
  const safe = slugify(original).slice(0, 40);
  const filename = `${Date.now()}-${safe}.${ext}`;
  const dir = await writableUploadDir("images");
  const dest = path.join(dir, filename);
  const bytes = await optimizeImage(Buffer.from(await file.arrayBuffer()), ext);
  await writeFile(dest, bytes);
  return `/images/uploads/${filename}`;
}

export async function saveCmsImageBuffer(
  bytes: Buffer,
  ext: "png" | "jpg" | "webp",
  label = "generated",
) {
  if (bytes.length > MAX_BYTES) {
    throw new Error("Image must be 4MB or smaller.");
  }
  const filename = `${Date.now()}-${slugify(label).slice(0, 40)}.${ext}`;
  const dir = await writableUploadDir("images");
  await writeFile(path.join(dir, filename), await optimizeImage(bytes, ext));
  return `/images/uploads/${filename}`;
}

export async function saveCmsDocument(file: File) {
  if (file.size === 0) throw new Error("Choose a file to attach.");
  if (file.size > MAX_BYTES) throw new Error("Each file must be 4MB or smaller.");

  const bytes = Buffer.from(await file.arrayBuffer());
  const imageExt = MIME_TO_EXT[file.type];
  const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
  if (!imageExt && !isPdf) throw new Error("Attach a JPG, PNG, WebP, or PDF.");
  if (isPdf && !bytes.subarray(0, 5).toString("utf8").startsWith("%PDF-")) {
    throw new Error("That PDF could not be read.");
  }

  const ext = imageExt ?? "pdf";
  const original = path.basename(file.name).replace(/\.[^.]+$/, "");
  const filename = `${Date.now()}-${slugify(original).slice(0, 40) || "file"}.${ext}`;
  const folder = imageExt ? "images" : "publications";
  const dir = await writableUploadDir(folder);
  await writeFile(path.join(dir, filename), imageExt ? await optimizeImage(bytes, imageExt) : bytes);
  return { url: `/${folder}/uploads/${filename}`, filename: file.name || filename };
}

/** Every place a stored upload could live: the persistent folder first, then the bundled copy. */
function uploadCandidates(url: string) {
  if (!url.startsWith("/images/uploads/") && !url.startsWith("/publications/uploads/")) return [];
  if (url.includes("..") || url.includes("\\")) return [];
  const relative = url.replace(/^\/+/, "");
  const roots = [uploadRoot(), bundledRoot()].filter((root, index, all) => all.indexOf(root) === index);
  return roots
    .map((root) => ({ root, file: path.resolve(root, relative) }))
    .filter(({ root, file }) => file.startsWith(root + path.sep))
    .map(({ file }) => file);
}

/** The file on disk for an upload URL, or null when the URL is not an upload or no file exists. */
export function uploadFilePath(url: string) {
  return uploadCandidates(url).find((file) => existsSync(file)) ?? null;
}

export async function copyUploadedFile(url: string) {
  const source = uploadFilePath(url);
  if (!source) return url;
  const ext = path.extname(source);
  const filename = `${Date.now()}-${path.basename(source, ext).slice(0, 40)}${ext}`;
  const folder: UploadFolder = url.startsWith("/publications/uploads/") ? "publications" : "images";
  try {
    const dir = await writableUploadDir(folder);
    await copyFile(source, path.join(dir, filename));
  } catch {
    return url;
  }
  return `/${folder}/uploads/${filename}`;
}

export async function deleteUploadedFile(url: string) {
  for (const file of uploadCandidates(url)) {
    await unlink(file).catch(() => undefined);
  }
}
