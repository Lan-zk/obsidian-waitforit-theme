import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { withChrome } from "./lib/chrome-cdp.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SPECIMEN_URL = pathToFileURL(path.join(ROOT, "harness", "specimen.html")).href;
const OUT_DIR = path.join(ROOT, "harness", "output");

const MATRIX = [
  { name: "specimen-light-1440", query: "?theme=light&sidebar=closed&overlays=hidden", width: 1440, height: 920 },
  { name: "specimen-dark-1440", query: "?theme=dark&sidebar=closed&overlays=hidden", width: 1440, height: 920 },
  { name: "specimen-light-sidebar-1440", query: "?theme=light", width: 1440, height: 960 },
  { name: "specimen-light-800", query: "?theme=light&sidebar=closed&overlays=hidden", width: 800, height: 920 },
];

await withChrome(async ({ openPage }) => {
  for (const item of MATRIX) {
    const page = await openPage(`${SPECIMEN_URL}${item.query}`, {
      width: item.width,
      height: item.height,
      deviceScaleFactor: 2,
    });
    const outPath = path.join(OUT_DIR, `${item.name}.png`);
    await page.screenshot(outPath);
    await page.close();
    console.log(`[shots] saved ${path.relative(ROOT, outPath)}`);
  }
});
