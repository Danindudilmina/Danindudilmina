// Generates responsive WebP variants from assets-src/ into public/images/.
// Run with: npm run images
import sharp from "sharp";
import { readdir, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const SRC = "assets-src";
const OUT = "public/images";
const WIDTHS = [720, 1400];
const manifest = {};

for (const dir of await readdir(SRC)) {
  const files = await readdir(path.join(SRC, dir));
  await mkdir(path.join(OUT, dir), { recursive: true });
  for (const file of files) {
    const name = path.parse(file).name;
    const input = sharp(path.join(SRC, dir, file));
    const meta = await input.metadata();
    const entry = { width: meta.width, height: meta.height, srcset: [] };
    for (const w of WIDTHS) {
      const width = Math.min(w, meta.width);
      const out = `/images/${dir}/${name}-${width}.webp`;
      await sharp(path.join(SRC, dir, file))
        .resize({ width })
        .webp({ quality: 82 })
        .toFile(path.join("public", out));
      entry.srcset.push({ src: out, width });
      if (width === meta.width) break;
    }
    manifest[`${dir}/${name}`] = entry;
  }
}
await writeFile("content/image-manifest.json", JSON.stringify(manifest, null, 2));
console.log(`Optimised ${Object.keys(manifest).length} images`);
