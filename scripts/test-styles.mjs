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

  // Outer right Margin Track (RV + Sidenote + LP unfocused)
  assert.ok(wide.m1Left >= wide.p1Right + 24, "1600px (RV): margin-1 must float into right Margin Track");
  assert.ok(wide.sn1Left >= wide.p1Right + 24, "1600px (RV): .sidenote must float into right Margin Track");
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

  // 5. 0.4.0 Quiet Interface: Bare Chrome, Focus Mode, Shepherd Cursor Safety, Reduced Motion, Print A4 Two-Column & Mobile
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
    const bodyCursor = getComputedStyle(document.body).cursor;
    const renderedCursor = getComputedStyle(document.querySelector(".markdown-rendered")).cursor;
    const appRegionTab = getComputedStyle(activeTab).getPropertyValue("-webkit-app-region").trim();

    document.body.classList.add("wf-focus-mode");
    tabContainer.getAnimations().forEach((a) => a.finish());
    const focusSidebarDisplay = getComputedStyle(document.querySelector(".mod-left-split")).display;
    const focusTabBarOpacity = parseFloat(getComputedStyle(tabContainer).opacity);
    document.body.classList.remove("wf-focus-mode");

    document.body.classList.add("wf-system-cursor");
    const systemCursor = getComputedStyle(document.body).cursor;
    document.body.classList.remove("wf-system-cursor");

    return {
      idleActiveTabOpacity,
      idleInactiveTabOpacity,
      idleActiveTreeOpacity,
      idleInactiveTreeOpacity,
      bodyCursor,
      renderedCursor,
      appRegionTab,
      focusSidebarDisplay,
      focusTabBarOpacity,
      systemCursor,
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
  assert.ok(quiet.bodyCursor.includes("data:image/svg+xml"), "Desktop body must use inline SVG shepherd crook cursor");
  assert.equal(quiet.renderedCursor, "auto", "Reading View prose must preserve native auto/text cursor");
  assert.equal(quiet.appRegionTab, "no-drag", "Interactive tabs must preserve -webkit-app-region: no-drag");
  assert.equal(quiet.focusSidebarDisplay, "none", "Focus Mode must hide sidebars");
  assert.equal(quiet.focusTabBarOpacity, 0, "Focus Mode must fade top tab bar to 0 when idle");
  assert.equal(quiet.systemCursor, "default", "body.wf-system-cursor must restore system cursor");
  assert.equal(reducedMotionChromeVar, "0ms", "prefers-reduced-motion must zero --wf-motion-chrome");

  // Print `@media print` D-3 A4 Two-Column Handout + Real PDF Export
  const printPage = await openPage(MARGIN_URL, { width: 900, height: 1100 });
  const lpEditorCursor = await printPage.evaluate(() =>
    getComputedStyle(document.getElementById("lp-cm-content")).cursor
  );
  assert.equal(lpEditorCursor, "text", "Live Preview .cm-content must strictly preserve text I-beam cursor");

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

  console.log("[test:0.4.0] Bare Chrome, Focus Mode, Shepherd Cursor, Reduced Motion & A4 Two-Column PDF Print OK");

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
      "line-height-normal": "",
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

    return { before, after, kaitiProseFont, songtiMargVar };
  }, defaultPreset);
  await presetPage.close();

  assert.deepEqual(eq.after, eq.before, "1.0.0 Default Style Settings preset must match uninstalled theme identically");
  assert.ok(eq.kaitiProseFont.includes("Kaiti"), "Preset 03 wf-prose-kaiti must switch prose to Kaiti stack");
  assert.ok(eq.songtiMargVar.includes("--wf-font-prose-cjk") || eq.songtiMargVar.includes("Songti"), "Preset 02 wf-marginalia-songti must switch marginalia to Songti stack");

  console.log(`[test:1.0.0] Style Settings (${settingIds.length}/35 items) default equivalence & 4 presets OK`);
  console.log("[test] PASS — all offline specimen assertions succeeded");
});
