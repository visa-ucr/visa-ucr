import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";

const files = JSON.parse(await readFile(new URL("./photos.json", import.meta.url), "utf8"));
const folder = new URL("../public/club-preview/", import.meta.url);
await mkdir(folder, { recursive: true });
const digest = (bytes) => createHash("sha256").update(bytes).digest("hex");

for (const [name, expected] of Object.entries(files)) {
  if (!/^[a-z0-9-]+\.webp$/.test(name)) throw new Error("Invalid photo name");
  const target = new URL(name, folder);
  try {
    if (digest(await readFile(target)) !== expected) {
      throw new Error("Local photo differs, leaving untouched: " + name);
    }
    continue;
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  const response = await fetch("https://visaucr.com/club-preview/" + name);
  if (!response.ok) throw new Error(name + " HTTP " + response.status);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (digest(bytes) !== expected) throw new Error("Unexpected photo content: " + name);
  await writeFile(target, bytes, { flag: "wx" });
}
console.log(Object.keys(files).length, "website photos ready");
