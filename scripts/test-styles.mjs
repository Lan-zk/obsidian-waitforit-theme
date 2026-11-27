import assert from "node:assert/strict";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { withChrome } from "./lib/chrome-cdp.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SPECIMEN_URL = pathToFileURL(path.join(ROOT, "harness", "specimen.html")).href;
const PROBE_URL = pathToFileURL(path.join(ROOT, "harness", "probe-margin.html")).href;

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
  const renderedCs = getComputedStyle(document.querySelector(".markdown-rendered"));
  const proseEl = document.getElementById("prose-sample");
  const proseCs = getComputedStyle(proseEl);
  const emCs = getComputedStyle(proseEl.querySelector("em"));
  const kaitiBoldCs = getComputedStyle(proseEl.querySelector("em strong"));
  const h1Cs = getComputedStyle(document.querySelector(".markdown-rendered h1"));
  const h2Cs = getComputedStyle(document.querySelector(".markdown-rendered h2"));
  const h3Cs = getComputedStyle(document.querySelector(".markdown-rendered h3"));
  const h4Cs = getComputedStyle(document.querySelector(".markdown-rendered h4"));
  const h5Cs = getComputedStyle(document.querySelector(".markdown-rendered h5"));
  const h6Cs = getComputedStyle(document.querySelector(".markdown-rendered h6"));
  const codeCs = getComputedStyle(document.querySelector(".markdown-rendered code"));

  const internalLinkEl = document.querySelector("a.internal-link:not(.is-unresolved)");
  const externalLinkEl = document.querySelector("a.external-link");
  const unresolvedLinkEl = document.querySelector("a.internal-link.is-unresolved");

  const internalLinkCs = getComputedStyle(internalLinkEl);
  const externalLinkCs = getComputedStyle(externalLinkEl);
  const externalAfterCs = getComputedStyle(externalLinkEl, "::after");
  const unresolvedLinkCs = getComputedStyle(unresolvedLinkEl);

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
    // Step 9 typography & link assertions
    fontSynthesisStyle: bodyCs.fontSynthesisStyle,
    fontSynthesisWeight: bodyCs.fontSynthesisWeight,
    uiFontFamily: bodyCs.fontFamily,
    proseFontFamily: proseCs.fontFamily,
    emFontFamily: emCs.fontFamily,
    emFontStyle: emCs.fontStyle,
    kaitiBoldWeight: kaitiBoldCs.fontWeight,
    codeFontFamily: codeCs.fontFamily,
    textAutospace: renderedCs.textAutospace,
    textSpacingTrim: renderedCs.textSpacingTrim,
    h1Style: h1Cs.fontStyle,
    h1Weight: h1Cs.fontWeight,
    h2Style: h2Cs.fontStyle,
    h2FontFamily: h2Cs.fontFamily,
    h3Style: h3Cs.fontStyle,
    h4Caps: h4Cs.fontVariantCaps,
    h5Caps: h5Cs.fontVariantCaps,
    h6Caps: h6Cs.fontVariantCaps,
    internalLinkColor: internalLinkCs.color,
    internalLinkStyle: internalLinkCs.textDecorationStyle,
    externalLinkColor: externalLinkCs.color,
    externalLinkStyle: externalLinkCs.textDecorationStyle,
    externalAfterContent: externalAfterCs.content,
    unresolvedLinkStyle: unresolvedLinkCs.textDecorationStyle,
    proseRawColor: proseCs.color,
    fontsLoaded: {
      etBookRoman: document.fonts.check('16px "ET Book"'),
      etBookItalic: document.fonts.check('italic 16px "ET Book"'),
      commitMono: document.fonts.check('16px "Commit Mono"'),
    },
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
    assert.ok(data.veilBgImage.includes("radial-gradient"), `[${mode}] markdown leaf ::before must render radial Veil`);
    assert.equal(data.veilPointerEvents, "none", `[${mode}] Veil pseudo-element must not intercept pointer events`);
    assert.ok(data.grainBgImage.startsWith('url("data:image/png;base64,'), `[${mode}] grain must use inline data URI`);
    assert.equal(data.grainPointerEvents, "none", `[${mode}] grain must not intercept pointer events`);
    assert.ok(data.grainBgSize.startsWith("120px"), `[${mode}] grain tile size must be 120px`);

    // Typography & synthesis assertions
    assert.equal(data.fontSynthesisStyle, "none", `[${mode}] font-synthesis-style must be none`);
    assert.equal(data.fontSynthesisWeight, "auto", `[${mode}] font-synthesis-weight must be auto`);
    assert.ok(data.fontsLoaded.etBookRoman, `[${mode}] Base64 ET Book Roman must decode in browser`);
    assert.ok(data.fontsLoaded.etBookItalic, `[${mode}] Base64 ET Book Italic must decode in browser`);
    assert.ok(data.fontsLoaded.commitMono, `[${mode}] Base64 Commit Mono must decode in browser`);

    assert.ok(
      data.proseFontFamily.startsWith('"ET Book"') && data.proseFontFamily.includes("Songti SC"),
      `[${mode}] prose stack must start with ET Book followed by CJK Songti: ${data.proseFontFamily}`
    );
    assert.ok(
      data.emFontFamily.startsWith('"ET Book"') && data.emFontFamily.includes("Kaiti SC"),
      `[${mode}] emphasis stack must start with ET Book followed by CJK Kaiti: ${data.emFontFamily}`
    );
    assert.equal(data.emFontStyle, "italic", `[${mode}] emphasis must set font-style: italic`);
    assert.equal(data.kaitiBoldWeight, "700", `[${mode}] bold inside Kaiti emphasis must retain weight 700`);
    assert.ok(data.codeFontFamily.startsWith('"Commit Mono"'), `[${mode}] code must start with Commit Mono`);
    assert.ok(data.uiFontFamily.startsWith('"Gill Sans"'), `[${mode}] UI stack must start with Gill Sans`);

    // D1b-A CJK-Latin spacing
    assert.equal(data.textAutospace, "normal", `[${mode}] text-autospace must default to normal`);
    assert.equal(data.textSpacingTrim, "space-first", `[${mode}] text-spacing-trim must default to space-first`);

    // Heading hierarchy
    assert.equal(data.h1Style, "normal", `[${mode}] H1 must be upright`);
    assert.equal(data.h1Weight, "400", `[${mode}] H1 weight must be 400`);
    assert.equal(data.h2Style, "italic", `[${mode}] H2 must be italic/Kaiti`);
    assert.ok(data.h2FontFamily.includes("Kaiti SC"), `[${mode}] H2 must map CJK to Kaiti`);
    assert.equal(data.h3Style, "italic", `[${mode}] H3 must be italic/Kaiti`);
    assert.equal(data.h4Caps, "small-caps", `[${mode}] H4 must use small-caps`);
    assert.equal(data.h5Caps, "small-caps", `[${mode}] H5 must use small-caps`);
    assert.equal(data.h6Caps, "small-caps", `[${mode}] H6 must use small-caps`);

    // Three-state monochrome links
    assert.equal(data.internalLinkColor, data.proseRawColor, `[${mode}] internal link must match ink color`);
    assert.equal(data.internalLinkStyle, "solid", `[${mode}] internal link underline must be solid`);
    assert.equal(data.externalLinkColor, data.proseRawColor, `[${mode}] external link must match ink color`);
    assert.equal(data.externalLinkStyle, "dotted", `[${mode}] external link underline must be dotted`);
    assert.ok(data.externalAfterContent.includes("\u2197"), `[${mode}] external link ::after must include ↗`);
    assert.equal(data.unresolvedLinkStyle, "dashed", `[${mode}] unresolved link underline must be dashed`);

    console.log(
      `[test:${mode}] prose=${data.proseContrast.toFixed(2)}:1, fonts+kaiti+h1..h6+links+autospace OK`
    );
  }

  // Probe A + B reading-view & Live Preview geometry sanity check
  const wideProbe = await openPage(PROBE_URL, { width: 1440, height: 920 });
  const wideGeom = await wideProbe.evaluate(() => {
    const sizer = document.querySelector(".markdown-preview-sizer").getBoundingClientRect();
    const p1 = document.getElementById("main-p1").getBoundingClientRect();
    const p2 = document.getElementById("main-p2").getBoundingClientRect();
    const m1 = document.getElementById("margin-1").getBoundingClientRect();
    const m2 = document.getElementById("margin-2").getBoundingClientRect();
    const lpContent = document.getElementById("lp-cm-content").getBoundingClientRect();
    const lpMargin = document.getElementById("lp-margin-1").getBoundingClientRect();
    const lpLine = document.getElementById("lp-line-after");
    const range = document.createRange();
    range.selectNodeContents(lpLine);
    const lpTextRect = range.getBoundingClientRect();
    return {
      vw: window.innerWidth,
      sizerLeft: sizer.left,
      sizerRight: sizer.right,
      p1Width: p1.width,
      p2Width: p2.width,
      p1Right: p1.right,
      m1Left: m1.left,
      m1Right: m1.right,
      m1Bottom: m1.bottom,
      m2Top: m2.top,
      lpContentRight: lpContent.right,
      lpContentWidth: lpContent.width,
      lpMarginLeft: lpMargin.left,
      lpTextWidth: lpTextRect.width,
    };
  });
  await wideProbe.close();
  assert.ok(
    Math.abs(wideGeom.sizerLeft - (wideGeom.vw - wideGeom.sizerRight)) <= 2,
    `Wide probe: Main Column must stay strictly centered (left=${wideGeom.sizerLeft}, rightGap=${wideGeom.vw - wideGeom.sizerRight})`
  );
  assert.ok(wideGeom.m1Left >= wideGeom.p1Right + 24, "Wide probe (RV): margin-1 must sit in natural right Margin Track");
  assert.ok(Math.abs(wideGeom.p2Width - wideGeom.p1Width) <= 2, "Wide probe (RV): paragraph beside margin note must not be narrowed");
  assert.ok(wideGeom.m1Right <= wideGeom.vw - 12, "Wide probe (RV): margin-1 must not clip at right viewport edge");
  assert.ok(wideGeom.m2Top >= wideGeom.m1Bottom - 1, "Wide probe (RV): consecutive margin notes must not overlap");
  assert.ok(
    wideGeom.lpMarginLeft >= wideGeom.lpContentRight + 24,
    `Wide probe (LP): lp-margin-1 (${wideGeom.lpMarginLeft}) must sit outside .cm-content (${wideGeom.lpContentRight}) despite margin: 0 !important`
  );
  assert.ok(
    wideGeom.lpTextWidth > wideGeom.lpContentWidth * 0.85,
    `Wide probe (LP): .cm-line text width (${wideGeom.lpTextWidth}) must not be dented by floated margin note (${wideGeom.lpContentWidth})`
  );

  const narrowProbe = await openPage(PROBE_URL, { width: 960, height: 800 });
  const narrowGeom = await narrowProbe.evaluate(() => {
    const sizer = document.querySelector(".markdown-preview-sizer").getBoundingClientRect();
    const p1 = document.getElementById("main-p1").getBoundingClientRect();
    const m1 = document.getElementById("margin-1").getBoundingClientRect();
    return {
      vw: window.innerWidth,
      sizerLeft: sizer.left,
      sizerRight: sizer.right,
      p1Left: p1.left,
      m1Left: m1.left,
      m1Top: m1.top,
      p1Bottom: p1.bottom,
    };
  });
  await narrowProbe.close();
  assert.ok(
    Math.abs(narrowGeom.sizerLeft - (narrowGeom.vw - narrowGeom.sizerRight)) <= 2,
    "Narrow probe (<74em): Main Column must remain strictly centered"
  );
  assert.ok(Math.abs(narrowGeom.m1Left - narrowGeom.p1Left) < 2, "Narrow probe (<74em): margin-1 must collapse inline");
  assert.ok(narrowGeom.m1Top >= narrowGeom.p1Bottom - 1, "Narrow probe (<74em): margin-1 must flow below paragraph");

  console.log("[test:probes] Centered Main Column + >=74em outer right Margin Track & <74em collapse OK");
  console.log("[test] PASS — all offline specimen assertions succeeded");
});
