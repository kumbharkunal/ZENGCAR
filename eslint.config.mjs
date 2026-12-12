import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Local reading material and tooling, never part of the app.
    ".design-skills/**",
    "_client-assets/**",
    ".claude/**",
    "test-results/**",
    "playwright-report/**",
    "docs/lighthouse/**",
  ]),
]);

export default eslintConfig;
