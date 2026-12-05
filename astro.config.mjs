// @ts-check
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://cjjoel.github.io",
  base: "/tic-tac-toe/",
  vite: {
    plugins: [tailwindcss()],
  },
});
