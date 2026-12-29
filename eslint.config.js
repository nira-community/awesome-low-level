import js from "@eslint/js";
import globals from "globals";

export default [
  js.configs.recommended,
  {
    files: ["scripts/offline-worker.js"],
    languageOptions: { globals: globals.serviceworker },
  },
  {
    files: ["www/scripts/**/*.js"],
    languageOptions: { globals: globals.browser },
  },
  { files: ["**/*.mjs"], languageOptions: { globals: globals.node } },
  {
    files: ["scripts/check-browser.mjs", "scripts/check-offline.mjs"],
    languageOptions: { globals: globals.browser },
  },
];
