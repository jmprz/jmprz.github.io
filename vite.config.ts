import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { resolve, relative, join } from "node:path";

// Preserve legacy originals locally without publishing unreviewed screenshots.
export default defineConfig(({ command }) => ({
  publicDir: command === "build" ? false : "public",
  plugins: [
    react(),
    {
      name: "reviewed-public-assets",
      apply: "build",
      generateBundle() {
        const publicRoot = resolve("public");
        const include = (path: string) => {
          if (!existsSync(path)) return;
          for (const entry of readdirSync(path, { withFileTypes: true })) {
            const file = join(path, entry.name);
            // Keep source PNGs intact locally; publish optimized project previews only.
            if (
              path === resolve("public/images/projects") &&
              /\.png$/i.test(entry.name)
            )
              continue;
            if (entry.isDirectory()) include(file);
            else if (/\.(webp|png|jpg|jpeg|svg)$/i.test(entry.name)) {
              this.emitFile({
                type: "asset",
                fileName: relative(publicRoot, file).replaceAll("\\", "/"),
                source: readFileSync(file),
              });
            }
          }
        };
        include(resolve("public/images"));
        for (const file of ["favicon.svg", "robots.txt"]) {
          this.emitFile({
            type: "asset",
            fileName: file,
            source: readFileSync(resolve(publicRoot, file)),
          });
        }
      },
    },
  ],
  base: "/",
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    css: false,
  },
}));
