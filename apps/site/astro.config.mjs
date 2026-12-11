import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

/** A sitemap address without its trailing slash, except the English home (the Spanish home is /es). */
const bare = (u) => (new URL(u).pathname === "/" ? u : u.replace(/\/$/, ""));

export default defineConfig({
  site: "https://sarvvis.ai",
  output: "static",
  trailingSlash: "ignore",
  build: { format: "directory" },
  i18n: { defaultLocale: "en", locales: ["en", "es"], routing: { prefixDefaultLocale: false } },
  integrations: [
    sitemap({
      // The 404 pages have no address of their own, so they never enter the sitemap.
      filter: (page) => !/\/404\/?$/.test(page),
      i18n: { defaultLocale: "en", locales: { en: "en-US", es: "es-US" } },
      // The same addresses the pages give as canonical and the site's own links use: no trailing slash, except the
      // English home "/".
      serialize: (item) => ({ ...item, url: bare(item.url), links: item.links?.map((l) => ({ ...l, url: bare(l.url) })) }),
    }),
  ],
  // Astro needs its own copy of the cookie package; bundling it makes the build resolve that copy and never an older one.
  vite: { environments: { prerender: { resolve: { noExternal: ["cookie"] } } } },
});
