import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Post-process: strip type="module" + crossorigin so the single-file build
// also works when double-clicked via file:// (Chrome/Safari block file:// modules).
function fileProtocolFix() {
  return {
    name: "file-protocol-fix",
    async closeBundle() {
      const fs = await import("fs");
      const p = path.join(__dirname, "dist", "index.html");
      try {
        if (!fs.existsSync(p)) return;
        let html = fs.readFileSync(p, "utf8");
        const orig = html;
        // type="module" is implicitly deferred; a plain <script> in <head> is not — add defer so
        // document.getElementById("root") exists when the bundle runs (otherwise blank black screen).
        html = html.replace('<script type="module" crossorigin>', "<script defer>");
        html = html.replace('<style rel="stylesheet" crossorigin>', "<style>");
        if (html !== orig) fs.writeFileSync(p, html);
      } catch {}
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile(), fileProtocolFix()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
