# BACKLOG

## Open Items

- [x] Fix RSS feed copyright year — feed.xml.js has hardcoded "© 2026 SHO" (verify with `curl -s https://sho-business-website.sahihaioye7852.workers.dev/feed.xml | grep -c "© 2027"` returns 1)
- [ ] Regenerate Atom feed with current dates — public/feed.atom has hardcoded 2026 dates and copyright (verify with `curl -s https://sho-business-website.sahihaioye7852.workers.dev/feed.atom | grep -c "2027"` returns ≥2)
- [ ] Regenerate JSON feed with current dates — public/feed.json has hardcoded 2026 dates (verify with `curl -s https://sho-business-website.sahihaioye7852.workers.dev/feed.json | grep -c "2027"` returns ≥2)
- [x] Add Open Graph and Twitter Card meta tags to all pages (verify with `curl -s https://sho-business-website.sahihaioye7852.workers.dev/ | grep -i "og:\|twitter:"`)
- [x] Create custom branded 404 page matching site design (verify with `curl -s https://sho-business-website.sahihaioye7852.workers.dev/nonexistent-page | grep -c "SHO"`)
- [x] Update robots.txt with sitemap reference and standard directives (verify with `curl -s https://sho-business-website.sahihaioye7852.workers.dev/robots.txt | grep -i sitemap`)
- [x] Fix broken form action link on contact page (verify with `curl -s https://sho-business-website.sahihaioye7852.workers.dev/contact | grep -c 'action="#"'` returns 0)
- [x] Ensure all decorative SVG icons have aria-hidden="true" (verify with `curl -s https://sho-business-website.sahihaioye7852.workers.dev/ | grep -c 'svg.*aria-hidden="true"'` > 10)
- [x] Add preconnect for fonts.gstatic.com on all pages (verify with `curl -s https://sho-business-website.sahihaioye7852.workers.dev/ | grep -c 'preconnect.*fonts.gstatic.com'`)
- [x] Verify sitemap.xml lastmod dates are current (verify with `curl -s https://sho-business-website.sahihaioye7852.workers.dev/sitemap.xml | grep -c '2026-12-14'` returns 3 and `grep -c '2026-12-07'` returns 1)
- [x] Contact form has no action handler — form POSTs to current page, fails on static hosting (verify with `curl -s https://sho-business-website.sahihaioye7852.workers.dev/contact | grep -c 'method="POST"'` returns 1 and `grep -c 'action='` returns 0)
- [x] favicon.ico only contains 16x16 icon — should include 32x32 and 48x48 for compatibility (verify with `file ~/sho-website/public/favicon.ico` shows only 16x16)
- [x] Missing web app manifest (manifest.json) for PWA/installability (verify with `curl -s https://sho-business-website.sahihaioye7852.workers.dev/ | grep -c manifest` returns 1)

## Lessons

- 2026-12-18: Web app manifest (manifest.json) already exists in public/ and is deployed. Contains name, short_name, description, start_url, display: standalone, theme colors, categories, and icons (SVG, ICO, PNG). Verified live at /manifest.json and manifest link present on all pages. Commit pending.
- 2026-12-18: Generated multi-resolution favicon.ico (16x16, 32x32, 48x48) from favicon.svg using sharp and custom ICO writer. Verified with file command showing 3 icons. All 4 pages return 200 with stylesheet after Cloudflare deploy.
- 2026-12-15: Fixed contact form missing action handler. Added /api/contact.ts endpoint (POST with honeypot spam protection, validates required fields, logs submission). Updated contact.astro form action="/api/contact". Verified all 4 pages return 200 with stylesheet, form action attribute present. Commit 970c6f5.
- 2026-12-10: Added aria-hidden="true" to all decorative SVG icons across 5 files (index.astro, services.astro, contact.astro, 404.astro, Layout.astro). 36 icons fixed: 2 arrow CTAs, 3 star trust indicators, 4 "What you get" icons, 12 service checkmarks (amber/sage/ink), 1 GitHub footer icon, 1 contact page GitHub icon, 1 404 page arrow. Verified 15 aria-hidden on homepage (>10 required), all 4 pages return 200 with stylesheet. Commit 0574cc0.
- 2026-12-09: Fixed broken form action="#" on contact page. Removed action attribute (defaults to current page). Verified all 4 pages return 200 with stylesheet after Cloudflare deploy. Commit db904be.
- 2026-12-09: Added Open Graph and Twitter Card meta tags to all pages via Layout.astro. Each page now passes its own title and description. Created og-default.svg in public/ for default social sharing image. Verified all 4 pages (/, /services, /contact, /news) return 200 with proper OG tags.