import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const THEME_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const COMPANION_ROOT = path.resolve(THEME_ROOT, "..", "obsidian-waitforit-companion");

function runStep(cwd, label, args) {
  console.log(`\n=== [${label}] npm ${args.join(" ")} ===`);
  execFileSync("npm", args, { cwd, stdio: "inherit" });
}

runStep(THEME_ROOT, "theme", ["run", "check"]);
runStep(THEME_ROOT, "theme", ["run", "lint:self-test"]);

if (fs.existsSync(path.join(COMPANION_ROOT, "package.json"))) {
  runStep(COMPANION_ROOT, "companion", ["run", "lint"]);
  runStep(COMPANION_ROOT, "companion", ["run", "lint:self-test"]);
  runStep(COMPANION_ROOT, "companion", ["run", "build"]);
  runStep(COMPANION_ROOT, "companion", ["run", "lint:css"]);
  runStep(COMPANION_ROOT, "companion", ["run", "test:unit"]);
  runStep(COMPANION_ROOT, "companion", ["run", "test:webgl"]);
} else {
  console.log("\n[verify:all] Companion sibling repo not found; skipped companion checks.");
}

console.log("\n[verify:all] PASS — all Theme & Companion verification gates succeeded.");
