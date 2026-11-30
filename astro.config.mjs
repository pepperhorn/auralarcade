import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://auralarcade.creativeranges.org",
  integrations: [react(), sitemap()],
  output: "static",
  devToolbar: { enabled: false }
});
