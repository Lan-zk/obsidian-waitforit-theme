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

  function contrastRatioRgba(fgRgba, bgOpaqueRgba) {
    const fg = compositeOver(fgRgba, bgOpaqueRgba);
    const l1 = relLuminance(fg);
    const l2 = relLuminance(bgOpaqueRgba);
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    return (lighter + 0.05) / (darker + 0.05);
  }

  const bodyCs = getComputedStyle(document.body);
  const appCs = getComputedStyle(document.querySelector(".app-container"));
  const proseCs = getComputedStyle(document.getElementById("prose-sample"));
  const navMutedEl = document.querySelector(".tree-item-self:not(.is-active)");
  const navSplitEl = document.querySelector(".mod-left-split");
  const leafEl = document.querySelector('.workspace-leaf-content[data-type="markdown"]');
  const workspaceEl = document.querySelector(".workspace");
  const modalEl = document.getElementById("probe-modal");
  const popoverEl = document.getElementById("probe-popover");
  const menuEl = document.getElementById("probe-menu");
  const calloutEl = document.querySelector(".callout");
  const markEl = document.querySelector("mark");
  const searchMatchEl = document.querySelector(".search-result-file-matched-text");

  const paperBg = parseColorToRgba(bodyCs.backgroundColor);
  const appBg = parseColorToRgba(appCs.backgroundColor);
  const navRawBg = parseColorToRgba(getComputedStyle(navSplitEl).backgroundColor);
  const navEffectiveBg = compositeOver(navRawBg, appBg);

  const proseColor = parseColorToRgba(proseCs.color);
  const mutedColor = parseColorToRgba(getComputedStyle(navMutedEl).color);

  const modalBg = parseColorToRgba(getComputedStyle(modalEl).backgroundColor);
  const popoverBg = parseColorToRgba(getComputedStyle(popoverEl).backgroundColor);

  const leafBeforeCs = getComputedStyle(leafEl, "::before");
  const workspaceAfterCs = getComputedStyle(workspaceEl, "::after");

  const mineralNames = ["red", "orange", "yellow", "green", "cyan", "blue", "purple", "pink"];
  const mineralVars = {};
  for (const name of mineralNames) {
    mineralVars[name] = bodyCs.getPropertyValue(`--color-${name}`).trim();
  }

  const markBg = parseColorToRgba(getComputedStyle(markEl).backgroundColor);
  const searchCs = getComputedStyle(searchMatchEl);
  const searchBg = parseColorToRgba(searchCs.backgroundColor);

  return {
    paper: bodyCs.getPropertyValue("--wf-paper").trim(),
    proseContrast: contrastRatioRgba(proseColor, paperBg),
    mutedOnPaperContrast: contrastRatioRgba(mutedColor, paperBg),
    mutedOnSecondaryContrast: contrastRatioRgba(mutedColor, navEffectiveBg),
    modalAlpha: modalBg.a,
    popoverAlpha: popoverBg.a,
    modalRadius: getComputedStyle(modalEl).borderTopLeftRadius,
    popoverRadius: getComputedStyle(popoverEl).borderTopLeftRadius,
    calloutRadius: getComputedStyle(calloutEl).borderTopLeftRadius,
    menuRadius: getComputedStyle(menuEl).borderTopLeftRadius,
    mineralVars,
    selectionToken: bodyCs.getPropertyValue("--text-selection").trim(),
    markBg,
    searchBg,
    searchBorderBottomWidth: searchCs.borderBottomWidth,
    veilBgImage: leafBeforeCs.backgroundImage,
    veilPointerEvents: leafBeforeCs.pointerEvents,
    grainBgImage: workspaceAfterCs.backgroundImage,
    grainPointerEvents: workspaceAfterCs.pointerEvents,
    grainBgSize: workspaceAfterCs.backgroundSize,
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

    // Zero-radius discipline except 4px floating menus
    assert.equal(data.modalRadius, "0px", `[${mode}] modal radius must be 0px`);
    assert.equal(data.popoverRadius, "0px", `[${mode}] popover radius must be 0px`);
    assert.equal(data.calloutRadius, "0px", `[${mode}] callout radius must be 0px`);
    assert.equal(data.menuRadius, "4px", `[${mode}] floating menu radius must be 4px`);

    // Mineral Ink OKLCH chroma <= 0.08
    for (const [name, raw] of Object.entries(data.mineralVars)) {
      const m = raw.match(/^oklch\(\s*([\d.]+%?)\s+([\d.]+)\s+([\d.]+(?:deg)?)\s*\)$/);
      assert.ok(m, `[${mode}] --color-${name} ("${raw}") must be an oklch(L C H) color`);
      const chroma = Number(m[2]);
      assert.ok(
        chroma <= 0.08,
        `[${mode}] --color-${name} chroma ${chroma} exceeds 0.08 Mineral Ink limit`
      );
    }

    // Highlight & search match assertions
    assert.ok(data.selectionToken.length > 0, `[${mode}] --text-selection must be set`);
    assert.ok(data.markBg.a > 0 && data.markBg.a < 0.5, `[${mode}] mark highlight should be a translucent Mineral Ink wash`);
    assert.notEqual(
      `${data.markBg.r},${data.markBg.g},${data.markBg.b}`,
      "255,255,0",
      `[${mode}] mark must not use browser default neon yellow`
    );
    assert.ok(data.searchBg.a > 0 && data.searchBg.a < 0.5, `[${mode}] search match should be a translucent ochre wash`);
    assert.equal(data.searchBorderBottomWidth, "1px", `[${mode}] search match must have 1px bottom underline`);

    // Veil and grain surface assertions
    assert.ok(
      data.veilBgImage.includes("radial-gradient"),
      `[${mode}] markdown leaf ::before must render radial Veil gradient`
    );
    assert.equal(data.veilPointerEvents, "none", `[${mode}] Veil pseudo-element must not intercept pointer events`);
    assert.ok(
      data.grainBgImage.startsWith('url("data:image/png;base64,'),
      `[${mode}] workspace ::after grain must use an inline data:image/png URI`
    );
    assert.equal(data.grainPointerEvents, "none", `[${mode}] grain pseudo-element must not intercept pointer events`);
    assert.ok(data.grainBgSize.startsWith("120px"), `[${mode}] grain tile size must be 120px`);

    console.log(
      `[test:${mode}] prose=${data.proseContrast.toFixed(2)}:1, muted=${data.mutedOnPaperContrast.toFixed(2)}:1, veil+grain OK`
    );
  }

  console.log("[test] PASS — all offline specimen assertions succeeded");
});
