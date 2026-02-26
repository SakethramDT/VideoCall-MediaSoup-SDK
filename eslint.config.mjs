import js from "@eslint/js";
import globals from "globals";

export default [
  // Base recommended rules
  js.configs.recommended,

  {
    files: ["**/*.js"],
    ignores: ["node_modules/**", "dist/**", "build/**"],

    languageOptions: {
      ecmaVersion: "latest",

      // 🔑 THIS IS THE KEY PART
      sourceType: "script", // CommonJS, NOT module

      globals: {
        ...globals.node,     // require, module, process, setInterval, etc.
        ...globals.es2021
      }
    },

    rules: {
      /* ---- Correctness ---- */
      "no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
      "no-undef": "error",

      /* ---- Style (backend friendly) ---- */
      "semi": ["error", "always"],
      "quotes": ["error", "double"],

      /* ---- Practical backend rules ---- */
      "no-console": "off"
    }
  }
];
