export default [
  {
    files: ["www/scripts/*.js", "scripts/*.mjs"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        AbortSignal: "readonly",
        clearTimeout: "readonly",
        document: "readonly",
        fetch: "readonly",
        location: "readonly",
        setTimeout: "readonly",
        URL: "readonly",
        window: "readonly",
      },
    },
    rules: {
      eqeqeq: "error",
      indent: ["error", 2, { SwitchCase: 1 }],
      "no-tabs": "error",
      "no-trailing-spaces": "error",
      "no-undef": "error",
      "no-unreachable": "error",
      "no-unused-vars": ["error", { args: "none" }],
      "no-var": "error",
      "prefer-const": "error",
      semi: ["error", "always"],
    },
  },
  {
    files: ["scripts/*.mjs"],
    languageOptions: {
      globals: {
        console: "readonly",
        process: "readonly",
        URLSearchParams: "readonly",
      },
    },
  },
  {
    files: ["www/scripts/creators.js", "scripts/*.mjs"],
    rules: {
      curly: ["error", "all"],
      quotes: [
        "error",
        "single",
        { avoidEscape: true, allowTemplateLiterals: true },
      ],
      "max-len": ["error", { code: 80, ignoreUrls: true }],
      "object-curly-spacing": ["error", "never"],
    },
  },
];
