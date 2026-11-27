/** @type {import("stylelint").Config} */
export default {
  extends: ["stylelint-config-obsidianmd"],
  rules: {
    // Promote Obsidian review warnings to hard errors so regressions fail fast
    "declaration-no-important": true,
    "color-named": "never",
    "property-disallowed-list": ["all"],
    "plugin/no-unsupported-browser-features": [
      true,
      {
        severity: "warning",
        browsers: ["electron >= 43"],
        ignore: ["css-nesting", "css-cascade-layers", "text-decoration", "multicolumn"],
      },
    ],

    // Allow dotted cascade layer namespaces (wf.tokens, wf.prose, ...)
    "layer-name-pattern": "^[a-z][a-z0-9-]*(\\.[a-z][a-z0-9-]*)*$",

    // Allow CodeMirror 6 and Obsidian class/custom-property naming (e.g. .cm-searchMatch)
    "selector-class-pattern": null,
    "custom-property-pattern": null,
    "keyframes-name-pattern": null,

    // Dart Sass expanded output strips blank lines and simple attribute quotes
    "at-rule-empty-line-before": null,
    "rule-empty-line-before": null,
    "comment-empty-line-before": null,
    "custom-property-empty-line-before": null,
    "declaration-empty-line-before": null,
    "selector-attribute-quotes": null,

    // Modern CSS color functions (rgb(var(--wf-veil-rgb) / ...), oklch(), rgba() tokens)
    "color-function-notation": null,
    "alpha-value-notation": null,
    "color-hex-length": null,
    "value-keyword-case": [
      "lower",
      {
        ignoreProperties: [
          "/^--wf-font-/",
          "/^--font-/",
          "font-family",
        ],
      },
    ],
  },
};
