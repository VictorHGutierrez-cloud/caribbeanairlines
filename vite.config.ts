import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { componentTagger } from "lovable-tagger";

/** GitHub Project Pages: https://victorhgutierrez-cloud.github.io/caribbeanairlines/ */
const repoBase = "/caribbeanairlines/";

/** Branch deploy (no Actions): Settings → Pages → main → /docs */
function githubPagesBranch() {
  return {
    name: "github-pages-branch",
    closeBundle() {
      const out = path.resolve(__dirname, "docs");
      fs.writeFileSync(path.join(out, ".nojekyll"), "");
      fs.copyFileSync(path.join(out, "index.html"), path.join(out, "404.html"));
    },
  };
}

export default defineConfig(({ mode }) => ({
  base: repoBase,
  build: {
    outDir: "docs",
    emptyOutDir: true,
  },
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), githubPagesBranch(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
