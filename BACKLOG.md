# BACKLOG

## Open Items

- [x] Add Open Graph and Twitter Card meta tags to all pages (verify with `curl -s https://sho-business-website.sahihaioye7852.workers.dev/ | grep -i "og:\|twitter:"`)
- [ ] Create custom branded 404 page matching site design (verify with `curl -s https://sho-business-website.sahihaioye7852.workers.dev/nonexistent-page | grep -c "SHO"`)
- [ ] Update robots.txt with sitemap reference and standard directives (verify with `curl -s https://sho-business-website.sahihaioye7852.workers.dev/robots.txt | grep -i sitemap`)

## Lessons

- 2026-12-09: Added Open Graph and Twitter Card meta tags to all pages via Layout.astro. Each page now passes its own title and description. Created og-default.svg in public/ for default social sharing image. Verified all 4 pages (/, /services, /contact, /news) return 200 with proper OG tags.
