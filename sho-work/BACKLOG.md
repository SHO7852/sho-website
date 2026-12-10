# SHO Website Improvement Backlog

## Open Items

14. ~~**Fix /news page design inconsistency** — The `/news` page uses gray/blue theme (`bg-white`, `text-gray-900`, `border-gray-200`, `text-blue-600`) instead of the site's ink design system (`bg-ink-50`, `text-ink-900`, `border-ink-200`, `text-amber-600`). Provable: `curl -s https://sho-business-website.sahihaioye7852.workers.dev/news | grep -c 'text-gray-'` returns > 0; same command on `/`, `/services`, `/contact` returns 0.~~ ✓ Done

15. ~~**Add aria-labelledby to /news and /contact main sections** — The main `<section>` on `/news` and `/contact` lacks `aria-labelledby` linking to its heading. Other pages (`/services`, FAQ, process, CTA sections) have it. Provable: `curl -s <url> | grep -c 'section.*aria-labelledby'` returns 0 for `/news` and `/contact` but > 0 for `/services`.~~ ✓ Done

16. ~~**Make sitemap.xml lastmod dates dynamic** — The `sitemap.xml` has static `lastmod` dates (2026-12-09) that don't reflect actual content updates (news articles show 7 Dec 2026). Provable: `curl -s https://sho-business-website.sahihaioye7852.workers.dev/sitemap.xml | grep lastmod` shows fixed dates; news content has different dates.~~ ✓ Done

## Done

1. **Add sitemap.xml** — Created `public/sitemap.xml` with all pages (/, /services, /contact, /news).

2. **Add favicon.ico** — Created `public/favicon.ico` with SHO branding.

3. **Add favicon.svg** — Created `public/favicon.svg` and linked in `Layout.astro`.

4. **Add apple-touch-icon.png** — Created `public/apple-touch-icon.png` and linked in `Layout.astro`.

## Done

## Lessons