#!/usr/bin/env node
/**
 * Shrinks the images in your assets folder without changing any filename,
 * so you don't have to touch a single line of site code.
 *
 * Setup (once):   npm i -D sharp
 * Run:            node scripts/optimize-images.mjs                (uses public/assets)
 *                 node scripts/optimize-images.mjs path/to/assets
 *
 * Options:
 *   --dry            show what would happen, change nothing
 *   --max=1600       longest allowed width in pixels (default 1600)
 *   --lossless-png   keep PNG colors exactly (bigger files, no color reduction)
 *
 * Safety: every file is copied to ./assets_original (in the folder you run this
 * from) BEFORE it is changed, and a file is only replaced if the new one is
 * actually smaller. Re-running is safe: the first backup is never overwritten.
 * Photos lose their EXIF data (including GPS location) which is good for a public site.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const opt = (name, fallback) => {
  const hit = args.find((a) => a.startsWith(name + '='));
  return hit ? hit.split('=')[1] : fallback;
};

const dir = path.resolve(args.find((a) => !a.startsWith('--')) ?? 'public/assets');
const backupDir = path.resolve('assets_original');
const DRY = flag('--dry');
const LOSSLESS_PNG = flag('--lossless-png');
const MAX_WIDTH = Number(opt('--max', 1600));
const SKIP_UNDER_KB = 150; // already small enough, leave alone
const SMALL_NAMES = /profile/i; // portraits never need to be wide
const SMALL_WIDTH = 800;

const exts = new Set(['.jpg', '.jpeg', '.png']);
const kb = (n) => (n / 1024).toFixed(0).padStart(6) + ' KB';

async function walk(d) {
  const out = [];
  for (const e of await fs.readdir(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (exts.has(path.extname(e.name).toLowerCase())) out.push(p);
  }
  return out;
}

async function main() {
  try {
    await fs.access(dir);
  } catch {
    console.error(`Folder not found: ${dir}\nPass your assets folder, e.g.  node scripts/optimize-images.mjs public/assets`);
    process.exit(1);
  }

  const files = await walk(dir);
  if (!files.length) return console.log('No jpg/png images found in', dir);

  console.log(`${DRY ? '[DRY RUN] ' : ''}Optimizing ${files.length} images in ${dir}\n`);
  let before = 0;
  let after = 0;

  for (const file of files) {
    const rel = path.relative(dir, file);
    const original = await fs.readFile(file);
    const ext = path.extname(file).toLowerCase();
    const target = SMALL_NAMES.test(path.basename(file)) ? SMALL_WIDTH : MAX_WIDTH;
    const meta = await sharp(original).metadata();

    before += original.length;

    if (original.length < SKIP_UNDER_KB * 1024 && (meta.width ?? 0) <= target) {
      after += original.length;
      console.log(`  skip   ${kb(original.length)}  ${rel}  (already small)`);
      continue;
    }

    let pipe = sharp(original).rotate().resize({ width: target, withoutEnlargement: true });
    pipe =
      ext === '.png'
        ? pipe.png(
            LOSSLESS_PNG
              ? { compressionLevel: 9, effort: 10 }
              : { compressionLevel: 9, palette: true, quality: 80, effort: 10 }
          )
        : pipe.jpeg({ quality: 80, mozjpeg: true });

    const optimized = await pipe.toBuffer();

    if (optimized.length >= original.length) {
      after += original.length;
      console.log(`  keep   ${kb(original.length)}  ${rel}  (no gain)`);
      continue;
    }

    after += optimized.length;
    const saved = Math.round((1 - optimized.length / original.length) * 100);
    console.log(`  ok     ${kb(original.length)} -> ${kb(optimized.length)}  (-${saved}%)  ${rel}`);

    if (!DRY) {
      const backupPath = path.join(backupDir, rel);
      await fs.mkdir(path.dirname(backupPath), { recursive: true });
      try {
        await fs.access(backupPath); // keep the very first backup
      } catch {
        await fs.writeFile(backupPath, original);
      }
      await fs.writeFile(file, optimized);
    }
  }

  const pct = before ? Math.round((1 - after / before) * 100) : 0;
  console.log(`\nTotal: ${(before / 1048576).toFixed(1)} MB -> ${(after / 1048576).toFixed(1)} MB  (-${pct}%)`);
  if (!DRY) console.log(`Originals backed up in: ${backupDir}  (don't deploy that folder)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});