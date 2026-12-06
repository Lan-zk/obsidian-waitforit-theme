import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildOnce } from "./build.mjs";
import { checkCssBudget, checkThemeContract } from "./check-budget.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function sha256File(filePath) {
  return crypto.createHash("sha256").update(fs.readFileSync(filePath)).digest("hex");
}

const tagArg = process.argv[2] ?? "0.1.0-rc.1";
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "manifest.json"), "utf8"));
const baseVersion = tagArg.replace(/-rc\.\d+$/, "");

if (manifest.version !== baseVersion) {
  throw new Error(
    `Release tag "${tagArg}" base version "${baseVersion}" does not match manifest.json version "${manifest.version}"`
  );
}

buildOnce();

const themeCssPath = path.join(ROOT, "theme.css");
const publishCssPath = path.join(ROOT, "publish.css");
const styleSettingsPath = path.join(ROOT, "src", "style-settings.css");
const themeCss = fs.readFileSync(themeCssPath, "utf8");
const publishCss = fs.existsSync(publishCssPath) ? fs.readFileSync(publishCssPath, "utf8") : "";
const budget = checkCssBudget(themeCss, {
  styleSettingsRaw: fs.readFileSync(styleSettingsPath, "utf8"),
  publishCss,
});
const contractErrors = checkThemeContract(themeCss);
const snippetErrors = [];
const snippetsDir = path.join(ROOT, "snippets");
if (fs.existsSync(snippetsDir)) {
  for (const name of fs.readdirSync(snippetsDir).filter((f) => f.endsWith(".css")).sort()) {
    const sRes = checkCssBudget(fs.readFileSync(path.join(snippetsDir, name), "utf8"));
    for (const err of sRes.errors) snippetErrors.push(`[snippet:${name}] ${err}`);
  }
}
const allErrors = [...budget.errors, ...contractErrors, ...snippetErrors];
if (allErrors.length > 0) {
  throw new Error(`Budget/contract gate failed:\n${allErrors.join("\n")}`);
}

const outDir = path.join(ROOT, "dist", "release", tagArg);
fs.mkdirSync(outDir, { recursive: true });

const releaseFiles = ["manifest.json", "theme.css", "publish.css", "CREDITS.md", "LICENSE"];
const checksumLines = [];

for (const name of releaseFiles) {
  const src = path.join(ROOT, name);
  const dest = path.join(outDir, name);
  fs.copyFileSync(src, dest);
  checksumLines.push(`${sha256File(dest)}  ${name}`);
}

fs.writeFileSync(path.join(outDir, "SHA256SUMS.txt"), checksumLines.join("\n") + "\n", "utf8");
console.log(`[release] staged ${tagArg} in ${path.relative(ROOT, outDir)} (${releaseFiles.length} files)`);
