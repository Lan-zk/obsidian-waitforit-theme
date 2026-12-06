import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { withChrome } from "./lib/chrome-cdp.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SPECIMEN_URL = pathToFileURL(path.join(ROOT, "harness", "specimen.html")).href;
const MARGIN_URL = pathToFileURL(path.join(ROOT, "harness", "probe-margin.html")).href;
const BLOCKS_URL = pathToFileURL(path.join(ROOT, "harness", "blocks.html")).href;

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
    toggleRadius: bodyCs.getPropertyValue("--toggle-radius").trim(),
    checkboxRadius: bodyCs.getPropertyValue("--checkbox-radius").trim(),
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
  // 1. 0.1.0 Paper, Ink, Surfaces, Typography & Links
  for (const mode of ["light", "dark"]) {
    const page = await openPage(`${SPECIMEN_URL}?theme=${mode}`, { width: 1440, height: 960 });
    const data = await page.evaluate(collectTokensAndSurfaces);
    await page.close();

    assert.equal(data.paper, mode === "light" ? "#faf9f6" : "#262523", `[${mode}] unexpected --wf-paper`);
    assert.ok(data.proseContrast >= 7.0, `[${mode}] prose contrast ${data.proseContrast.toFixed(2)}:1 < 7.0:1`);
    assert.ok(data.mutedOnPaperContrast >= 4.5, `[${mode}] muted contrast < 4.5:1`);
    assert.ok(data.mutedOnSecondaryContrast >= 4.5, `[${mode}] muted on secondary < 4.5:1`);
    assert.equal(data.modalAlpha, 1, `[${mode}] modal must be opaque`);
    assert.equal(data.popoverAlpha, 1, `[${mode}] popover must be opaque`);

    assert.equal(data.modalRadius, "0px");
    assert.equal(data.popoverRadius, "0px");
    assert.equal(data.calloutRadius, "0px");
    assert.equal(data.menuRadius, "4px");
    assert.equal(data.toggleRadius, "18px");
    assert.equal(data.checkboxRadius, "0px");

    for (const [name, raw] of Object.entries(data.mineralVars)) {
      const m = raw.match(/^oklch\(\s*([\d.]+%?)\s+([\d.]+)\s+([\d.]+(?:deg)?)\s*\)$/);
      assert.ok(m, `[${mode}] --color-${name} must be oklch()`);
      assert.ok(Number(m[2]) <= 0.08, `[${mode}] --color-${name} chroma > 0.08`);
    }

    assert.ok(data.selectionToken.length > 0);
    assert.ok(data.markBg.a > 0 && data.markBg.a < 0.5);
    assert.ok(data.searchBg.a > 0 && data.searchBg.a < 0.5);
    assert.equal(data.searchBorderBottomWidth, "1px");

    assert.ok(data.veilBgImage.includes("radial-gradient"));
    assert.equal(data.veilPointerEvents, "none");
    assert.ok(data.grainBgImage.startsWith('url("data:image/png;base64,'));
    assert.equal(data.grainPointerEvents, "none");
    assert.ok(data.grainBgSize.startsWith("120px"));

    assert.equal(data.fontSynthesisStyle, "none");
    assert.equal(data.fontSynthesisWeight, "auto");
    assert.ok(data.fontsLoaded.etBookRoman && data.fontsLoaded.etBookItalic && data.fontsLoaded.commitMono);
    assert.ok(data.proseFontFamily.startsWith('"ET Book"') && data.proseFontFamily.includes("Songti SC"));
    assert.ok(data.emFontFamily.startsWith('"ET Book"') && data.emFontFamily.includes("Kaiti SC"));
    assert.equal(data.emFontStyle, "italic");
    assert.equal(data.kaitiBoldWeight, "700");
    assert.ok(data.codeFontFamily.startsWith('"Commit Mono"'));
    assert.ok(data.uiFontFamily.startsWith('"Gill Sans"'));
    assert.equal(data.textAutospace, "normal");
    assert.equal(data.textSpacingTrim, "space-first");

    assert.equal(data.h1Style, "normal");
    assert.equal(data.h1Weight, "400");
    assert.equal(data.h2Style, "italic");
    assert.equal(data.h3Style, "italic");
    assert.equal(data.h4Caps, "small-caps");
    assert.equal(data.h5Caps, "small-caps");
    assert.equal(data.h6Caps, "small-caps");

    assert.equal(data.internalLinkColor, data.proseRawColor);
    assert.equal(data.internalLinkStyle, "solid");
    assert.equal(data.externalLinkColor, data.proseRawColor);
    assert.equal(data.externalLinkStyle, "dotted");
    assert.ok(data.externalAfterContent.includes("\u2197"));
    assert.equal(data.unresolvedLinkStyle, "dashed");

    console.log(`[test:${mode}] 0.1.0 tokens, surfaces, typography & links OK`);
  }

  // 2. 0.2.0 Wide Viewport (1600px): Centered Main Column + Outer Marginalia + Edit Fallback + Fullwidth + Nested Isolation
  const widePage = await openPage(MARGIN_URL, { width: 1600, height: 1100 });
  const wide = await widePage.evaluate(() => {
    const sizer = document.getElementById("rv-sizer").getBoundingClientRect();
    const p1 = document.getElementById("main-p1").getBoundingClientRect();
    const p2 = document.getElementById("main-p2").getBoundingClientRect();
    const m1 = document.getElementById("margin-1").getBoundingClientRect();
    const m2 = document.getElementById("margin-2").getBoundingClientRect();
    const m2TitleDisplay = getComputedStyle(document.getElementById("margin-2-title")).display;
    const sn1 = document.getElementById("sidenote-1").getBoundingClientRect();
    const sn1Before = getComputedStyle(document.getElementById("sidenote-1"), "::before").content;

    const rvWideTable = document.getElementById("rv-wide-table").getBoundingClientRect();
    const rvWideCallout = document.getElementById("rv-wide-callout").getBoundingClientRect();
    const stdCaption = document.getElementById("rv-std-caption").getBoundingClientRect();
    const stdCaptionFloat = getComputedStyle(document.getElementById("rv-std-caption")).cssFloat;
    const wideCaption = document.getElementById("rv-wide-caption").getBoundingClientRect();
    const wideCaptionFloat = getComputedStyle(document.getElementById("rv-wide-caption")).cssFloat;

    const embedBox = document.getElementById("nested-embed").getBoundingClientRect();
    const embedMargin = document.getElementById("embed-margin").getBoundingClientRect();
    const embedMarginFloat = getComputedStyle(document.getElementById("embed-margin")).cssFloat;

    const canvasBox = document.getElementById("nested-canvas").getBoundingClientRect();
    const canvasMargin = document.getElementById("canvas-margin").getBoundingClientRect();
    const canvasMarginFloat = getComputedStyle(document.getElementById("canvas-margin")).cssFloat;

    const popoverBox = document.getElementById("root-hover-popover").getBoundingClientRect();
    const popoverMargin = document.getElementById("popover-margin").getBoundingClientRect();
    const popoverMarginFloat = getComputedStyle(document.getElementById("popover-margin")).cssFloat;

    const lpContent = document.getElementById("lp-cm-content").getBoundingClientRect();
    const lpMarginUnfocused = document.getElementById("lp-margin-unfocused").getBoundingClientRect();
    const lpMarginActive = document.getElementById("lp-margin-active").getBoundingClientRect();
    const lpWideTable = document.getElementById("lp-wide-table").getBoundingClientRect();
    const lpLine = document.getElementById("lp-line-after");
    const range = document.createRange();
    range.selectNodeContents(lpLine);
    const lpTextWidth = range.getBoundingClientRect().width;

    // Also test disabling Readable Line Length
    document.getElementById("rv-view").classList.remove("is-readable-line-width");
    const fullLineWidth = document.getElementById("rv-sizer").getBoundingClientRect().width;
    document.getElementById("rv-view").classList.add("is-readable-line-width");

    return {
      vw: window.innerWidth,
      sizerLeft: sizer.left,
      sizerRight: sizer.right,
      sizerWidth: sizer.width,
      p1Width: p1.width,
      p2Width: p2.width,
      p1Right: p1.right,
      m1Left: m1.left,
      m1Right: m1.right,
      m1Bottom: m1.bottom,
      m2Top: m2.top,
      m2Bottom: m2.bottom,
      m2TitleDisplay,
      sn1Left: sn1.left,
      sn1Before,
      rvWideTableTop: rvWideTable.top,
      rvWideTableLeft: rvWideTable.left,
      rvWideTableRight: rvWideTable.right,
      rvWideTableWidth: rvWideTable.width,
      rvWideCalloutWidth: rvWideCallout.width,
      stdCaptionLeft: stdCaption.left,
      stdCaptionFloat,
      wideCaptionLeft: wideCaption.left,
      wideCaptionFloat,
      embedBoxRight: embedBox.right,
      embedMarginRight: embedMargin.right,
      embedMarginFloat,
      canvasBoxRight: canvasBox.right,
      canvasMarginRight: canvasMargin.right,
      canvasMarginFloat,
      popoverBoxRight: popoverBox.right,
      popoverMarginRight: popoverMargin.right,
      popoverMarginFloat,
      lpContentLeft: lpContent.left,
      lpContentRight: lpContent.right,
      lpContentWidth: lpContent.width,
      lpMarginUnfocusedLeft: lpMarginUnfocused.left,
      lpMarginActiveLeft: lpMarginActive.left,
      lpMarginActiveWidth: lpMarginActive.width,
      lpWideTableLeft: lpWideTable.left,
      lpWideTableRight: lpWideTable.right,
      lpWideTableWidth: lpWideTable.width,
      lpTextWidth,
      fullLineWidth,
    };
  });
  await widePage.close();

  // Centered Main Column
  assert.ok(Math.abs(wide.sizerLeft - (wide.vw - wide.sizerRight)) <= 2, "1600px: Main Column must stay strictly centered");
  assert.ok(wide.fullLineWidth > wide.sizerWidth + 300, "Disabling .is-readable-line-width must expand to full width");

  // Outer right Margin Track (RV + Sidenote + MAR-04 Captions + LP unfocused)
  assert.ok(wide.m1Left >= wide.p1Right + 24, "1600px (RV): margin-1 must float into right Margin Track");
  assert.ok(wide.sn1Left >= wide.p1Right + 24, "1600px (RV): .sidenote must float into right Margin Track");
  assert.equal(wide.stdCaptionFloat, "right", "1600px (RV): MAR-04 standard image caption must float right");
  assert.ok(wide.stdCaptionLeft >= wide.p1Right + 24, "1600px (RV): MAR-04 standard image caption must enter Margin Track");
  assert.equal(wide.wideCaptionFloat, "none", "1600px (RV): MAR-04 #full image caption must stay below image");
  assert.ok(wide.m2Top >= wide.m1Bottom - 1, "1600px (RV): consecutive margin notes must not overlap");
  assert.ok(wide.rvWideTableTop >= wide.m2Bottom - 1, "1600px (RV): Fullwidth Block must clear floated marginalia");
  assert.equal(wide.m2TitleDisplay, "none", "1600px (RV): collapsible margin title hidden when floated wide");
  assert.ok(Math.abs(wide.p2Width - wide.p1Width) <= 2, "1600px (RV): prose width must not be narrowed");

  assert.ok(wide.lpMarginUnfocusedLeft >= wide.lpContentRight + 24, "1600px (LP): unfocused margin note must float outside .cm-content");
  assert.ok(wide.lpTextWidth > wide.lpContentWidth * 0.85, "1600px (LP): prose line must not be dented");

  // Live Preview .cm-active edit-state fallback
  assert.ok(Math.abs(wide.lpMarginActiveLeft - wide.lpContentLeft) <= 2, "1600px (LP): .cm-active margin note must return inline for editing");
  assert.ok(Math.abs(wide.lpMarginActiveWidth - wide.lpContentWidth) <= 2, "1600px (LP): .cm-active margin note must take Main Column width");

  // Symmetric Fullwidth Blocks (RV & LP)
  assert.ok(wide.rvWideTableWidth > wide.sizerWidth + 200, "1600px (RV): .table-wide must expand beyond Main Column");
  assert.ok(
    Math.abs(wide.rvWideTableLeft - (wide.vw - wide.rvWideTableRight)) <= 2,
    "1600px (RV): Fullwidth table must stay symmetrically centered"
  );
  assert.ok(wide.rvWideCalloutWidth > wide.sizerWidth + 200, "1600px (RV): |wide callout must expand beyond Main Column");
  assert.ok(wide.lpWideTableWidth > wide.lpContentWidth + 200, "1600px (LP): LP .table-wide must expand beyond .cm-content");
  assert.ok(
    Math.abs(wide.lpWideTableLeft - (wide.vw - wide.lpWideTableRight)) <= 2,
    "1600px (LP): LP Fullwidth table must stay symmetrically centered"
  );

  // Nested Render Isolation
  assert.equal(wide.embedMarginFloat, "none", "Nested markdown-embed margin note must not float");
  assert.ok(wide.embedMarginRight <= wide.embedBoxRight + 1, "Nested markdown-embed margin note must stay inside embed box");
  assert.equal(wide.canvasMarginFloat, "none", "Nested canvas-node margin note must not float");
  assert.ok(wide.canvasMarginRight <= wide.canvasBoxRight + 1, "Nested canvas-node margin note must stay inside card");
  assert.equal(wide.popoverMarginFloat, "none", "Hover popover margin note must not float");
  assert.ok(wide.popoverMarginRight <= wide.popoverBoxRight + 1, "Hover popover margin note must stay inside popover");

  // 3. 0.2.0 Narrow Viewport (900px < 68rem): Single-column + `⊕ / ⊖` collapsible drawer
  const narrowPage = await openPage(MARGIN_URL, { width: 900, height: 960 });
  const narrow = await narrowPage.evaluate(() => {
    const sizer = document.getElementById("rv-sizer").getBoundingClientRect();
    const p1 = document.getElementById("main-p1").getBoundingClientRect();
    const m1 = document.getElementById("margin-1").getBoundingClientRect();
    const m2Title = document.getElementById("margin-2-title");
    const m2TitleCs = getComputedStyle(m2Title);
    const m2BeforeContent = getComputedStyle(m2Title, "::before").content;
    const snToggleCs = getComputedStyle(document.querySelector(".wf-margin-toggle"));
    const sn1DisplayBefore = getComputedStyle(document.getElementById("sidenote-1")).display;
    document.getElementById("sn-1").checked = true;
    const sn1DisplayAfter = getComputedStyle(document.getElementById("sidenote-1")).display;

    return {
      vw: window.innerWidth,
      sizerLeft: sizer.left,
      sizerRight: sizer.right,
      p1Left: p1.left,
      p1Bottom: p1.bottom,
      m1Left: m1.left,
      m1Top: m1.top,
      m2TitleDisplay: m2TitleCs.display,
      m2BeforeContent,
      snToggleDisplay: snToggleCs.display,
      sn1DisplayBefore,
      sn1DisplayAfter,
    };
  });
  await narrowPage.close();

  assert.ok(Math.abs(narrow.sizerLeft - (narrow.vw - narrow.sizerRight)) <= 2, "900px: Main Column must stay centered");
  assert.ok(Math.abs(narrow.m1Left - narrow.p1Left) <= 2, "900px (<68rem): margin-1 must collapse inline");
  assert.ok(narrow.m1Top >= narrow.p1Bottom - 1, "900px (<68rem): margin-1 must flow below paragraph");
  assert.notEqual(narrow.m2TitleDisplay, "none", "900px (<68rem): collapsible margin drawer title must be visible");
  assert.ok(narrow.m2BeforeContent.includes("\u2296") || narrow.m2BeforeContent.includes("\u2295"), "900px: drawer icon must be ⊖ or ⊕");
  assert.notEqual(narrow.snToggleDisplay, "none", "900px: inline ⊕ sidenote toggle must be visible");
  assert.equal(narrow.sn1DisplayBefore, "none", "900px: unchecked inline sidenote hidden by default");
  assert.equal(narrow.sn1DisplayAfter, "block", "900px: checked inline sidenote expands inline");

  console.log("[test:0.2.0] Wide/narrow marginalia, edit fallback, nested isolation, ⊕ drawer & symmetric fullwidth OK");

  // 4. 0.3.0 Content Blocks: Epigraph, Unboxed Callout, Duo-Ink Code, Booktabs Table, Properties Ledger, Tag, Checkboxes & HR
  const blocksPage = await openPage(BLOCKS_URL, { width: 1440, height: 1000 });
  const blocks = await blocksPage.evaluate(() => {
    const epigraph = document.getElementById("epigraph");
    const epigraphCs = getComputedStyle(epigraph);
    const epigraphTitle = document.getElementById("epigraph-title");
    const epigraphBody = document.getElementById("epigraph-body");
    const epigraphRect = epigraph.getBoundingClientRect();
    const epigraphTitleRect = epigraphTitle.getBoundingClientRect();
    const epigraphBodyRect = epigraphBody.getBoundingClientRect();

    const callout = getComputedStyle(document.getElementById("unboxed-callout"));
    const pre = getComputedStyle(document.getElementById("rv-pre"));
    const kw = getComputedStyle(document.getElementById("tok-kw"));
    const cmt = getComputedStyle(document.getElementById("tok-cmt"));
    const proseInk = getComputedStyle(document.body).color;

    document.body.classList.add("wf-syntax-mineral");
    const mineralKwColor = getComputedStyle(document.body).getPropertyValue("--code-keyword").trim();
    document.body.classList.remove("wf-syntax-mineral");

    const tableCs = getComputedStyle(document.getElementById("booktabs"));
    const th1 = getComputedStyle(document.getElementById("bt-th1"));
    const r1c1 = getComputedStyle(document.getElementById("bt-r1c1"));
    const r2c1 = getComputedStyle(document.getElementById("bt-r2c1"));

    const ledger = getComputedStyle(document.getElementById("ledger"));
    const tag = getComputedStyle(document.getElementById("rv-tag"));
    const newthought = getComputedStyle(document.getElementById("newthought"));

    const taskDone = getComputedStyle(document.getElementById("task-done"));
    const taskCancel = getComputedStyle(document.getElementById("task-cancel"));
    document.body.classList.add("wf-task-strike");
    const taskDoneStrike = getComputedStyle(document.getElementById("task-done")).textDecorationLine;
    document.body.classList.remove("wf-task-strike");

    const hrEl = document.getElementById("rv-hr");
    const hrCs = getComputedStyle(hrEl);
    const hrRect = hrEl.getBoundingClientRect();

    return {
      vw: window.innerWidth,
      epigraphDirection: epigraphCs.flexDirection,
      epigraphBodyAboveTitle: epigraphBodyRect.bottom <= epigraphTitleRect.top + 2,
      epigraphTitleRightAligned: epigraphTitleRect.left > epigraphBodyRect.left + 40 && epigraphRect.right - epigraphTitleRect.right <= 30,
      calloutBg: callout.backgroundColor,
      calloutBorderLeft: callout.borderLeftWidth,
      calloutBorderTop: callout.borderTopWidth,
      preBg: pre.backgroundColor,
      preBorderTop: pre.borderTopWidth,
      preBorderBottom: pre.borderBottomWidth,
      preBorderLeft: pre.borderLeftWidth,
      kwWeight: kw.fontWeight,
      kwColor: kw.color,
      proseInk,
      cmtStyle: cmt.fontStyle,
      mineralKwColor,
      tableNumeric: tableCs.fontVariantNumeric,
      thTop: parseFloat(th1.borderTopWidth),
      thBottom: parseFloat(th1.borderBottomWidth),
      thLeft: parseFloat(th1.borderLeftWidth),
      thRight: parseFloat(th1.borderRightWidth),
      r1Bottom: parseFloat(r1c1.borderBottomWidth),
      r1Left: parseFloat(r1c1.borderLeftWidth),
      r2Bottom: parseFloat(r2c1.borderBottomWidth),
      ledgerTop: ledger.borderTopWidth,
      ledgerBottom: ledger.borderBottomWidth,
      ledgerBg: ledger.backgroundColor,
      tagRadius: tag.borderRadius,
      tagBorder: tag.borderTopWidth,
      newthoughtCaps: newthought.fontVariantCaps,
      taskDoneDecoration: taskDone.textDecorationLine,
      taskDoneStrike,
      taskCancelDecoration: taskCancel.textDecorationLine,
      hrTopWidth: hrCs.borderTopWidth,
      hrWidth: hrRect.width,
      hrLeft: hrRect.left,
      hrRight: hrRect.right,
    };
  });
  await blocksPage.close();

  assert.equal(blocks.epigraphDirection, "column-reverse", "Epigraph must invert title below quote body");
  assert.ok(blocks.epigraphBodyAboveTitle, "Epigraph quote body must render visually above attribution");
  assert.ok(blocks.epigraphTitleRightAligned, "Epigraph attribution must visually right-align");

  assert.equal(blocks.calloutBg, "rgba(0, 0, 0, 0)", "Callout must be unboxed transparent");
  assert.equal(blocks.calloutBorderLeft, "2px", "Callout must have 2px hairline left border");
  assert.equal(blocks.calloutBorderTop, "0px", "Callout must have zero top border");

  assert.equal(blocks.preBg, "rgba(0, 0, 0, 0)", "Code block must have transparent background");
  assert.equal(blocks.preBorderTop, "1px", "Code block must have 1px top hairline");
  assert.equal(blocks.preBorderBottom, "1px", "Code block must have 1px bottom hairline");
  assert.equal(blocks.preBorderLeft, "0px", "Code block must have zero vertical border");
  assert.equal(blocks.kwWeight, "700", "D-2a Duo-Ink keyword must be bold");
  assert.equal(blocks.kwColor, blocks.proseInk, "D-2a Duo-Ink keyword must stay monochrome ink");
  assert.equal(blocks.cmtStyle, "italic", "Code comments must be italic");
  assert.ok(blocks.mineralKwColor.startsWith("oklch("), "body.wf-syntax-mineral must switch to Mineral Ink");

  assert.ok(blocks.tableNumeric.includes("tabular-nums"), "Booktabs table must enable tabular-nums");
  assert.ok(blocks.thTop >= 1, "Booktabs top rule must be present");
  assert.equal(blocks.thBottom, 1, "Booktabs mid rule must be 1px");
  assert.equal(blocks.thLeft, 0, "Booktabs must have zero vertical borders");
  assert.equal(blocks.thRight, 0, "Booktabs must have zero vertical borders");
  assert.equal(blocks.r1Bottom, 0, "Booktabs inner rows must have zero horizontal borders");
  assert.equal(blocks.r1Left, 0, "Booktabs cells must have zero vertical borders");
  assert.ok(blocks.r2Bottom >= 1, "Booktabs bottom rule must be present");

  assert.equal(blocks.ledgerTop, "1px", "Properties ledger must have 1px top border");
  assert.equal(blocks.ledgerBottom, "1px", "Properties ledger must have 1px bottom border");
  assert.equal(blocks.ledgerBg, "rgba(0, 0, 0, 0)", "Properties ledger must be transparent");

  assert.equal(blocks.tagRadius, "0px", "D-2b tag must have zero pill radius");
  assert.equal(blocks.tagBorder, "0px", "D-2b default tag must be unboxed");
  assert.equal(blocks.newthoughtCaps, "small-caps", "span.newthought must be small-caps");

  assert.equal(blocks.taskDoneDecoration, "none", "D-2c completed task must NOT have strikethrough by default");
  assert.equal(blocks.taskDoneStrike, "line-through", "body.wf-task-strike must restore strikethrough");
  assert.equal(blocks.taskCancelDecoration, "line-through", "Cancelled [-] task must have strikethrough");

  assert.equal(blocks.hrTopWidth, "1px", "D-2d horizontal rule must be 1px");
  assert.ok(blocks.hrWidth <= 150, "D-2d horizontal rule must be a short rule");
  assert.ok(Math.abs(blocks.hrLeft - (blocks.vw - blocks.hrRight)) <= 2, "D-2d short rule must be centered");

  console.log("[test:0.3.0] Epigraph, Callouts, Duo-Ink Code, Booktabs, Ledger, Tags, Checkboxes & HR OK");

  // 5. 0.4.0 Quiet Interface: Bare Chrome, Focus Mode, Reduced Motion, Print A4 Two-Column & Mobile
  const chromePage = await openPage(SPECIMEN_URL, { width: 1440, height: 960 });
  const quiet = await chromePage.evaluate(() => {
    const activeTab = document.querySelector(".workspace-tab-header.is-active");
    const inactiveTab = document.querySelector(".workspace-tab-header:not(.is-active)");
    const activeTree = document.querySelector(".tree-item-self.is-active");
    const inactiveTree = document.querySelector(".tree-item-self:not(.is-active)");
    const tabContainer = document.querySelector(".workspace-tab-header-container");

    const idleActiveTabOpacity = parseFloat(getComputedStyle(activeTab).opacity);
    const idleInactiveTabOpacity = parseFloat(getComputedStyle(inactiveTab).opacity);
    const idleActiveTreeOpacity = parseFloat(getComputedStyle(activeTree).opacity);
    const idleInactiveTreeOpacity = parseFloat(getComputedStyle(inactiveTree).opacity);
    const appRegionTab = getComputedStyle(activeTab).getPropertyValue("-webkit-app-region").trim();

    document.body.classList.add("wf-focus-mode");
    tabContainer.getAnimations().forEach((a) => a.finish());
    const focusSidebarDisplay = getComputedStyle(document.querySelector(".mod-left-split")).display;
    const focusTabBarOpacity = parseFloat(getComputedStyle(tabContainer).opacity);
    document.body.classList.remove("wf-focus-mode");

    return {
      idleActiveTabOpacity,
      idleInactiveTabOpacity,
      idleActiveTreeOpacity,
      idleInactiveTreeOpacity,
      appRegionTab,
      focusSidebarDisplay,
      focusTabBarOpacity,
    };
  });

  // Reduced motion check via CDP Emulation
  await chromePage.setEmulatedMedia({
    features: [{ name: "prefers-reduced-motion", value: "reduce" }],
  });
  const reducedMotionChromeVar = await chromePage.evaluate(() =>
    getComputedStyle(document.body).getPropertyValue("--wf-motion-chrome").trim()
  );
  await chromePage.close();

  assert.ok(Math.abs(quiet.idleInactiveTabOpacity - 0.3) <= 0.02, "Light Bare Chrome inactive tab must be ~0.30");
  assert.ok(quiet.idleActiveTabOpacity >= 0.72, "Bare Chrome active tab must stay >= 0.72 legible");
  assert.ok(Math.abs(quiet.idleInactiveTreeOpacity - 0.3) <= 0.02, "Light Bare Chrome inactive tree item must be ~0.30");
  assert.ok(quiet.idleActiveTreeOpacity >= 0.72, "Bare Chrome active tree item must stay >= 0.72 legible");
  assert.equal(quiet.appRegionTab, "no-drag", "Interactive tabs must preserve -webkit-app-region: no-drag");
  assert.equal(quiet.focusSidebarDisplay, "none", "Focus Mode must hide sidebars");
  assert.equal(quiet.focusTabBarOpacity, 0, "Focus Mode must fade top tab bar to 0 when idle");
  assert.equal(reducedMotionChromeVar, "0ms", "prefers-reduced-motion must zero --wf-motion-chrome");

  // Print `@media print` D-3 A4 Two-Column Handout + Real PDF Export
  const printPage = await openPage(MARGIN_URL, { width: 900, height: 1100 });

  await printPage.setEmulatedMedia({ media: "print" });
  const printMetrics = await printPage.evaluate(() => {
    const sizer = document.getElementById("rv-sizer").getBoundingClientRect();
    const p1 = document.getElementById("main-p1").getBoundingClientRect();
    const m1 = document.getElementById("margin-1").getBoundingClientRect();
    const wideTable = document.getElementById("rv-wide-table").getBoundingClientRect();

    document.body.classList.add("wf-print-single");
    const singleM1Float = getComputedStyle(document.getElementById("margin-1")).cssFloat;
    document.body.classList.remove("wf-print-single");

    return {
      sizerWidth: sizer.width,
      p1Right: p1.right,
      m1Left: m1.left,
      wideTableWidth: wideTable.width,
      singleM1Float,
    };
  });
  const pdfBuf = await printPage.printToPDF(path.join(ROOT, "harness", "output", "print-a4-handout.pdf"));
  await printPage.close();

  assert.ok(printMetrics.m1Left > printMetrics.p1Right + 10, "D-3 @media print must place marginalia in right column");
  assert.ok(printMetrics.wideTableWidth > printMetrics.sizerWidth * 1.4, "D-3 @media print wide table must span both columns");
  assert.equal(printMetrics.singleM1Float, "none", "body.wf-print-single must switch PDF layout to single-column");
  assert.ok(pdfBuf.subarray(0, 5).toString("utf8") === "%PDF-" && pdfBuf.length > 5000, "Headless Chrome PDF export must succeed");

  console.log("[test:0.4.0] Bare Chrome, Focus Mode, Reduced Motion & A4 Two-Column PDF Print OK");

  // 6. 1.0.0 Style Settings Equivalence (Uninstalled vs Default Preset `01-kaiti-marginalia-default.json`) & Presets
  const defaultPreset = JSON.parse(
    fs.readFileSync(path.join(ROOT, "presets", "01-kaiti-marginalia-default.json"), "utf8")
  );
  const styleSettingsCss = fs.readFileSync(path.join(ROOT, "src", "style-settings.css"), "utf8");
  const settingIds = styleSettingsCss.match(/^\s*-\s+id\s*:/gm) ?? [];
  assert.ok(settingIds.length > 0 && settingIds.length <= 35, `Style Settings count ${settingIds.length} must be 1..35`);

  const presetPage = await openPage(SPECIMEN_URL, { width: 1440, height: 960 });
  const eq = await presetPage.evaluate((preset) => {
    const snap = () => {
      const b = getComputedStyle(document.body);
      const p = getComputedStyle(document.getElementById("prose-sample"));
      const c = getComputedStyle(document.querySelector(".callout[data-callout='note']"));
      return {
        paper: b.getPropertyValue("--wf-paper").trim(),
        mainWidth: b.getPropertyValue("--wf-main-width").trim(),
        marginWidth: b.getPropertyValue("--wf-margin-width").trim(),
        marginGap: b.getPropertyValue("--wf-margin-gap").trim(),
        fullwidthMax: b.getPropertyValue("--wf-fullwidth-max").trim(),
        proseFont: p.fontFamily,
        lineHeight: p.lineHeight,
        autospace: p.textAutospace,
        calloutBorderLeft: c.borderLeftWidth,
      };
    };

    const before = snap();

    // Simulate Style Settings applying 01-kaiti-marginalia-default.json
    const units = {
      "wf-main-width": "rem",
      "wf-margin-width": "rem",
      "wf-margin-gap": "rem",
      "wf-fullwidth-max": "rem",
      "wf-cards-min-width": "rem",
      "line-height-normal": "",
      "wf-hl-strength": "%",
    };
    for (const [fullKey, val] of Object.entries(preset)) {
      const id = fullKey.split("@@")[1];
      if (typeof val === "boolean") {
        if (val) document.body.classList.add(id);
      } else if (typeof val === "string") {
        document.body.classList.add(val);
      } else if (typeof val === "number" && id in units) {
        document.body.style.setProperty(`--${id}`, `${val}${units[id]}`);
      }
    }
    const after = snap();

    // Also test Wenkai Manuscript & Songti Marginalia hooks
    document.body.classList.add("wf-prose-kaiti", "wf-marginalia-songti");
    const kaitiProseFont = getComputedStyle(document.getElementById("prose-sample")).fontFamily;
    const songtiMargVar = getComputedStyle(document.body).getPropertyValue("--wf-font-marginalia").trim();

    // 1.1.0 highlight checks: formatting delimiter stays un-underlined, scoped light print inside dark resolves light pigment, E-Ink overrides custom pigment
    const cmRoot = document.createElement("div");
    cmRoot.className = "cm-s-obsidian";
    const fmtSpan = document.createElement("span");
    fmtSpan.className = "cm-formatting cm-formatting-highlight cm-highlight cm-highlight-blue";
    fmtSpan.textContent = "==";
    cmRoot.appendChild(fmtSpan);
    document.body.appendChild(cmRoot);
    const fmtBorderBottom = getComputedStyle(fmtSpan).borderBottomStyle;

    document.body.classList.remove("theme-light");
    document.body.classList.add("theme-dark");
    const darkRedHl = getComputedStyle(document.body).getPropertyValue("--wf-hl-red").trim();
    const printScope = document.createElement("div");
    printScope.className = "print theme-light";
    document.body.appendChild(printScope);
    const scopedLightRedHl = getComputedStyle(printScope).getPropertyValue("--wf-hl-red").trim();

    document.body.style.removeProperty("--wf-hl-red");
    const customSheet = document.createElement("style");
    customSheet.textContent = "body.theme-dark { --wf-hl-red: #ff0055; }";
    document.head.appendChild(customSheet);
    document.body.classList.add("e-ink");
    const einkRedHl = getComputedStyle(document.body).getPropertyValue("--wf-hl-red").trim();
    const einkInk = getComputedStyle(document.body).getPropertyValue("--wf-ink").trim();

    // ATM-02: book reader companion skin suppresses wide breakout offsets and preserves Waitforit overlay tokens
    const readerHost = document.createElement("div");
    readerHost.className = "wf-reader-content markdown-rendered";
    const wideImg = document.createElement("img");
    wideImg.setAttribute("src", "chart.png#full");
    readerHost.appendChild(wideImg);
    const tocBox = document.createElement("div");
    tocBox.className = "wf-reader-toc";
    document.body.appendChild(readerHost);
    document.body.appendChild(tocBox);
    const readerImgInset = getComputedStyle(wideImg).insetInlineStart;
    const tocRadius = getComputedStyle(tocBox).borderRadius;
    readerHost.remove();
    tocBox.remove();

    // ECO-01: cssclasses [cards] unboxed grid + nested embed isolation + no Booktabs bottom rule leak
    const cardsView = document.createElement("div");
    cardsView.className = "markdown-preview-view markdown-rendered cards";
    cardsView.style.width = "720px";
    cardsView.innerHTML =
      '<div class="markdown-preview-sizer">' +
      '<div class="el-table"><table id="eco-cards-tbl"><thead><tr><th>Title</th><th>Note</th></tr></thead>' +
      '<tbody><tr><td>Entry A</td><td>First</td></tr><tr><td>Entry B</td><td>Second</td></tr></tbody></table></div>' +
      '<div class="markdown-embed"><div class="markdown-embed-content"><div class="markdown-preview-view markdown-rendered">' +
      '<div class="markdown-preview-sizer"><div class="el-table"><table id="eco-embed-tbl"><tbody><tr><td>Embedded</td></tr></tbody></table></div></div>' +
      "</div></div></div></div>";
    document.body.appendChild(cardsView);
    const cardsTbl = cardsView.querySelector("#eco-cards-tbl");
    const embedTbl = cardsView.querySelector("#eco-embed-tbl");
    const cardsTr = cardsTbl.querySelector("tbody tr");
    const cardsLastTd = cardsTbl.querySelector("tbody tr:last-child td");
    const cardsMetrics = {
      theadDisplay: getComputedStyle(cardsTbl.querySelector("thead")).display,
      tbodyDisplay: getComputedStyle(cardsTbl.querySelector("tbody")).display,
      trFlexDir: getComputedStyle(cardsTr).flexDirection,
      trShadow: getComputedStyle(cardsTr).boxShadow,
      trBorderTopWidth: parseFloat(getComputedStyle(cardsTr).borderTopWidth),
      lastTdBorderBottomWidth: parseFloat(getComputedStyle(cardsLastTd).borderBottomWidth),
      embedDisplay: getComputedStyle(embedTbl).display,
    };
    cardsView.remove();

    // ECO-02: lightweight plugin skins (Kanban, Omnisearch, Tasks, Excalidraw)
    const ecoHost = document.createElement("div");
    ecoHost.innerHTML =
      '<div class="kanban-plugin__board"><div class="kanban-plugin__item">Card</div></div>' +
      '<div class="omnisearch-modal"><span class="omnisearch-highlight">hit</span></div>' +
      '<div class="plugin-tasks-query-result"><div class="tasks-count">2 tasks</div></div>' +
      '<div class="excalidraw-wrapper"><div class="excalidraw"><div class="Island">Tools</div></div></div>';
    document.body.appendChild(ecoHost);
    const kanbanItem = ecoHost.querySelector(".kanban-plugin__item");
    const omniModal = ecoHost.querySelector(".omnisearch-modal");
    const omniHl = ecoHost.querySelector(".omnisearch-highlight");
    const tasksCount = ecoHost.querySelector(".tasks-count");
    const excalIsland = ecoHost.querySelector(".Island");
    const ecoMetrics = {
      kanbanShadow: getComputedStyle(kanbanItem).boxShadow,
      kanbanRadius: getComputedStyle(kanbanItem).borderRadius,
      kanbanTopWidth: parseFloat(getComputedStyle(kanbanItem).borderTopWidth),
      omniModalRadius: getComputedStyle(omniModal).borderRadius,
      omniHlBottomWidth: parseFloat(getComputedStyle(omniHl).borderBottomWidth),
      tasksCountTopWidth: parseFloat(getComputedStyle(tasksCount).borderTopWidth),
      excalIslandRadius: getComputedStyle(excalIsland).borderRadius,
    };
    ecoHost.remove();

    return {
      before,
      after,
      kaitiProseFont,
      songtiMargVar,
      fmtBorderBottom,
      darkRedHl,
      scopedLightRedHl,
      einkRedHl,
      einkInk,
      readerImgInset,
      tocRadius,
      cardsMetrics,
      ecoMetrics,
    };
  }, defaultPreset);
  await presetPage.close();

  assert.deepEqual(eq.after, eq.before, "1.0.0 Default Style Settings preset must match uninstalled theme identically");
  assert.ok(eq.kaitiProseFont.includes("Kaiti"), "Preset 03 wf-prose-kaiti must switch prose to Kaiti stack");
  assert.ok(eq.songtiMargVar.includes("--wf-font-prose-cjk") || eq.songtiMargVar.includes("Songti"), "Preset 02 wf-marginalia-songti must switch marginalia to Songti stack");
  assert.equal(eq.fmtBorderBottom, "none", "CM6 == formatting delimiters must not inherit search match underline");
  assert.notEqual(eq.scopedLightRedHl, eq.darkRedHl, "Scoped .print.theme-light inside body.theme-dark must resolve light --wf-hl-red");
  assert.equal(eq.einkRedHl, eq.einkInk, "body.e-ink must override custom Style Settings --wf-hl-red back to mono ink");
  assert.equal(eq.readerImgInset, "0px", "ATM-02 book reader skin must suppress wide breakout inset-inline-start");
  assert.equal(eq.tocRadius, "0px", "ATM-02 book reader TOC overlay must enforce 0px radius");
  assert.equal(eq.cardsMetrics.theadDisplay, "none", "ECO-01 .cards table must hide table header");
  assert.equal(eq.cardsMetrics.tbodyDisplay, "grid", "ECO-01 .cards table tbody must lay out as CSS Grid");
  assert.equal(eq.cardsMetrics.trFlexDir, "column", "ECO-01 .cards row must stack fields vertically as a flex card");
  assert.equal(eq.cardsMetrics.trShadow, "none", "ECO-01 .cards row must remain shadow-free");
  assert.equal(eq.cardsMetrics.trBorderTopWidth, 1, "ECO-01 .cards row must draw 1px hairline top rule");
  assert.equal(eq.cardsMetrics.lastTdBorderBottomWidth, 0, "ECO-01 .cards last cell must not leak Booktabs bottom rule");
  assert.equal(eq.cardsMetrics.embedDisplay, "table", "ECO-01 .cards must not turn nested .markdown-embed tables into cards");
  assert.equal(eq.ecoMetrics.kanbanShadow, "none", "ECO-02 Kanban card must have no box-shadow");
  assert.equal(eq.ecoMetrics.kanbanRadius, "0px", "ECO-02 Kanban card must enforce 0px radius");
  assert.equal(eq.ecoMetrics.kanbanTopWidth, 1, "ECO-02 Kanban card must draw 1px hairline top divider");
  assert.equal(eq.ecoMetrics.omniModalRadius, "0px", "ECO-02 Omnisearch modal must enforce 0px radius");
  assert.equal(eq.ecoMetrics.omniHlBottomWidth, 1, "ECO-02 Omnisearch highlight must draw 1px search underline");
  assert.equal(eq.ecoMetrics.tasksCountTopWidth, 1, "ECO-02 Tasks count must draw 1px hairline top rule");
  assert.equal(eq.ecoMetrics.excalIslandRadius, "0px", "ECO-02 Excalidraw Island toolbar must enforce 0px radius");

  // 7. Audit Remediation & Polish Checks (Q15 .cards, MAR-04 inline safety, clear:right, wf-print-single, e-ink, Excalidraw, Reader hit)
  const cssRaw = fs.readFileSync(path.join(ROOT, "theme.css"), "utf8");
  assert.ok(!cssRaw.includes("@charset"), "Bundled theme.css must not emit illegal mid-file @charset declarations");

  const auditMarginPage = await openPage(MARGIN_URL, { width: 1600, height: 900 });
  const auditMargin = await auditMarginPage.evaluate(() => {
    const sizer = document.getElementById("rv-sizer");
    const sizerWidth = sizer.getBoundingClientRect().width;

    const rvView = document.getElementById("rv-view");
    rvView.classList.remove("table-wide");
    rvView.classList.add("cards");
    const cardsElTable = document.createElement("div");
    cardsElTable.className = "el-table";
    cardsElTable.innerHTML =
      '<table><thead><tr><th>Title</th><th>Note</th></tr></thead><tbody><tr><td>Row 1</td><td></td></tr></tbody></table>';
    sizer.appendChild(cardsElTable);
    const cardsBoxWidth = cardsElTable.querySelector("table").getBoundingClientRect().width;
    const emptyTdDisplay = getComputedStyle(cardsElTable.querySelector("td:empty")).display;
    cardsElTable.remove();
    rvView.classList.remove("cards");
    rvView.classList.add("table-wide");

    const inlineCapHost = document.createElement("p");
    inlineCapHost.innerHTML = 'Before <img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" alt="x"><em>inline note</em> after';
    sizer.appendChild(inlineCapHost);
    const inlineEm = inlineCapHost.querySelector("em");
    const inlineEmFloat = getComputedStyle(inlineEm).cssFloat;
    const inlineEmDisplay = getComputedStyle(inlineEm).display;
    inlineCapHost.remove();

    const brCapHost = document.createElement("p");
    brCapHost.innerHTML = '<span class="image-embed"><img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" alt="y"></span><br><em>Br Caption</em>';
    sizer.appendChild(brCapHost);
    const brEm = brCapHost.querySelector("em");
    const brEmFloatDefault = getComputedStyle(brEm).cssFloat;
    document.body.classList.add("wf-caption-inline");
    const brEmFloatOptOut = getComputedStyle(brEm).cssFloat;
    document.body.classList.remove("wf-caption-inline");
    brCapHost.remove();

    const h2 = document.createElement("h2");
    h2.textContent = "Heading";
    sizer.appendChild(h2);
    const h2Clear = getComputedStyle(h2).clear;
    h2.remove();

    return {
      sizerWidth,
      cardsBoxWidth,
      emptyTdDisplay,
      inlineEmFloat,
      inlineEmDisplay,
      brEmFloatDefault,
      brEmFloatOptOut,
      h2Clear,
    };
  });

  await auditMarginPage.setEmulatedMedia({ media: "print" });
  const printSingle = await auditMarginPage.evaluate(() => {
    document.body.classList.add("wf-print-single");
    const snDisplay = getComputedStyle(document.getElementById("sidenote-1")).display;
    const m1Display = getComputedStyle(document.getElementById("margin-1")).display;
    const m1Float = getComputedStyle(document.getElementById("margin-1")).cssFloat;
    document.body.classList.remove("wf-print-single");
    return { snDisplay, m1Display, m1Float };
  });
  await auditMarginPage.close();

  assert.ok(auditMargin.cardsBoxWidth > auditMargin.sizerWidth * 1.25, "Q15 .cards table must participate in symmetrical wide breakout");
  assert.equal(auditMargin.emptyTdDisplay, "none", "ECO-01 .cards empty cells must collapse cleanly");
  assert.equal(auditMargin.inlineEmFloat, "none", "MAR-04 inline prose <em> adjacent to image must NOT float");
  assert.equal(auditMargin.inlineEmDisplay, "inline", "MAR-04 inline prose <em> adjacent to image must stay inline");
  assert.equal(auditMargin.brEmFloatDefault, "right", "MAR-04 standalone image + br + em caption must float to margin");
  assert.equal(auditMargin.brEmFloatOptOut, "none", "wf-caption-inline must disable margin captions cleanly");
  assert.equal(auditMargin.h2Clear, "right", "Major headings must clear floated marginalia");
  assert.notEqual(printSingle.snDisplay, "none", "wf-print-single must preserve sidenotes inline instead of hiding them");
  assert.notEqual(printSingle.m1Display, "none", "wf-print-single must preserve margin notes inline instead of hiding them");
  assert.equal(printSingle.m1Float, "none", "wf-print-single must unfloat margin notes into main flow");

  const auditSpecPage = await openPage(SPECIMEN_URL, { width: 1280, height: 800 });
  const auditSpec = await auditSpecPage.evaluate(() => {
    document.body.classList.add("e-ink");
    const einkMenuShadow = getComputedStyle(document.body).getPropertyValue("--wf-menu-shadow").trim();
    document.body.classList.remove("e-ink");

    document.body.classList.remove("theme-light");
    document.body.classList.add("theme-dark");
    const excalWrap = document.createElement("div");
    excalWrap.className = "excalidraw-wrapper";
    excalWrap.innerHTML =
      '<div class="excalidraw" id="ex-light"></div><div class="excalidraw theme--dark" id="ex-dark"></div>';
    document.body.appendChild(excalWrap);
    const exLightVar = getComputedStyle(excalWrap.querySelector("#ex-light")).getPropertyValue("--color-surface-low").trim();
    const exDarkVar = getComputedStyle(excalWrap.querySelector("#ex-dark")).getPropertyValue("--color-surface-low").trim();
    excalWrap.remove();
    document.body.classList.remove("theme-dark");
    document.body.classList.add("theme-light");

    const omni = document.createElement("div");
    omni.className = "modal omnisearch-modal";
    document.body.appendChild(omni);
    const omniShadow = getComputedStyle(omni).boxShadow;
    omni.remove();

    const hitWrap = document.createElement("div");
    hitWrap.className = "wf-reader-content markdown-rendered";
    hitWrap.innerHTML = '<mark class="wf-reader-hit">hit</mark>';
    document.body.appendChild(hitWrap);
    const hitPadLeft = getComputedStyle(hitWrap.querySelector("mark")).paddingLeft;
    hitWrap.remove();

    document.body.classList.add("is-mobile");
    const statusIconWrap = document.createElement("div");
    statusIconWrap.className = "wf-reader-status";
    statusIconWrap.innerHTML = '<button class="clickable-icon">X</button>';
    document.body.appendChild(statusIconWrap);
    const mobileStatusMinW = getComputedStyle(statusIconWrap.querySelector(".clickable-icon")).minWidth;
    statusIconWrap.remove();

    const copyBtn = document.createElement("button");
    copyBtn.className = "copy-code-button clickable-icon";
    document.body.appendChild(copyBtn);
    const mobileCopyBtnMinW = getComputedStyle(copyBtn).minWidth;
    copyBtn.remove();

    const searchWrap = document.createElement("div");
    searchWrap.className = "wf-reader-search";
    searchWrap.innerHTML = '<button class="clickable-icon">S</button>';
    document.body.appendChild(searchWrap);
    const mobileSearchIconMinW = getComputedStyle(searchWrap.querySelector(".clickable-icon")).minWidth;
    searchWrap.remove();

    const mdLeaf = document.createElement("div");
    mdLeaf.className = "workspace-leaf-content";
    mdLeaf.setAttribute("data-type", "markdown");
    mdLeaf.innerHTML = '<div class="view-header"></div><div class="view-content"><div class="markdown-preview-sizer"></div></div>';
    document.body.appendChild(mdLeaf);
    const mdViewPadBottom = getComputedStyle(mdLeaf.querySelector(".view-content")).paddingBottom;
    const mdSizerPadBottom = getComputedStyle(mdLeaf.querySelector(".markdown-preview-sizer")).paddingBottom;
    const mobileHeaderZ = getComputedStyle(mdLeaf.querySelector(".view-header")).zIndex;
    mdLeaf.remove();

    const outlineLeaf = document.createElement("div");
    outlineLeaf.className = "workspace-leaf-content";
    outlineLeaf.setAttribute("data-type", "outline");
    outlineLeaf.innerHTML = '<div class="view-content"></div>';
    document.body.appendChild(outlineLeaf);
    const outlineViewPadBottom = getComputedStyle(outlineLeaf.querySelector(".view-content")).paddingBottom;
    outlineLeaf.remove();

    const bookLeaf = document.createElement("div");
    bookLeaf.className = "workspace-leaf-content";
    bookLeaf.setAttribute("data-type", "waitforit-book-reader");
    bookLeaf.innerHTML = '<div class="view-content"></div>';
    document.body.appendChild(bookLeaf);
    const bookViewPadBottom = getComputedStyle(bookLeaf.querySelector(".view-content")).paddingBottom;
    bookLeaf.remove();

    const desktopVeilSizeX = getComputedStyle(document.querySelector('.workspace-leaf-content[data-type="markdown"]') || document.body).getPropertyValue("--wf-veil-size-x").trim();
    const desktopTitleSize = getComputedStyle(document.body).getPropertyValue("--inline-title-size").trim();

    document.body.classList.add("is-phone");
    const phoneLeaf = document.createElement("div");
    phoneLeaf.className = "workspace-leaf-content";
    phoneLeaf.setAttribute("data-type", "markdown");
    document.body.appendChild(phoneLeaf);
    const phoneVeilSizeX = getComputedStyle(phoneLeaf).getPropertyValue("--wf-veil-size-x").trim();
    const phoneTitleSize = getComputedStyle(document.body).getPropertyValue("--inline-title-size").trim();
    phoneLeaf.remove();
    document.body.classList.remove("is-phone");
    document.body.classList.remove("is-mobile");

    return {
      einkMenuShadow,
      exLightVar,
      exDarkVar,
      omniShadow,
      hitPadLeft,
      mobileStatusMinW,
      mobileCopyBtnMinW,
      mobileSearchIconMinW,
      mdViewPadBottom,
      mdSizerPadBottom,
      mobileHeaderZ,
      outlineViewPadBottom,
      bookViewPadBottom,
      desktopVeilSizeX,
      desktopTitleSize,
      phoneVeilSizeX,
      phoneTitleSize,
    };
  });
  await auditSpecPage.close();

  assert.equal(auditSpec.einkMenuShadow, "none", "body.e-ink must set --wf-menu-shadow: none");
  assert.equal(auditSpec.exLightVar, "", "Dark theme must not overwrite light-canvas Excalidraw toolbar surfaces");
  assert.notEqual(auditSpec.exDarkVar, "", "Dark theme must skin matching .excalidraw.theme--dark surfaces");
  assert.equal(auditSpec.omniShadow, "none", "Omnisearch modal must enforce shadow-free surface");
  assert.equal(auditSpec.hitPadLeft, "0px", "mark.wf-reader-hit must avoid horizontal padding shift");
  assert.equal(auditSpec.mobileStatusMinW, "0px", "Mobile touch min-size must exempt reader status icons");
  assert.equal(auditSpec.mobileCopyBtnMinW, "0px", "Mobile touch min-size must exempt code copy button");
  assert.equal(auditSpec.mobileSearchIconMinW, "0px", "Mobile touch min-size must exempt reader search icons");
  assert.notEqual(auditSpec.mdViewPadBottom, "40px", "Mobile markdown outer .view-content must stay flush for bottom scroll-fade");
  assert.equal(auditSpec.mdSizerPadBottom, "88px", "Mobile markdown .markdown-preview-sizer must carry 5.5rem bottom clearance");
  assert.equal(auditSpec.mobileHeaderZ, "5", "Mobile floating .view-header must sit above .view-content");
  assert.equal(auditSpec.outlineViewPadBottom, "40px", "Mobile view-content bottom padding must apply to non-markdown/non-reader leaves");
  assert.notEqual(auditSpec.bookViewPadBottom, "40px", "Mobile view-content bottom padding must exclude Book Reader");
  assert.equal(auditSpec.desktopVeilSizeX, "74%", "Desktop markdown veil size-x must remain 74%");
  assert.equal(auditSpec.desktopTitleSize, "2.1rem", "Desktop inline-title-size must remain 2.1rem");
  assert.equal(auditSpec.phoneVeilSizeX, "96%", "Phone markdown veil size-x must widen to 96%");
  assert.equal(auditSpec.phoneTitleSize, "1.65rem", "Phone inline-title-size must tighten to 1.65rem");

  console.log(`[test:1.0.0] Style Settings (${settingIds.length}/35 items) default equivalence & 4 presets OK`);

  // 7. 1.2.0 Math/Theorem/Proof Callouts, :not(.override), .bases-plain & Official Snippets
  const v12Page = await openPage(SPECIMEN_URL, { width: 1200, height: 900 });
  const snippetPaths = [
    path.join(ROOT, "snippets", "wf-multi-column.css"),
    path.join(ROOT, "snippets", "wf-paper-tints.css"),
    path.join(ROOT, "snippets", "wf-semantic-checkboxes.css"),
    path.join(ROOT, "snippets", "wf-publish-enhance.css"),
  ];
  const snippetCssList = snippetPaths.map((sp) => fs.readFileSync(sp, "utf8"));
  await v12Page.evaluate((cssList) => {
    for (const css of cssList) {
      const style = document.createElement("style");
      style.textContent = css;
      document.head.appendChild(style);
    }
  }, snippetCssList);

  const v12 = await v12Page.evaluate(() => {
    const mr = document.createElement("div");
    mr.className = "markdown-rendered";
    mr.innerHTML = `
      <div class="callout" data-callout="theorem">
        <div class="callout-title"><div class="callout-icon"></div><div class="callout-title-inner">Theorem</div></div>
        <div class="callout-content"><p>All <em>upright</em> prose.</p></div>
      </div>
      <div class="callout" data-callout="proof">
        <div class="callout-title"><div class="callout-icon"></div><div class="callout-title-inner">Proof</div></div>
        <div class="callout-content"><div class="math-block">x^2 = 1</div></div>
      </div>
      <div class="callout" data-callout="multi-column">
        <div class="callout-title">Cols</div>
        <div class="callout-content">
          <div class="callout" data-callout="note"><div class="callout-content"><p>A</p></div></div>
          <div class="callout" data-callout="info"><div class="callout-content"><p>B</p></div></div>
        </div>
      </div>
      <div class="bases-plain"><div class="bases-header">H</div><div class="bases-toolbar">T</div><div class="bases-view">V</div></div>
      <ul class="contains-task-list">
        <li class="task-list-item" data-task="<"><input type="checkbox" class="task-list-item-checkbox" checked /></li>
        <li class="task-list-item" data-task="*"><input type="checkbox" class="task-list-item-checkbox" checked /></li>
        <li class="task-list-item" data-task="i"><input type="checkbox" class="task-list-item-checkbox" checked /></li>
        <li class="task-list-item" data-task='"' ><input type="checkbox" class="task-list-item-checkbox" checked /></li>
      </ul>
    `;
    document.body.appendChild(mr);

    const thIconDisplay = getComputedStyle(mr.querySelector('[data-callout="theorem"] .callout-icon')).display;
    const thBodyStyle = getComputedStyle(mr.querySelector('[data-callout="theorem"] .callout-content')).fontStyle;
    const thEmStyle = getComputedStyle(mr.querySelector('[data-callout="theorem"] em')).fontStyle;
    const proofContentDisplay = getComputedStyle(mr.querySelector('[data-callout="proof"] .callout-content')).display;
    const proofMathQed = getComputedStyle(mr.querySelector('[data-callout="proof"] .math-block'), "::after").content;
    const multiColDisplay = getComputedStyle(mr.querySelector('[data-callout="multi-column"] > .callout-content')).display;
    const basesHeaderDisplay = getComputedStyle(mr.querySelector(".bases-header")).display;
    const basesToolbarDisplay = getComputedStyle(mr.querySelector(".bases-toolbar")).display;
    const schedMask = getComputedStyle(mr.querySelector('[data-task="<"] input'), "::after").webkitMaskImage
      || getComputedStyle(mr.querySelector('[data-task="<"] input'), "::after").maskImage;
    const starMask = getComputedStyle(mr.querySelector('[data-task="*"] input'), "::after").webkitMaskImage
      || getComputedStyle(mr.querySelector('[data-task="*"] input'), "::after").maskImage;
    mr.remove();

    const leaf = document.createElement("div");
    leaf.className = "workspace-leaf-content";
    leaf.setAttribute("data-type", "markdown");
    leaf.innerHTML = `<div class="view-content"><div class="markdown-preview-view is-readable-line-width table-wide override tint-warm-xuan"><div class="markdown-preview-sizer" style="width:656px"><div class="el-table"><table><tr><td>x</td></tr></table></div></div></div></div>`;
    document.body.appendChild(leaf);
    const pv = leaf.querySelector(".markdown-preview-view");
    const tintLightBg = getComputedStyle(pv).backgroundColor;
    const overrideScreenW = leaf.querySelector(".el-table").getBoundingClientRect().width;
    document.body.classList.add("e-ink");
    const tintEinkBg = getComputedStyle(pv).backgroundColor;
    document.body.classList.remove("e-ink");
    leaf.remove();

    return {
      thIconDisplay,
      thBodyStyle,
      thEmStyle,
      proofContentDisplay,
      proofMathQed,
      multiColDisplay,
      basesHeaderDisplay,
      basesToolbarDisplay,
      schedMask,
      starMask,
      tintLightBg,
      tintEinkBg,
      overrideScreenW,
    };
  });

  await v12Page.setEmulatedMedia({ media: "print" });
  const v12Print = await v12Page.evaluate(() => {
    const pv = document.createElement("div");
    pv.className = "markdown-preview-view is-readable-line-width table-wide override";
    pv.innerHTML = '<div class="markdown-preview-sizer"><div class="el-table"><table><tr><td>x</td></tr></table></div></div>';
    document.body.appendChild(pv);
    const sizerW = pv.querySelector(".markdown-preview-sizer").getBoundingClientRect().width;
    const tableW = pv.querySelector(".el-table").getBoundingClientRect().width;
    pv.remove();
    return { sizerW, tableW };
  });
  await v12Page.close();

  const publishEnhanceCss = fs.readFileSync(path.join(ROOT, "snippets", "wf-publish-enhance.css"), "utf8");
  assert.ok(!publishEnhanceCss.includes("data-footnote-text"), "wf-publish-enhance.css must not use nonexistent data-footnote-text");
  assert.ok(publishEnhanceCss.includes("footnotes li:target"), "wf-publish-enhance.css must style jumped-to :target footnotes");

  assert.equal(v12.thIconDisplay, "none", "[!theorem] must hide default pencil callout icon");
  assert.equal(v12.thBodyStyle, "italic", "[!theorem] body must be italic");
  assert.equal(v12.thEmStyle, "normal", "Nested <em> inside [!theorem] must reset to upright");
  assert.equal(v12.proofContentDisplay, "flow-root", "[!proof] content must use flow-root for QED float containment");
  assert.ok(v12.proofMathQed.includes("\u25a1"), "[!proof] ending in .math-block must render QED tombstone");
  assert.equal(v12.multiColDisplay, "flex", "wf-multi-column snippet must use flex layout");
  assert.equal(v12.basesHeaderDisplay, "none", ".bases-plain must hide .bases-header");
  assert.equal(v12.basesToolbarDisplay, "none", ".bases-plain must hide .bases-toolbar");
  assert.ok(v12.schedMask.includes("data:image/svg+xml"), "wf-semantic-checkboxes [<] must apply SVG mask");
  assert.ok(v12.starMask.includes("data:image/svg+xml"), "wf-semantic-checkboxes [*] must apply SVG mask");
  assert.equal(v12.tintLightBg, "rgb(246, 241, 229)", "wf-paper-tints.css must tint .markdown-preview-view.tint-warm-xuan");
  assert.equal(v12.tintEinkBg, "rgba(0, 0, 0, 0)", "wf-paper-tints.css must yield in body.e-ink");
  assert.ok(v12.overrideScreenW <= 660, ":not(.override) must prevent table-wide expansion on screen");
  assert.ok(v12Print.tableW <= v12Print.sizerW + 2, ":not(.override) must prevent table-wide 156% expansion in @media print");

  // Bookshelf leaf surface & font contract
  const bsHtml = `<!doctype html><html><body class="theme-light"><div class="workspace-leaf-content" data-type="waitforit-bookshelf"><div class="view-content wf-bookshelf-view"><div class="wf-bs-title">书架</div></div></div></body></html>`;
  const bsPage = await openPage(
    `data:text/html;charset=utf-8,${encodeURIComponent(bsHtml)}`,
    { width: 1200, height: 800, deviceScaleFactor: 1 }
  );
  const bsThemeCss = fs.readFileSync(path.join(ROOT, "theme.css"), "utf8");
  await bsPage.evaluate((css) => {
    const s = document.createElement("style");
    s.textContent = css;
    document.head.appendChild(s);
  }, bsThemeCss);
  const bsCheck = await bsPage.evaluate(() => {
    const leaf = document.querySelector('[data-type="waitforit-bookshelf"]');
    const title = leaf.querySelector(".wf-bs-title");
    return {
      leafBg: getComputedStyle(leaf).backgroundColor,
      veilBg: getComputedStyle(leaf, "::before").backgroundImage,
      titleFont: getComputedStyle(title).fontFamily,
    };
  });
  await bsPage.close();
  assert.equal(bsCheck.leafBg, "rgba(0, 0, 0, 0)", "[data-type=\"waitforit-bookshelf\"] leaf must be transparent for radial veil");
  assert.ok(bsCheck.veilBg.includes("radial-gradient"), "[data-type=\"waitforit-bookshelf\"]::before must render radial paper veil");
  assert.ok(bsCheck.titleFont.length > 0, ".wf-bs-title must inherit Waitforit typography tokens");

  // Mobile floating .view-header parity (1.1.4 / 1.1.5 regression guard)
  const mobHtml = `<!doctype html><html><body class="theme-light is-mobile is-floating-nav">
    <div class="workspace-leaf-content" data-type="markdown"><div class="view-header"></div></div>
    <div class="workspace-leaf-content" data-type="waitforit-book-reader"><div class="view-header"></div></div>
    <div class="workspace-leaf-content" data-type="waitforit-bookshelf"><div class="view-header"></div></div>
  </body></html>`;
  const mobPage = await openPage(
    `data:text/html;charset=utf-8,${encodeURIComponent(mobHtml)}`,
    { width: 390, height: 844, deviceScaleFactor: 1 }
  );
  await mobPage.evaluate((css) => {
    const s = document.createElement("style");
    s.textContent = css;
    document.head.appendChild(s);
  }, bsThemeCss);
  const mobHeaders = await mobPage.evaluate(() =>
    ["markdown", "waitforit-book-reader", "waitforit-bookshelf"].map((dt) => {
      const hdr = document.querySelector(`[data-type="${dt}"] > .view-header`);
      const cs = getComputedStyle(hdr);
      return { dt, pos: cs.position, z: Number(cs.zIndex) };
    })
  );
  await mobPage.close();
  for (const h of mobHeaders) {
    assert.equal(h.pos, "absolute", `[data-type="${h.dt}"] mobile floating .view-header must stay position: absolute`);
    assert.ok(h.z >= 5, `[data-type="${h.dt}"] mobile floating .view-header must keep z-index >= 5 (got ${h.z})`);
  }

  console.log("[test:1.2.0] Math/Proof, :not(.override), .bases-plain, Bookshelf & 4 Official Snippets OK");
  console.log("[test] PASS — all offline specimen assertions succeeded");
});
