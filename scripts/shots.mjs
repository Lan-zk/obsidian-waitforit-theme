import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { withChrome } from "./lib/chrome-cdp.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SPECIMEN_URL = pathToFileURL(path.join(ROOT, "harness", "specimen.html")).href;
const PROBE_URL = pathToFileURL(path.join(ROOT, "harness", "probe-margin.html")).href;
const BLOCKS_URL = pathToFileURL(path.join(ROOT, "harness", "blocks.html")).href;
const MARKET_URL = pathToFileURL(path.join(ROOT, "harness", "market-preview.html")).href;
const OUT_DIR = path.join(ROOT, "harness", "output");

const MATRIX = [
  { name: "specimen-light-1440", url: `${SPECIMEN_URL}?theme=light&sidebar=closed&overlays=hidden`, width: 1440, height: 920 },
  { name: "specimen-dark-1440", url: `${SPECIMEN_URL}?theme=dark&sidebar=closed&overlays=hidden`, width: 1440, height: 920 },
  { name: "specimen-light-sidebar-1440", url: `${SPECIMEN_URL}?theme=light`, width: 1440, height: 960 },
  { name: "specimen-light-800", url: `${SPECIMEN_URL}?theme=light&sidebar=closed&overlays=hidden`, width: 800, height: 920 },
  { name: "probe-margin-1440", url: PROBE_URL, width: 1440, height: 760 },
  { name: "probe-margin-800", url: PROBE_URL, width: 800, height: 760 },
  { name: "blocks-light-1440", url: BLOCKS_URL, width: 1440, height: 980 },
  { name: "mobile-phone-390", url: PROBE_URL, width: 390, height: 844, mobileClass: true },
];

await withChrome(async ({ openPage }) => {
  for (const item of MATRIX) {
    const page = await openPage(item.url, {
      width: item.width,
      height: item.height,
      deviceScaleFactor: 2,
    });
    if (item.mobileClass) {
      await page.evaluate(() => {
        document.body.classList.add("is-mobile", "is-phone");
      });
    }
    const outPath = path.join(OUT_DIR, `${item.name}.png`);
    await page.screenshot(outPath);
    await page.close();
    console.log(`[shots] saved ${path.relative(ROOT, outPath)}`);
  }

  // Official 512x288 (16:9, 1x scale) Obsidian Community Theme market thumbnail
  const marketPage = await openPage(MARKET_URL, { width: 512, height: 288, deviceScaleFactor: 1 });
  const marketOut = path.join(ROOT, "screenshot.png");
  await marketPage.screenshot(marketOut);
  await marketPage.close();
  console.log(`[shots] saved ${path.relative(ROOT, marketOut)} (512x288)`);
});
