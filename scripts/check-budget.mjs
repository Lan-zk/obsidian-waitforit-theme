import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import stylelint from "stylelint";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export const BUDGETS = {
  maxThemeBytes: 225 * 1024, // 225 KB Wave 2 waterline (<= 250 KB store hard cap)
  maxPublishBytes: 32 * 1024, // 32 KB Publish lightweight cap
  maxHasCount: 8,             // <= 8 :has() selectors across entire theme
  maxStyleSettings: 35,       // <= 35 Style Settings controls
};

export const REQUIRED_THEME_CONTRACT = [
  "--wf-paper",
  "--wf-ink",
  "--wf-muted-ink",
  "--wf-faint-ink",
  "--wf-hairline",
  "--wf-veil-rgb",
  "--wf-ease",
  "--wf-hl-red",
  "--wf-hl-strength",
  "--wf-search-match-bg",
  "--wf-search-match-line",
  "--wf-menu-shadow",
  "--wf-font-prose",
  "--wf-font-italic",
  "--wf-font-marginalia",
  "--wf-font-ui",
  "--wf-font-mono",
  "--wf-font-latin-prose",
  "--wf-font-cjk-prose",
  "--wf-font-latin-marginalia",
  "--wf-font-cjk-marginalia",
  ".wf-margin-check",
  ".wf-margin-toggle",
  ".sidenote-number",
  ".sidenote",
  ".wf-reader-content",
  ".wf-reader-toc",
  ".wf-reader-fn-pop",
  ".wf-reader-aa-pop",
  ".wf-reader-search",
  "mark.wf-reader-hit",
  ".wf-md-toc-card",
  ".wf-md-toc-preview",
  ".wf-md-toc-tick",
  ".wf-anno-topbar",
  ".wf-anno-float",
  ".wf-anno-note-pop",
  ".wf-anno-drawer",
  ".wf-lightbox",
  ".wf-lp-fn-aside",
  ".wf-marg-ref",
  "waitforit-book-reader",
  "waitforit-bookshelf",
  ".wf-bookshelf-view",
  "SimSun",
  "Noto Sans CJK SC",
  "Consolas",
  "body.wf-focus-mode",
  "body.wf-no-veil",
  "body.e-ink",
];

export function checkThemeContract(css) {
  const code = stripComments(css);
  const missing = REQUIRED_THEME_CONTRACT.filter((token) => !code.includes(token));
  return missing.map((token) => `[contract] theme.css missing shared token/selector "${token}"`);
}

const DEPRECATED_OBS_VARS_RE =
  /--(?:background-primary-alt-rgb|background-primary-rgb|background-secondary-alt-rgb|background-secondary-rgb|text-normal-rgb|interactive-accent-rgb|accent-[hsl])\b/g;

const FORBIDDEN_MONO_OVERRIDE_RE = /--mono-(?:0|100)\s*:/g;

function stripComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, "");
}

export function computeSizeBreakdown(css, publishCss = "") {
  const totalBytes = Buffer.byteLength(css, "utf8");

  let fontsBytes = 0;
  for (const match of css.matchAll(/@font-face\s*\{[^}]*\}/g)) {
    fontsBytes += Buffer.byteLength(match[0], "utf8");
  }

  let assetsBytes = 0;
  for (const match of css.matchAll(/url\(\s*["']?data:image\/[^)"']+["']?\s*\)/gi)) {
    assetsBytes += Buffer.byteLength(match[0], "utf8");
  }

  const settingsMatch = css.match(/\/\*\s*@settings[\s\S]*?\*\//);
  const styleSettingsBytes = settingsMatch ? Buffer.byteLength(settingsMatch[0], "utf8") : 0;
  const cssRulesBytes = Math.max(0, totalBytes - fontsBytes - assetsBytes - styleSettingsBytes);
  const publishBytes = publishCss ? Buffer.byteLength(publishCss, "utf8") : 0;

  return {
    totalBytes,
    fontsBytes,
    assetsBytes,
    styleSettingsBytes,
    cssRulesBytes,
    publishBytes,
  };
}

