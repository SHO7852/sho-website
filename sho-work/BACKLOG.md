# SHO Website Improvement Backlog

## Open Items

24. **Fix 404 page robots meta tag** — 404 page has `meta name="robots" content="index, follow"` but should be `noindex, follow` to prevent search engines from indexing error pages. Provable: `curl -s https://sho-business-website.sahihaioye7852.workers.dev/404 | grep -c 'name="robots".*noindex'` returns 0 before fix, 1 after.

## Done

1. **Add sitemap.xml** — Created `public/sitemap.xml` with all pages (/, /services, /contact, /news).

2. **Add favicon.ico** — Created `public/favicon.ico` with SHO branding.

3. **Add favicon.svg** — Created `public/favicon.svg` and linked in `Layout.astro`.

4. **Add apple-touch-icon.png** — Created `public/apple-touch-icon.png` and linked in `Layout.astro`.

5. **Add og:image:width and og:image:height meta tags** — Added `1200`/`630` dimensions to all pages via `Layout.astro` for proper Open Graph image rendering. Provable: `curl -s https://sho-business-website.sahihaioye7852.workers.dev/ | grep -c 'og:image:width'` returns 1 (same for /services, /contact, /news).

21. ~~**Add `rel="preload"` for Google Fonts CSS** — Google Fonts stylesheet loads without preload hint. Provable: `curl -s https://sho-business-website.sahihaioye7852.workers.dev/ | grep -c 'rel="preload".*fonts.googleapis.com'` returns 0 (same for /services, /contact, /news).~~ ✓ Done

22. ~~**Add `meta name="robots" content="index, follow"` to all pages** — No robots meta tag present; robots.txt handles crawling but page-level directive is recommended. Provable: `curl -s https://sho-business-website.sahihaioye7852.workers.dev/ | grep -c 'name="robots"'` returns 0 (same for /services, /contact, /news).~~ ✓ Done

23. ~~**Add `rel="preload" as="image"` for OG images** — Open Graph images referenced but not preloaded. Provable: `curl -s https://sho-business-website.sahihaioye7852.workers.dev/ | grep -c 'rel="preload".*as="image"'` returns 0 (same for /services, /contact, /news, /404).~~ ✓ Done

## Open Items

25. ~~**Add `rel="dns-prefetch"` for Google Fonts domains** — Layout uses `rel="preconnect"` for `fonts.googleapis.com` and `fonts.gstatic.com` but lacks `rel="dns-prefetch"` as a fallback for older browsers. Provable: `curl -s https://sho-business-website.sahihaioye7852.workers.dev/ | grep -c 'rel="dns-prefetch".*fonts.googleapis.com'` returns 0 before fix, 1 after.~~ ✓ Done

26. **Add `rel="preload" as="image"` for favicon.svg** — Favicon is linked but not preloaded. Provable: `curl -s https://sho-business-website.sahihaioye7852.workers.dev/ | grep -c 'rel="preload".*as="image".*favicon.svg'` returns 0 before fix, 1 after.

27. ~~**Add Service structured data (JSON-LD) to /services page** — Page only has Organization schema; adding Service schema for each of the three services improves SEO. Provable: `curl -s https://sho-business-website.sahihaioye7852.workers.dev/services | grep -c '"@type".*"Service"'` returns 0 before fix, 3 after (one per service).~~ ✓ Done

## Open Items

28. ~~**Remove duplicate Organization schema from /services page** — services.astro adds its own Organization schema in @graph while Layout.astro also adds one, creating a duplicate. Provable: `curl -s https://sho-business-website.sahihaioye7852.workers.dev/services | grep -c '"@type":"Organization"'` returns 2 before fix, 1 after.~~ ✓ Done

29. **Update sitemap.xml lastmod dates to current build date** — sitemap.xml shows hardcoded dates (2026-12-11, 2026-12-07) instead of actual page modification dates. Provable: `curl -s https://sho-business-website.sahihaioye7852.workers.dev/sitemap.xml | grep -c '2026-12-11'` returns 3 before fix (home, services, contact), should reflect actual content dates.

30. **Add `rel="preload" as="image"` for OG images on all pages** — OG images are referenced but not preloaded on home, services, contact, news pages. Provable: `curl -s https://sho-business-website.sahihaioye7852.workers.dev/ | grep -c 'rel="preload".*as="image".*og-home.svg'` returns 1 before fix, 1 after (but check all 4 pages).

## Lessons