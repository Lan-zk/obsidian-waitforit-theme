import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as sass from "sass";
import { encodeAssets } from "./encode-assets.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MANIFEST_PATH = path.join(ROOT, "manifest.json");
const VERSIONS_PATH = path.join(ROOT, "versions.json");
const SCSS_ENTRY = path.join(ROOT, "src", "theme.scss");
const PUBLISH_ENTRY = path.join(ROOT, "src", "publish.scss");
const STYLE_SETTINGS_PATH = path.join(ROOT, "src", "style-settings.css");
const OUT_THEME = path.join(ROOT, "theme.css");
const OUT_THEME_EXPANDED = path.join(ROOT, "dist", "theme.expanded.css");
const OUT_PUBLISH = path.join(ROOT, "publish.css");
const OUT_PUBLISH_EXPANDED = path.join(ROOT, "dist", "publish.expanded.css");
const SNIPPETS_SRC_DIR = path.join(ROOT, "src", "snippets");
const SNIPPETS_OUT_DIR = path.join(ROOT, "snippets");

function validateManifest() {
  const raw = fs.readFileSync(MANIFEST_PATH, "utf8");
  const manifest = JSON.parse(raw);

  const required = ["name", "version", "minAppVersion", "author"];
  for (const key of required) {
    if (typeof manifest[key] !== "string" || manifest[key].trim() === "") {
      throw new Error(`manifest.json missing required string field: ${key}`);
    }
  }
  if (/obsidian|theme/i.test(manifest.name)) {
    throw new Error(`manifest.json name "${manifest.name}" must not contain "Obsidian" or "Theme"`);
  }
  if (!/^[A-Za-z0-9 ()+-]+$/.test(manifest.name)) {
    throw new Error(`manifest.json name "${manifest.name}" must use Basic Latin characters only`);
  }
  if (!/^\d+\.\d+\.\d+$/.test(manifest.version)) {
    throw new Error(`manifest.json version "${manifest.version}" must be strict x.y.z semver`);
  }
  if ("id" in manifest || "isDesktopOnly" in manifest) {
    throw new Error("manifest.json must not contain plugin-only fields (id, isDesktopOnly)");
  }

  if (fs.existsSync(VERSIONS_PATH)) {
    const versions = JSON.parse(fs.readFileSync(VERSIONS_PATH, "utf8"));
    if (versions[manifest.version] !== manifest.minAppVersion) {
      throw new Error(
        `versions.json[${manifest.version}] (${versions[manifest.version]}) != manifest.minAppVersion (${manifest.minAppVersion})`
      );
    }
  }

  return manifest;
}

function buildHeader(manifest) {
  return [
    "/*!",
    ` * ${manifest.name} v${manifest.version}`,
    ` * Author: ${manifest.author} (${manifest.authorUrl ?? ""})`,
    " * Theme Code License: MIT (see LICENSE)",
    " * Bundled Fonts:",
    " *   - ET Book: Copyright (c) 2015-2016 Edward Tufte & Adam Schwartz (MIT License)",
    " *   - Commit Mono: Copyright (c) 2023 Eigil Nikolajsen (SIL Open Font License 1.1)",
    " *   See CREDITS.md and LICENSES/ for full license texts.",
    " */",
  ].join("\n");
}

function stripInternalCssComments(css, { keepStylelint = true, keepSettings = false, compactVars = false } = {}) {
  let out = css
    .replace(/\/\*[\s\S]*?\*\//g, (block) => {
      if (block.startsWith("/*!")) return block;
      if (keepSettings && /^\/\*\s*@settings\b/.test(block)) {
        return block;
      }
      if (keepStylelint && /^\/\*\s*stylelint-/.test(block)) return block;
      return "";
    })
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  if (compactVars) {
    out = out.replace(/(--[\w-]+)\s*:\s*([^;}]+)/g, (_m, name, val) => `${name}:${val.trim().replace(/\s*,\s*/g, ",")}`);
  }
  return out;
}

