# SHO Website Improvement Backlog

## Open Items

21. ~~**Add `rel="preload"` for Google Fonts CSS** — Google Fonts stylesheet loads without preload hint. Provable: `curl -s https://sho-business-website.sahihaioye7852.workers.dev/ | grep -c 'rel="preload".*fonts.googleapis.com'` returns 0 (same for /services, /contact, /news).~~ ✓ Done

22. ~~**Add `meta name="robots" content="index, follow"` to all pages** — No robots meta tag present; robots.txt handles crawling but page-level directive is recommended. Provable: `curl -s https://sho-business-website.sahihaioye7852.workers.dev/ | grep -c 'name="robots"'` returns 0 (same for /services, /contact, /news).~~ ✓ Done

23. ~~**Add `rel="preload" as="image"` for OG images** — Open Graph images referenced but not preloaded. Provable: `curl -s https://sho-business-website.sahihaioye7852.workers.dev/ | grep -c 'rel="preload".*as="image"'` returns 0 (same for /services, /contact, /news, /404).~~ ✓ Done

## Done

1. **Add sitemap.xml** — Created `public/sitemap.xml` with all pages (/, /services, /contact, /news).

2. **Add favicon.ico** — Created `public/favicon.ico` with SHO branding.

3. **Add favicon.svg** — Created `public/favicon.svg` and linked in `Layout.astro`.

4. **Add apple-touch-icon.png** — Created `public/apple-touch-icon.png` and linked in `Layout.astro`.

5. **Add og:image:width and og:image:height meta tags** — Added `1200`/`630` dimensions to all pages via `Layout.astro` for proper Open Graph image rendering. Provable: `curl -s https://sho-business-website.sahihaioye7852.workers.dev/ | grep -c 'og:image:width'` returns 1 (same for /services, /contact, /news).

## Lessons