export function checkCssBudget(css, { styleSettingsRaw = "", publishCss = "" } = {}) {
  const errors = [];
  const bytes = Buffer.byteLength(css, "utf8");

  if (bytes > BUDGETS.maxThemeBytes) {
    errors.push(
      `[budget] theme.css size ${(bytes / 1024).toFixed(2)} KB exceeds ${BUDGETS.maxThemeBytes / 1024} KB limit`
    );
  }
  if (publishCss) {
    const pubBytes = Buffer.byteLength(publishCss, "utf8");
    if (pubBytes > BUDGETS.maxPublishBytes) {
      errors.push(
        `[budget] publish.css size ${(pubBytes / 1024).toFixed(2)} KB exceeds ${BUDGETS.maxPublishBytes / 1024} KB limit`
      );
    }
    const pubCode = stripComments(publishCss);
    if (/!important\b/i.test(pubCode)) {
      errors.push("[budget:publish.css] found forbidden !important declaration");
    }
    const pubUrlRe = /url\(\s*(['"]?)([^'")]+)\1\s*\)/gi;
    let pubUrlMatch;
    while ((pubUrlMatch = pubUrlRe.exec(pubCode)) !== null) {
      const target = pubUrlMatch[2].trim();
      if (!target.startsWith("data:")) {
        errors.push(`[budget:publish.css] disallowed non-data url(): url("${target}")`);
      }
    }
    const pubHas = pubCode.match(/:has\s*\(/g) ?? [];
    if (pubHas.length > BUDGETS.maxHasCount) {
      errors.push(`[budget:publish.css] :has() count ${pubHas.length} exceeds limit ${BUDGETS.maxHasCount}`);
    }
    if (/\.markdown-source-view\b|\.cm-/m.test(pubCode)) {
      errors.push("[budget:publish.css] editor-only selectors (.markdown-source-view / .cm-*) must not ship in publish.css");
    }
    if (/@layer\b/i.test(pubCode)) {
      errors.push("[budget:publish.css] @layer is disallowed (Obsidian CSS is unlayered)");
    }
  }

  const code = stripComments(css);

  // 1. Zero !important
  const importantMatches = code.match(/!important\b/gi) ?? [];
  if (importantMatches.length > 0) {
    errors.push(`[budget] found ${importantMatches.length} !important declaration(s); expected 0`);
  }

  // 2. Zero external or file/relative URLs (only data: allowed)
  const urlRe = /url\(\s*(['"]?)([^'")]+)\1\s*\)/gi;
  let urlMatch;
  while ((urlMatch = urlRe.exec(code)) !== null) {
    const target = urlMatch[2].trim();
    if (!target.startsWith("data:")) {
      errors.push(`[budget] disallowed non-data url(): url("${target}")`);
    }
  }

  // 3. :has() count <= 8 and no broad root/body :has()
  const hasMatches = code.match(/:has\s*\(/g) ?? [];
  if (hasMatches.length > BUDGETS.maxHasCount) {
    errors.push(
      `[budget] :has() count ${hasMatches.length} exceeds limit ${BUDGETS.maxHasCount}`
    );
  }
  if (/(?:^|[\s,;}])(?:body|html|:root)\s*:has\s*\(/m.test(code)) {
    errors.push("[budget] broad root/body :has() selector is forbidden");
  }

  // 4. Deprecated Obsidian RGB/HSL variables
  const deprecatedMatches = code.match(DEPRECATED_OBS_VARS_RE) ?? [];
  if (deprecatedMatches.length > 0) {
    errors.push(
      `[budget] deprecated Obsidian RGB/HSL variable(s) used: ${[...new Set(deprecatedMatches)].join(", ")}`
    );
  }

  // 5. Forbidden --mono-0 / --mono-100 overrides
  const monoMatches = code.match(FORBIDDEN_MONO_OVERRIDE_RE) ?? [];
  if (monoMatches.length > 0) {
    errors.push("[budget] overriding --mono-0 or --mono-100 is forbidden by Obsidian guidelines");
  }

  // 5b. Historical Obsidian / cross-platform regressions
  if (/@layer\b/i.test(code)) {
    errors.push("[compat] @layer is disallowed (loses cascade against unlayered Obsidian app.css)");
  }
  if (/\b100vh\b/i.test(code)) {
    errors.push("[compat] 100vh is disallowed (use 100dvh or 100% for mobile toolbar safety)");
  }
  if (/scrollbar-width\s*:\s*thin\b/i.test(code)) {
    errors.push("[compat] scrollbar-width: thin is disallowed (forces Win32 arrowed scrollbars on Windows)");
  }
  if (/--toggle-radius\s*:\s*0(?:px)?\s*[;}]/i.test(code)) {
    errors.push("[compat] --toggle-radius must remain capsule-shaped (do not set to 0)");
  }

  // 6. Style Settings item count <= 35 & Chinese copy jargon guard
  if (styleSettingsRaw) {
    const settingsBlockMatch = styleSettingsRaw.match(/\/\*\s*@settings([\s\S]*?)\*\//);
    if (settingsBlockMatch) {
      const idMatches = settingsBlockMatch[1].match(/^\s*-\s+id\s*:/gm) ?? [];
      if (idMatches.length > BUDGETS.maxStyleSettings) {
        errors.push(
          `[budget] Style Settings count ${idMatches.length} exceeds limit ${BUDGETS.maxStyleSettings}`
        );
      }
      const bannedZh = ["翻书器", "正摆", "案头", "藏书笺", "纸纱", "声部", "字体令牌"];
      const zhLines = settingsBlockMatch[1].match(/^\s*(?:title|description)\.zh\s*:.*$/gm) ?? [];
      for (const line of zhLines) {
        for (const term of bannedZh) {
          if (line.includes(term)) {
            errors.push(`[copy] Style Settings Chinese copy contains banned term "${term}": ${line.trim()}`);
          }
        }
      }
    }
  }

  return { bytes, hasCount: hasMatches.length, errors };
}

async function runSelfTest() {
  const cases = [
    {
      name: "!important declaration",
      css: ".theme-light { --wf-paper: #faf9f6 !important; }\n",
    },
    {
      name: "external https url()",
      css: ".theme-light { background-image: url(\"https://example.com/grain.png\"); }\n",
    },
    {
      name: "named CSS color",
      css: ".theme-light { color: white; }\n",
    },
    {
      name: "unannotated :has() selector",
      css: ".cm-callout:has(> .callout) { margin: 0; }\n",
    },
    {
      name: "broad body:has() selector",
      css: "/* stylelint-disable-next-line selector-pseudo-class-disallowed-list -- test */\nbody:has(.cm-gutters) { margin: 0; }\n",
    },
    {
      name: "deprecated --interactive-accent-rgb variable",
      css: ".theme-light { color: rgba(var(--interactive-accent-rgb), 0.2); }\n",
    },
    {
      name: "forbidden --mono-0 override",
      css: ".theme-light { --mono-0: #000000; }\n",
    },
    {
      name: "@layer cascade trap",
      css: "@layer theme { .theme-light { --wf-paper: #faf9f6; } }\n",
    },
    {
      name: "100vh mobile toolbar trap",
      css: ".wf-test { height: 100vh; }\n",
    },
    {
      name: "scrollbar-width: thin Win32 trap",
      css: ".wf-test { scrollbar-width: thin; }\n",
    },
    {
      name: "collapsed --toggle-radius: 0px",
      css: ".theme-light { --toggle-radius: 0px; }\n",
    },
  ];

  for (const tc of cases) {
    const lintRes = await stylelint.lint({
      code: tc.css,
      configFile: path.join(ROOT, "stylelint.config.mjs"),
      maxWarnings: 0,
    });
    const lintFailed = lintRes.errored || (lintRes.results[0]?.warnings?.length ?? 0) > 0;
    const budgetRes = checkCssBudget(tc.css);
    const budgetFailed = budgetRes.errors.length > 0;

    if (!lintFailed && !budgetFailed) {
      throw new Error(`[self-test] FAILED to block violation case: ${tc.name}`);
    }
  }
  const settingsSelfRes = checkCssBudget("", {
    styleSettingsRaw: "/* @settings\nname: Test\nid: test\nsettings:\n  - id: bad\n    title.zh: 翻书器\n*/",
  });
  if (settingsSelfRes.errors.length === 0) {
    throw new Error("[self-test] FAILED to block violation case: banned Chinese term in Style Settings");
  }
  const pubSelfRes = checkCssBudget("", {
    publishCss: ".markdown-source-view .cm-callout { color: var(--wf-ink); }",
  });
  if (pubSelfRes.errors.length === 0) {
    throw new Error("[self-test] FAILED to block violation case: editor-only selector in publish.css");
  }
  console.log(`[lint:self-test] all ${cases.length + 2} intentional violation cases were blocked`);
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  if (process.argv.includes("--self-test")) {
    await runSelfTest();
    process.exit(0);
  }

  const themePath = path.join(ROOT, "theme.css");
  const publishPath = path.join(ROOT, "publish.css");
  const styleSettingsPath = path.join(ROOT, "src", "style-settings.css");
  const css = fs.readFileSync(themePath, "utf8");
  const publishCss = fs.existsSync(publishPath) ? fs.readFileSync(publishPath, "utf8") : "";
  const styleSettingsRaw = fs.existsSync(styleSettingsPath)
    ? fs.readFileSync(styleSettingsPath, "utf8")
    : "";

  const res = checkCssBudget(css, { styleSettingsRaw, publishCss });
  const contractErrors = checkThemeContract(css);
  const snippetErrors = [];
  const snippetsDir = path.join(ROOT, "snippets");
  if (fs.existsSync(snippetsDir)) {
    for (const name of fs.readdirSync(snippetsDir).filter((f) => f.endsWith(".css")).sort()) {
      const sCss = fs.readFileSync(path.join(snippetsDir, name), "utf8");
      const sRes = checkCssBudget(sCss);
      for (const err of sRes.errors) {
        snippetErrors.push(`[snippet:${name}] ${err}`);
      }
    }
  }
  const allErrors = [...res.errors, ...contractErrors, ...snippetErrors];
  if (allErrors.length > 0) {
    for (const err of allErrors) console.error(err);
    process.exit(1);
  }

  const breakdown = computeSizeBreakdown(css, publishCss);
  const toKb = (n) => `${(n / 1024).toFixed(2)} KB`;
  console.log(
    `[budget] OK — ${toKb(res.bytes)} / ${BUDGETS.maxThemeBytes / 1024} KB safe waterline, :has() = ${res.hasCount}/${BUDGETS.maxHasCount}, contract = ${REQUIRED_THEME_CONTRACT.length}/${REQUIRED_THEME_CONTRACT.length}`
  );
  console.log(
    `[budget:breakdown] fonts=${toKb(breakdown.fontsBytes)} | assets=${toKb(breakdown.assetsBytes)} | style-settings=${toKb(breakdown.styleSettingsBytes)} | css-rules=${toKb(breakdown.cssRulesBytes)} | publish.css=${toKb(breakdown.publishBytes)}`
  );
}
