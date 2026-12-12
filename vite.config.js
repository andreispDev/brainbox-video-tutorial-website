import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import channelHandler from "./api/channel.js";

// Set this to the live address (no trailing slash). It fills in the share tags,
// robots.txt and sitemap.xml at build time.
const SITE_URL = "https://brainbox-reviewer.vercel.app";

/** Adds SITE_URL to index.html, writes robots.txt + sitemap.xml, and a noindex 404.html. */
function siteFiles() {
  return {
    name: "site-files",
    transformIndexHtml: (html) => html.replaceAll("%SITE_URL%", SITE_URL),
    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
      });
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${SITE_URL}/</loc><changefreq>weekly</changefreq></url>
</urlset>
`,
      });
    },
    // Static hosts (Vercel, Netlify, GitHub Pages) serve 404.html for unknown paths.
    // It is the app itself, which shows its "not on our shelves" page.
    writeBundle(options) {
      const html = readFileSync(join(options.dir, "index.html"), "utf8");
      writeFileSync(
        join(options.dir, "404.html"),
        html.replace("<head>", '<head>\n  <meta name="robots" content="noindex" />'),
      );
    },
  };
}

/** Runs the Vercel function in /api/channel during `npm run dev` too. */
function devApi() {
  return {
    name: "dev-api",
    configureServer(server) {
      server.middlewares.use("/api/channel", (req, res) => channelHandler(req, res));
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), siteFiles(), devApi()],
});
