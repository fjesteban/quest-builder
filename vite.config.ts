import { constants } from "node:fs";
import { access, copyFile } from "node:fs/promises";
import { join, resolve } from "node:path";

// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, cloudflare (build-only),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... } }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { nitro } from "nitro/vite";
import type { Plugin, ResolvedConfig } from "vite";

const isVercelBuild = process.env.VERCEL === "1";

function tanstackPreviewCompatPlugin(): Plugin {
  let config: ResolvedConfig | undefined;

  return {
    name: "tanstack-preview-compat",
    apply: "build",
    configResolved(resolvedConfig) {
      config = resolvedConfig;
    },
    async closeBundle() {
      if (!config) return;

      const serverOutDir =
        config.environments?.ssr?.build?.outDir ?? join(config.build.outDir, "server");
      const resolvedServerOutDir = resolve(config.root, serverOutDir);
      const builtIndexPath = join(resolvedServerOutDir, "index.js");
      const previewEntryPath = join(resolvedServerOutDir, "server.js");

      try {
        await access(builtIndexPath, constants.F_OK);
      } catch {
        return;
      }

      await copyFile(builtIndexPath, previewEntryPath);
    },
  };
}

// Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
// @cloudflare/vite-plugin builds from this — wrangler.jsonc main alone is insufficient.
export default defineConfig({
  cloudflare: !isVercelBuild,
  tanstackStart: isVercelBuild
    ? {}
    : {
        server: { entry: "server" },
      },
  vite: {
    plugins: [
      ...(isVercelBuild ? [nitro()] : []),
      ...(!isVercelBuild ? [tanstackPreviewCompatPlugin()] : []),
    ],
  },
});
