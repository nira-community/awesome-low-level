import js from "@eslint/js";
import globals from "globals";

export default [
  js.configs.recommended,
  {
    files: ["www/scripts/**/*.js"],
    languageOptions: { globals: globals.browser },
  },
  { files: ["**/*.mjs"], languageOptions: { globals: globals.node } },
  {
    files: ["scripts/check-browser.mjs"],
    languageOptions: { globals: globals.browser },
  },
];
