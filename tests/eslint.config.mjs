export default [{
  files: ["www/scripts/*.js"],
  languageOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
    globals: {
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
    "eqeqeq": "error",
    "indent": ["error", 2, {SwitchCase: 1}],
    "no-tabs": "error",
    "no-trailing-spaces": "error",
    "no-undef": "error",
    "no-unreachable": "error",
    "no-unused-vars": ["error", {args: "none"}],
    "no-var": "error",
    "prefer-const": "error",
    "semi": ["error", "always"],
  },
}];
