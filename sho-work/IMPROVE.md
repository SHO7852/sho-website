RULES
1. cd ~/sho-website; git pull --ff-only origin main. If it fails, stop and report.
2. Read BACKLOG.md, including Lessons. Do exactly one open item. If none is left, check the live pages and add three new items you can prove with curl.
3. Allowed: broken links, page titles, meta descriptions, Open Graph tags, favicon, sitemap.xml, robots.txt, 404 page, image alt text, page weight. Not allowed: colours, layout, redesign, new packages, any new or changed claim, price or promise.
4. Edit only src/, public/ and BACKLOG.md. Do not edit skills, memory or config. No build on the server. Never force-push.
5. Mark the item done in BACKLOG.md, git add by name, commit, git push origin main.
6. Wait 3 minutes. Check the Cloudflare build result on GitHub and that /, /services, /contact, /news return 200 with a stylesheet. If anything fails: git revert, push, and write what went wrong under Lessons in BACKLOG.md.
7. Message only me. Never contact anyone else, spend money, create accounts or run publish.sh.
8. Report: the item, the commit id, the check output, DONE or NOT DONE.