# SHO Website Improvement Backlog

## Open Items

2. **Add favicon.ico** — `/favicon.ico` returns 404. Add a favicon to `public/favicon.ico`.

3. **Add favicon.svg** — `/favicon.svg` returns 404. Add an SVG favicon to `public/favicon.svg` for modern browsers.

4. **Add apple-touch-icon.png** — `/apple-touch-icon.png` returns 404. Add Apple touch icon to `public/apple-touch-icon.png`.

5. **Create custom 404 page** — `/404` returns 404 (generic). Create `src/pages/404.astro` with a helpful 404 page.

6. **Add Open Graph tags to all pages** — No `og:title`, `og:description`, `og:image`, `og:url`, `og:type` on any page. Add to `Layout.astro` with page-specific values.

7. **Add Twitter Card tags to all pages** — No `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image` on any page. Add to `Layout.astro`.

8. **Fix duplicate meta descriptions** — All pages share "SHO - Business automation, AI agents, and digital solutions". Make each page-specific in Layout.astro.

9. **Update robots.txt with sitemap reference** — Current robots.txt exists but doesn't reference sitemap.xml. Add `Sitemap: https://sho-business-website.sahihaioye7852.workers.dev/sitemap.xml`.

10. **Fix /services page uses old design** — Live `/services` shows old "card" classes, "surface-950", "brand-600", "green-600", "purple-600" colors. Needs to match current design system.

## Done

1. **Add sitemap.xml** — Created `public/sitemap.xml` with all pages (/, /services, /contact, /news).

2. **Add favicon.ico** — `/favicon.ico` returns 404. Add a favicon to `public/favicon.ico`.

3. **Add favicon.svg** — `/favicon.svg` returns 404. Add an SVG favicon to `public/favicon.svg` for modern browsers.

4. **Add apple-touch-icon.png** — `/apple-touch-icon.png` returns 404. Add Apple touch icon to `public/apple-touch-icon.png`.

5. **Create custom 404 page** — `/404` returns 404 (generic). Create `src/pages/404.astro` with a helpful 404 page.

6. **Add Open Graph tags to all pages** — No `og:title`, `og:description`, `og:image`, `og:url`, `og:type` on any page. Add to `Layout.astro` with page-specific values.

7. **Add Twitter Card tags to all pages** — No `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image` on any page. Add to `Layout.astro`.

8. **Fix duplicate meta descriptions** — All pages share "SHO - Business automation, AI agents, and digital solutions". Make each page-specific in Layout.astro.

9. **Update robots.txt with sitemap reference** — Current robots.txt exists but doesn't reference sitemap.xml. Add `Sitemap: https://sho-business-website.sahihaioye7852.workers.dev/sitemap.xml`.

10. **Fix /services page uses old design** — Live `/services` shows old "card" classes, "surface-950", "brand-600", "green-600", "purple-600" colors. Needs to match current design system.

## Done

## Lessons