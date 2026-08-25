import js from "@eslint/js";
import globals from "globals";

export default [
  js.configs.recommended,
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.browser
      }
    },
    rules: {
      "no-console": ["warn", { allow: ["warn", "error"] }],
      "no-unused-vars": [
        "error",
        {
          "argsIgnorePattern": "^_", // игнорировать параметры, начинающиеся с _
          "varsIgnorePattern": "^_"   // игнорировать переменные, начинающиеся с _
        }
      ]
    }
  }
];