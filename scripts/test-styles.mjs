import assert from "node:assert/strict";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { withChrome } from "./lib/chrome-cdp.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SPECIMEN_URL = pathToFileURL(path.join(ROOT, "harness", "specimen.html")).href;

function collectTokensAndSurfaces() {
  function parseColorToRgba(str) {
    const c = document.createElement("canvas");
    c.width = 1;
    c.height = 1;
    const ctx = c.getContext("2d");
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = str;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
    return { r, g, b, a: a / 255 };
  }

  function compositeOver(fg, bg) {
    const a = fg.a + bg.a * (1 - fg.a);
    if (a === 0) return { r: 0, g: 0, b: 0, a: 0 };
    return {
      r: (fg.r * fg.a + bg.r * bg.a * (1 - fg.a)) / a,
      g: (fg.g * fg.a + bg.g * bg.a * (1 - fg.a)) / a,
      b: (fg.b * fg.a + bg.b * bg.a * (1 - fg.a)) / a,
      a,
    };
  }

  function relLuminance({ r, g, b }) {
    const lin = [r, g, b].map((v) => {
      const s = v / 255;
      return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
  }

  function contrastRatio(fgStr, bgStr) {
    const bg = parseColorToRgba(bgStr);
    const fg = compositeOver(parseColorToRgba(fgStr), bg);
    const l1 = relLuminance(fg);
    const l2 = relLuminance(bg);
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    return (lighter + 0.05) / (darker + 0.05);
  }

  const bodyCs = getComputedStyle(document.body);
  const proseCs = getComputedStyle(document.getElementById("prose-sample"));
  const navMutedEl = document.querySelector(".tree-item-self:not(.is-active)");
  const navSplitEl = document.querySelector(".mod-left-split");
  const modalEl = document.getElementById("probe-modal");
  const popoverEl = document.getElementById("probe-popover");
  const menuEl = document.getElementById("probe-menu");

  const paperBg = bodyCs.backgroundColor;
  const secondaryBg = getComputedStyle(navSplitEl).backgroundColor;
  const proseColor = proseCs.color;
  const mutedColor = getComputedStyle(navMutedEl).color;

  const modalBg = parseColorToRgba(getComputedStyle(modalEl).backgroundColor);
  const popoverBg = parseColorToRgba(getComputedStyle(popoverEl).backgroundColor);
  const menuCs = getComputedStyle(menuEl);

  return {
    paper: bodyCs.getPropertyValue("--wf-paper").trim(),
    proseContrast: contrastRatio(proseColor, paperBg),
    mutedOnPaperContrast: contrastRatio(mutedColor, paperBg),
    mutedOnSecondaryContrast: contrastRatio(mutedColor, secondaryBg),
    modalAlpha: modalBg.a,
    popoverAlpha: popoverBg.a,
    modalRadius: getComputedStyle(modalEl).borderTopLeftRadius,
    popoverRadius: getComputedStyle(popoverEl).borderTopLeftRadius,
    menuRadius: menuCs.borderTopLeftRadius,
  };
}

await withChrome(async ({ openPage }) => {
  for (const mode of ["light", "dark"]) {
    const page = await openPage(`${SPECIMEN_URL}?theme=${mode}`, { width: 1440, height: 960 });
    const data = await page.evaluate(collectTokensAndSurfaces);
    await page.close();

    assert.equal(
      data.paper,
      mode === "light" ? "#faf9f6" : "#262523",
      `[${mode}] unexpected --wf-paper`
    );
    assert.ok(
      data.proseContrast >= 7.0,
      `[${mode}] prose contrast ${data.proseContrast.toFixed(2)}:1 must be >= 7.0:1`
    );
    assert.ok(
      data.mutedOnPaperContrast >= 4.5,
      `[${mode}] muted text on paper contrast ${data.mutedOnPaperContrast.toFixed(2)}:1 must be >= 4.5:1`
    );
    assert.ok(
      data.mutedOnSecondaryContrast >= 4.5,
      `[${mode}] muted text on secondary contrast ${data.mutedOnSecondaryContrast.toFixed(2)}:1 must be >= 4.5:1`
    );
    assert.equal(data.modalAlpha, 1, `[${mode}] modal background must be strictly opaque (alpha=1)`);
    assert.equal(data.popoverAlpha, 1, `[${mode}] hover popover background must be strictly opaque (alpha=1)`);

    console.log(
      `[test:${mode}] prose=${data.proseContrast.toFixed(2)}:1, muted=${data.mutedOnPaperContrast.toFixed(2)}:1 (sec ${data.mutedOnSecondaryContrast.toFixed(2)}:1), modalAlpha=${data.modalAlpha}`
    );
  }

  console.log("[test] PASS — all offline specimen assertions succeeded");
});
