# Official Market Release Checklist（T-23 / REL-01–03）

> Two repos, one release wave: Theme `1.2.0` and Companion `0.4.0` target the same day. Verify every item before creating the matching Git tag; the tag must equal `manifest.json`'s `version` exactly.

## 1. Theme (`obsidian-waitforit-theme`)

| Check | How to verify | Status |
| :--- | :--- | :---: |
| `manifest.json` version = `package.json` version = `1.2.0` | `node -e "..."` / diff | ✅ |
| `minAppVersion` = `1.14.0` and no beta-only APIs | manifest review | ✅ |
| `LICENSE` + `CREDITS.md` + bundled font licenses present | `ls LICENSE CREDITS.md LICENSES/` | ✅ |
| No external network requests in shipped CSS | `npm run check` (budget/external guard) | ✅ |
| `theme.css` and `publish.css` build clean; no lint warnings | `npm run check && npm run lint:self-test` | ✅ |
| `screenshot.png` is 512×288 and reflects current visuals | `npm run shots` when Chrome is available | ⚠ host locked: existing image, regenerate before tag |
| README / README-zh document snippets and config priority | manual read | ✅ |
| Showcase vault opens and renders `30-showcase/00-index.md` | manual open (`test-vault/README.md`) | ⚠ GUI verification deferred (D-06) |
| Release workflow uploads `manifest.json`, `theme.css`, `publish.css`, `CREDITS.md` | `.github/workflows/ci.yml` | ✅ |

## 2. Companion (`obsidian-waitforit-companion`)

| Check | How to verify | Status |
| :--- | :--- | :---: |
| `manifest.json` version = `package.json` version = `0.4.0` | diff | ✅ |
| `versions.json` maps `0.4.0` → `1.14.0` | read | ✅ |
| `LICENSE` present; README / README-zh / CHANGELOG updated | read | ✅ |
| Build emits `main.js` + `styles.css`, no dev-only assets | `npm run build` | ✅ |
| Lint red lines: no `.style.*`, `innerHTML`, `document.createElement`, dynamic tooltips | `npm run lint && npm run lint:self-test` | ✅ |
| Unit + Chromium + bench suites green | `npm test` | ✅ |
| No network calls, no telemetry | code audit / lint | ✅ |
| Release asset parity (`attest-release.yml` compares tag assets) | workflow review | ✅ |
| Marketplace metadata (name, author, description ≤ 250 chars, repo URL) | manifest read | ✅ |

## 3. External submission (user action, not automatable here)

1. Tag `1.2.0` in the theme repo and `0.4.0` in the companion repo; push tags so CI publishes release assets.
2. Theme: submit a PR to `obsidianmd/obsidian-releases` adding `Waitforit` to the community themes list.
3. Companion: submit a PR to `obsidianmd/obsidian-releases` adding the plugin entry (`id: waitforit-companion`, `repo: Lan-zk/obsidian-waitforit-companion`).
4. Attach the regenerated 512×288 `screenshot.png` to the theme release and verify the rendered README on GitHub (bilingual links, no broken relative paths).
5. After marketplace approval, update both READMEs with the official listing links.

## 4. Config priority contract (shipped in both repos)

- Theme Style Settings own prose, marginalia, E-Ink, focus, and paper voices.
- Companion overrides a voice **only** when the user actively selects a non-`default` preset; `default` inherits the theme stack.
- Companion motion/shader features respect `body.e-ink`, `body.wf-focus-mode`, and `prefers-reduced-motion: reduce`.
