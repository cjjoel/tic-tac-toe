import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import astro from "eslint-plugin-astro";
import betterTailwindcss from "eslint-plugin-better-tailwindcss";
import tseslint from "typescript-eslint";

export default defineConfig(
  globalIgnores(["dist/", ".astro/"]),
  js.configs.recommended,
  {
    files: ["**/*.ts", "**/*.astro"],
    extends: [tseslint.configs.recommended],
  },
  astro.configs.recommended,
  {
    files: ["**/*.astro"],
    plugins: { "better-tailwindcss": betterTailwindcss },
    settings: {
      "better-tailwindcss": { entryPoint: "src/styles/global.css" },
    },
    rules: { "better-tailwindcss/enforce-canonical-classes": "warn" },
  },
);
