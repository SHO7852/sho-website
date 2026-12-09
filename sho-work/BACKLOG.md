# SHO Website Improvement Backlog

## Open Items

5. ~~**Create custom 404 page** — `/404` returns 404 (generic). Create `src/pages/404.astro` with a helpful 404 page.~~ ✓ Done (commit 3e24e45)

6. **Add Open Graph tags to all pages** — No `og:title`, `og:description`, `og:image`, `og:url`, `og:type` on any page. Add to `Layout.astro` with page-specific values.

7. **Add Twitter Card tags to all pages** — No `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image` on any page. Add to `Layout.astro`.

8. **Fix duplicate meta descriptions** — All pages share "SHO - Business automation, AI agents, and digital solutions". Make each page-specific in Layout.astro.

9. ~~**Update robots.txt with sitemap reference** — Current robots.txt exists but doesn't reference sitemap.xml. Add `Sitemap: https://sho-business-website.sahihaioye7852.workers.dev/sitemap.xml`.~~ ✓ Done

10. ~~**Fix /services page uses old design** — Live `/services` shows old "card" classes, "surface-950", "brand-600", "green-600", "purple-600" colors. Needs to match current design system.~~ ✓ Done

## Done

1. **Add sitemap.xml** — Created `public/sitemap.xml` with all pages (/, /services, /contact, /news).

2. **Add favicon.ico** — Created `public/favicon.ico` with SHO branding.

3. **Add favicon.svg** — Created `public/favicon.svg` and linked in `Layout.astro`.

4. **Add apple-touch-icon.png** — Created `public/apple-touch-icon.png` and linked in `Layout.astro`.

## Done

## Lessons