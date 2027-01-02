<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
    xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
    xmlns:sm="http://www.sitemaps.org/schemas/sitemap/0.9"
    xmlns:xhtml="http://www.w3.org/1999/xhtml"
    xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
    exclude-result-prefixes="sm xhtml image">
    
    <xsl:output method="html" encoding="UTF-8" indent="yes" doctype-system="about:legacy-compat"/>
    
    <xsl:template match="/">
        <html lang="en">
        <head>
            <meta charset="UTF-8"/>
            <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
            <title>SHO - Sitemap</title>
            <style>
                body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 1000px; margin: 0 auto; padding: 2rem; line-height: 1.6; color: #1e293b; background: #f8fafc; }
                h1 { color: #0f172a; border-bottom: 2px solid #f59e0b; padding-bottom: 0.5rem; margin-bottom: 1.5rem; }
                .meta { color: #64748b; font-size: 0.9rem; margin-bottom: 2rem; }
                table { width: 100%; border-collapse: collapse; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
                th, td { padding: 1rem; text-align: left; border-bottom: 1px solid #e2e8f0; }
                th { background: #0f172a; color: white; font-weight: 600; }
                tr:hover { background: #f8fafc; }
                tr:last-child td { border-bottom: none; }
                .url { font-family: monospace; font-size: 0.9rem; color: #0f172a; word-break: break-all; }
                .lastmod { color: #64748b; white-space: nowrap; }
                .changefreq { text-transform: capitalize; }
                .priority { text-align: center; }
                .images { font-size: 0.85rem; color: #475569; }
                .images div { margin: 0.25rem 0; }
                .hreflang { font-size: 0.85rem; color: #475569; }
                .hreflang span { display: inline-block; background: #eff6ff; color: #1e40af; padding: 0.125rem 0.5rem; border-radius: 9999px; margin: 0.125rem; font-size: 0.75rem; }
                footer { margin-top: 2rem; text-align: center; color: #94a3b8; font-size: 0.85rem; }
            </style>
        </head>
        <body>
            <h1>SHO — Sitemap</h1>
            <p class="meta">Last generated: <xsl:value-of select="//sm:urlset/sm:url[1]/sm:lastmod"/> | Total URLs: <xsl:value-of select="count(//sm:urlset/sm:url)"/></p>
            
            <table>
                <thead>
                    <tr>
                        <th>URL</th>
                        <th>Last Modified</th>
                        <th>Change Frequency</th>
                        <th>Priority</th>
                        <th>Images</th>
                        <th>Alternate Languages</th>
                    </tr>
                </thead>
                <tbody>
                    <xsl:for-each select="//sm:urlset/sm:url">
                        <tr>
                            <td><a class="url" href="{sm:loc}"><xsl:value-of select="sm:loc"/></a></td>
                            <td class="lastmod"><xsl:value-of select="sm:lastmod"/></td>
                            <td class="changefreq"><xsl:value-of select="sm:changefreq"/></td>
                            <td class="priority"><xsl:value-of select="sm:priority"/></td>
                            <td class="images">
                                <xsl:for-each select="image:image">
                                    <div>🖼 <xsl:value-of select="image:loc"/> — <xsl:value-of select="image:title"/></div>
                                </xsl:for-each>
                            </td>
                            <td class="hreflang">
                                <xsl:for-each select="xhtml:link[@rel='alternate']">
                                    <span hreflang="{@hreflang}"><xsl:value-of select="@hreflang"/></span>
                                </xsl:for-each>
                            </td>
                        </tr>
                    </xsl:for-each>
                </tbody>
            </table>
            
            <footer>
                <p>SHO — Business Automation, AI Agents &amp; Digital Solutions</p>
                <p><a href="https://sho-business-website.sahihaioye7852.workers.dev/" style="color: #f59e0b;">Visit Website</a></p>
            </footer>
        </body>
        </html>
    </xsl:template>
    
</xsl:stylesheet>