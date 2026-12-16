import { defineConfig, globalIgnores } from "eslint/config";
import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
  globalIgnores([
    ".next/**",
    ".open-next/**",
    ".wrangler/**",
    "out/**",
    "node_modules/**",
    "next-env.d.ts",
    "cloudflare-env.d.ts",
    "content/generated/**",
    "content/project-bodies.ts",
    "app/fonts/font-data.ts",
  ]),
  ...nextCoreWebVitals,
  {
    rules: {
      "@next/next/no-img-element": "off",
    },
  },
]);
