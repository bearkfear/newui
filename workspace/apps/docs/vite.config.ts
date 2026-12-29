import { solidStart } from "@solidjs/start/config";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";
import uiPackage from "../../pkgs/ui/package.json" with { type: "json" };

export default defineConfig(({ mode }) => ({
  define: {
    __NEWUI_VERSION__: JSON.stringify(uiPackage.version),
  },
  resolve: { dedupe: ["@solidjs/router", "solid-js"] },
  plugins: [
    solidStart(),
    mode === "vercel" &&
      nitro({ preset: "vercel", vercel: { functions: { runtime: "nodejs24.x" } } }),
  ],
}));
