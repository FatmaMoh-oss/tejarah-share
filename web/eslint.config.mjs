import pluginJs from "@eslint/js";
import tseslint from "typescript-eslint";
import pluginReact from "eslint-plugin-react";

/** @type {import('eslint').Linter.Config[]} */
export default [
  { files: ["**/*.{js,mjs,cjs,ts,jsx,tsx}"] },
  pluginJs.configs.recommended,
  ...tseslint.configs.recommended,
  pluginReact.configs.flat.recommended,
  {
    settings: {
      react: {
        version: "detect", // Auto-detect React version
      },
    },
    rules: {
      "react/react-in-jsx-scope": "off", // ✅ Fix for React 17+ JSX
      "react/prop-types": "off", // Disable prop-types as we use TypeScript for type checking
    },
  },
];
