// One-time copy of the uploads bundled in the repo (public/*/uploads) into UPLOAD_DIR.
// Never overwrites an existing file, so it is safe to run more than once.
//
//   UPLOAD_DIR=/path/to/persistent/folder npm run migrate:uploads
//
// UPLOAD_DIR can also come from the host's environment settings or from .env.local.
import { copyFile, mkdir, readdir, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const FOLDERS = ["images", "publications"];

async function uploadDirFromEnvFile() {
  try {
    const text = await readFile(path.resolve(process.cwd(), ".env.local"), "utf8");
    for (const line of text.split("\n")) {
      const match = line.match(/^\s*UPLOAD_DIR\s*=\s*(.*)$/);
      if (!match) continue;
      return match[1].trim().replace(/^["']|["']$/g, "");
    }
  } catch {
    // No .env.local on the server; the host's environment settings apply.
  }
  return "";
}

const target = (process.env.UPLOAD_DIR?.trim() || (await uploadDirFromEnvFile())).trim();
if (!target) {
  console.error("UPLOAD_DIR is not set. Set it to the persistent uploads folder, then run again.");
  process.exit(1);
}

const targetRoot = path.resolve(target);
const sourceRoot = path.resolve(process.cwd(), "public");
if (targetRoot === sourceRoot) {
  console.error("UPLOAD_DIR points at the bundled public folder. Choose a folder outside the build.");
  process.exit(1);
}

let copied = 0;
let skipped = 0;

for (const folder of FOLDERS) {
  const from = path.join(sourceRoot, folder, "uploads");
  if (!existsSync(from)) continue;
  const to = path.join(targetRoot, folder, "uploads");
  await mkdir(to, { recursive: true });

  for (const entry of await readdir(from, { withFileTypes: true })) {
    if (!entry.isFile() || entry.name.startsWith(".")) continue;
    const dest = path.join(to, entry.name);
    if (existsSync(dest)) {
      skipped += 1;
      continue;
    }
    await copyFile(path.join(from, entry.name), dest);
    copied += 1;
  }
}

console.log(`Copied ${copied} file(s), skipped ${skipped} that already existed.`);
