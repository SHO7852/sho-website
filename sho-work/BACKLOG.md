# SHO Website Improvement Backlog

## Open Items

17. ~~**Add theme-color meta tag to all pages** — Missing `<meta name="theme-color" content="#0f172a">` (ink-950) for mobile browser UI theming. Provable: `curl -s https://sho-business-website.sahihaioye7852.workers.dev/ | grep -c 'theme-color'` returns 0 (same for /services, /contact, /news).~~ ✓ Done

17. **Add autocomplete attributes to contact form inputs** — Form inputs for name, email, company, message lack `autocomplete` attributes for browser autofill. Provable: `curl -s https://sho-business-website.sahihaioye7852.workers.dev/contact | grep -c 'autocomplete='` returns 0. ✓ Done

18. **Optimize robots.txt crawl-delay from 10s to 5s** — Current `Crawl-delay: 10` is aggressive; 5s is more standard and allows faster indexing. Provable: `curl -s https://sho-business-website.sahihaioye7852.workers.dev/robots.txt | grep -c 'Crawl-delay: 5'` returns 0. ✓ Done

19. **Add JSON-LD Organization structured data to all pages** — No `application/ld+json` script tags present for Organization/WebSite schema. Provable: `curl -s https://sho-business-website.sahihaioye7852.workers.dev/ | grep -c 'application/ld+json'` returns 0 (same for /services, /contact, /news). ✓ Done

20. **Add honeypot field to contact form for spam protection** — Form lacks a hidden honeypot input to catch bots. Provable: `curl -s https://sho-business-website.sahihaioye7852.workers.dev/contact | grep -c 'name=\"honeypot\"'` returns 0. ✓ Done

19. ~~**Add datetime attribute to news page time elements** — `<time>` elements on `/news` show human-readable dates but lack machine-readable `datetime` attribute (ISO 8601). Provable: `curl -s https://sho-business-website.sahihaioye7852.workers.dev/news | grep -c 'time.*datetime='` returns 0.~~ ✓ Done

## Done

1. **Add sitemap.xml** — Created `public/sitemap.xml` with all pages (/, /services, /contact, /news).

2. **Add favicon.ico** — Created `public/favicon.ico` with SHO branding.

3. **Add favicon.svg** — Created `public/favicon.svg` and linked in `Layout.astro`.

4. **Add apple-touch-icon.png** — Created `public/apple-touch-icon.png` and linked in `Layout.astro`.

5. **Add og:image:width and og:image:height meta tags** — Added `1200`/`630` dimensions to all pages via `Layout.astro` for proper Open Graph image rendering. Provable: `curl -s https://sho-business-website.sahihaioye7852.workers.dev/ | grep -c 'og:image:width'` returns 1 (same for /services, /contact, /news).

## Lessons