export function buildOnce() {
  const t0 = performance.now();
  const manifest = validateManifest();
  const header = buildHeader(manifest);

  const embeddedAssetsPath = path.join(ROOT, "src", "00-tokens", "_assets-embedded.scss");
  const embeddedFontsPath = path.join(ROOT, "src", "00-tokens", "_fonts-embedded.scss");
  if (!fs.existsSync(embeddedAssetsPath) || !fs.existsSync(embeddedFontsPath)) {
    encodeAssets();
  }

  const loadPaths = [path.join(ROOT, "src")];
  const styleSettings = fs.existsSync(STYLE_SETTINGS_PATH)
    ? fs.readFileSync(STYLE_SETTINGS_PATH, "utf8").trim()
    : "";

  // Expanded artifact for line-accurate stylelint checks (preserves /* stylelint-* */ comments)
  const expandedCompiled = stripInternalCssComments(
    sass.compile(SCSS_ENTRY, {
      charset: false,
      style: "expanded",
      loadPaths,
    }).css,
    { keepStylelint: true }
  );
  const expandedParts = [header, expandedCompiled];
  if (styleSettings.length > 0) expandedParts.push(styleSettings);
  fs.mkdirSync(path.dirname(OUT_THEME_EXPANDED), { recursive: true });
  fs.writeFileSync(OUT_THEME_EXPANDED, expandedParts.join("\n\n") + "\n", "utf8");

  // Compressed production theme.css with verbatim /* @settings */ YAML preserved
  const compiled = stripInternalCssComments(
    sass.compile(SCSS_ENTRY, {
      charset: false,
      style: "compressed",
      loadPaths,
    }).css,
    { keepStylelint: false, compactVars: true }
  );

  const parts = [header, compiled];
  if (styleSettings.length > 0) {
    parts.push(styleSettings);
  }

  const themeCss = parts.join("\n\n") + "\n";
  fs.writeFileSync(OUT_THEME, themeCss, "utf8");

  if (fs.existsSync(PUBLISH_ENTRY)) {
    const publishExpanded = stripInternalCssComments(
      sass.compile(PUBLISH_ENTRY, {
        charset: false,
        style: "expanded",
        loadPaths,
      }).css,
      { keepStylelint: true }
    );
    fs.writeFileSync(OUT_PUBLISH_EXPANDED, `${header}\n\n${publishExpanded}\n`, "utf8");

    const publishCompiled = stripInternalCssComments(
      sass.compile(PUBLISH_ENTRY, {
        charset: false,
        style: "compressed",
        loadPaths,
      }).css,
      { keepStylelint: false, compactVars: true }
    );
    fs.writeFileSync(OUT_PUBLISH, `${header}\n\n${publishCompiled}\n`, "utf8");
  }

  // Compile optional official snippets (`src/snippets/*.scss` -> `snippets/*.css`)
  let snippetCount = 0;
  if (fs.existsSync(SNIPPETS_SRC_DIR)) {
    const snippetFiles = fs
      .readdirSync(SNIPPETS_SRC_DIR, { withFileTypes: true })
      .filter((entry) => entry.isFile() && entry.name.endsWith(".scss") && !entry.name.startsWith("_"))
      .map((entry) => entry.name)
      .sort();
    const expectedOut = new Set(snippetFiles.map((f) => `${f.slice(0, -5)}.css`));
    if (fs.existsSync(SNIPPETS_OUT_DIR)) {
      for (const entry of fs.readdirSync(SNIPPETS_OUT_DIR, { withFileTypes: true })) {
        if (entry.isFile() && entry.name.endsWith(".css") && !expectedOut.has(entry.name)) {
          fs.unlinkSync(path.join(SNIPPETS_OUT_DIR, entry.name));
        }
      }
    }
    if (snippetFiles.length > 0) {
      fs.mkdirSync(SNIPPETS_OUT_DIR, { recursive: true });
      for (const fileName of snippetFiles) {
        const name = fileName.slice(0, -5);
        const compiledSnippet = stripInternalCssComments(
          sass.compile(path.join(SNIPPETS_SRC_DIR, fileName), {
            charset: false,
            style: "expanded",
            loadPaths,
          }).css,
          { keepSettings: true }
        );
        fs.writeFileSync(
          path.join(SNIPPETS_OUT_DIR, `${name}.css`),
          `/* Waitforit Official Snippet: ${name} */\n\n${compiledSnippet}\n`,
          "utf8"
        );
        snippetCount++;
      }
    }
  }

  const testVaultRoot = path.join(ROOT, "test-vault");
  if (fs.existsSync(testVaultRoot)) {
    const vaultThemeDir = path.join(testVaultRoot, ".obsidian", "themes", manifest.name);
    fs.mkdirSync(vaultThemeDir, { recursive: true });
    fs.writeFileSync(path.join(vaultThemeDir, "theme.css"), themeCss, "utf8");
    fs.writeFileSync(
      path.join(vaultThemeDir, "manifest.json"),
      fs.readFileSync(MANIFEST_PATH, "utf8"),
      "utf8"
    );
  }

  const bytes = Buffer.byteLength(themeCss, "utf8");
  const ms = (performance.now() - t0).toFixed(1);
  const snippetSuffix = snippetCount > 0 ? ` + ${snippetCount} snippet(s)` : "";
  console.log(`[build] theme.css (${(bytes / 1024).toFixed(2)} KB)${snippetSuffix} built in ${ms}ms`);
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  buildOnce();

  if (process.argv.includes("--watch")) {
    const { default: chokidar } = await import("chokidar");
    const watcher = chokidar.watch([path.join(ROOT, "src"), MANIFEST_PATH], {
      ignoreInitial: true,
    });
    let timer = null;
    watcher.on("all", (_event, changedPath) => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        try {
          console.log(`[watch] change detected: ${path.relative(ROOT, changedPath)}`);
          buildOnce();
        } catch (err) {
          console.error(`[watch] build error: ${err.message}`);
        }
      }, 40);
    });
    console.log("[watch] watching src/ and manifest.json ...");
  }
}
