# Credits & Third-Party Licenses

**Waitforit** is an original Obsidian community theme licensed under the [MIT License](./LICENSE).
Nothing in this file relicenses third-party fonts or reference works; bundled font subsets remain governed by their respective open-source licenses below.

---

## Bundled Fonts (`theme.css` Base64 WOFF2 Latin Subsets)

To comply with Obsidian's 100% offline theme policy (`data:` URIs only, zero external network requests), `theme.css` embeds trimmed Latin `.woff2` subsets of two open-source font families. CJK typefaces (`Chill Jinshu Song`, `Noto Serif SC`, `LXGW WenKai Screen`, `Songti SC`, `Kaiti SC`, etc.) are **never** bundled; they resolve locally via CSS font stacks.

| Family | Role | Copyright & Attribution | License | Subset Files (`assets/fonts/`) |
| :--- | :--- | :--- | :--- | :--- |
| **ET Book** | Primary Latin serif prose, true old-style italic (`H2`/`H3`, emphasis, epigraphs), bold | Copyright (c) 2015–2016 Edward Tufte & Adam Schwartz; designed by Dmitry Krasny, Bonnie Scranton, and Edward Tufte (<https://github.com/edwardtufte/et-book>) | MIT License ([`LICENSES/ET-Book-MIT.txt`](./LICENSES/ET-Book-MIT.txt)) | `et-book-400-roman-osf-latin.woff2`, `et-book-400-italic-osf-latin.woff2`, `et-book-700-bold-lf-latin.woff2` |
| **Commit Mono** | Monospace voice for inline/block code, YAML Properties ledger, and technical metadata | Copyright (c) 2023 Eigil Nikolajsen (`eigi0088@gmail.com`, <https://github.com/eigilnikolajsen/commit-mono>) | SIL Open Font License 1.1 ([`LICENSES/Commit-Mono-OFL.txt`](./LICENSES/Commit-Mono-OFL.txt)) | `commit-mono-400-latin.woff2`, `commit-mono-700-latin.woff2` |

---

## Original Visual Assets

- **Paper Grain Textures (`assets/textures/grain-light.png`, `grain-dark.png`)**: Original `120×120` monochrome tileable paper-grain textures authored for the Waitforit family under the MIT License.

---

## Typographic & Architectural Inspiration

- **[Tufte CSS](https://github.com/edwardtufte/tufte-css)** by Dave Liepmann & Edward Tufte (MIT License) — inspiration for left-anchored prose proportion, unboxed epigraphs, Booktabs tables, and permanent right-hand marginalia track.
- **[waitforit-theme](https://github.com/Lan-zk)** (MIT License) — surface tokens (`Sheet`, radial `Veil`, `120px` static grain, zero-elevation geometry, and shepherd's-crook cursor language).
- **[MD Reader (`obsidian-md-reader`)](https://github.com/mrrepac/obsidian-md-reader)** by mrrepac & **[Pagewise (`obsidian-pagewise`)](https://github.com/ttangents/obsidian-pagewise)** by ttangents (MIT License) — architectural reference for the companion plugin's CSS multicolumn pagination, heading-packed render blocks, and debounced ResizeObserver relayout discipline (see `docs/05-pagination-engine-reference.md`).
