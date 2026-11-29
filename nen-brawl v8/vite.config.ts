import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Post-process: make the single-file build work via file:// and avoid
// the blank-screen race where the bundle runs before #root exists.
// vite-plugin-singlefile inlines <script type="module"> into <head>;
// type=module is implicitly defer + blocked on file:// in Chrome/Safari.
// We strip the module type and MOVE the script to after #root so it
// always runs after the DOM — defer alone is not reliable on file://.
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
        html = html.replace('<script type="module" crossorigin>', "<script>");
        html = html.replace('<style rel="stylesheet" crossorigin>', "<style>");
        // Move inlined script from <head> to after #root so createRoot always finds it.
        // Current layout: <head> <script>…</script> <style>…</style> </head> <body><div id="root"></div> </body>
        // Desired:        <head> <style>…</style> </head> <body><div id="root"></div> <script>…</script> </body>
        const s0 = html.indexOf("<script>");
        if (s0 !== -1) {
          const s1 = html.indexOf("</script>", s0) + "</script>".length;
          const script = html.slice(s0, s1);
          const without = html.slice(0, s0) + html.slice(s1);
          html = without.replace("</body>", script + "</body>");
        }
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
