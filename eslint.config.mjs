/**
 * ESlint configuration file
 */
// @ts-check
import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default tseslint.config(
  {
    ignores: [".vscode-test", "out"],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    plugins: {},
    rules: {
      curly: "warn",
      "@typescript-eslint/no-empty-function": "off",
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
        },
      ],
    },
  },
);
