import assert from "node:assert/strict";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { withChrome } from "./lib/chrome-cdp.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SPECIMEN_URL = pathToFileURL(path.join(ROOT, "harness", "specimen.html")).href;

await withChrome(async ({ openPage }) => {
  const lightPage = await openPage(`${SPECIMEN_URL}?theme=light`, { width: 1440, height: 900 });
  const light = await lightPage.evaluate(() => {
    const bodyCs = getComputedStyle(document.body);
    return {
      paper: bodyCs.getPropertyValue("--wf-paper").trim(),
      bgPrimary: bodyCs.backgroundColor,
    };
  });
  await lightPage.close();

  assert.equal(light.paper, "#faf9f6", "Light mode --wf-paper must be #faf9f6");
  assert.equal(light.bgPrimary, "rgb(250, 249, 246)", "Light mode body background must match #faf9f6");

  const darkPage = await openPage(`${SPECIMEN_URL}?theme=dark`, { width: 1440, height: 900 });
  const dark = await darkPage.evaluate(() => {
    const bodyCs = getComputedStyle(document.body);
    return {
      paper: bodyCs.getPropertyValue("--wf-paper").trim(),
      bgPrimary: bodyCs.backgroundColor,
    };
  });
  await darkPage.close();

  assert.equal(dark.paper, "#262523", "Dark mode --wf-paper must be #262523");
  assert.equal(dark.bgPrimary, "rgb(38, 37, 35)", "Dark mode body background must match #262523");

  console.log("[test] PASS — light/dark offline specimen assertions succeeded");
});
