import { getCollection } from 'astro:content';

export async function GET(context) {
  const news = await getCollection('news');
  news.sort((a, b) => new Date(b.data.date).getTime() - new Date(a.data.date).getTime());

  const site = (context.site || new URL('https://sho-business-website.sahihaioye7852.workers.dev')).toString();
  const siteNoSlash = site.endsWith('/') ? site.slice(0, -1) : site;
  const lastBuildDate = new Date().toUTCString();

  const itemsXml = news.map((article) => {
    const pubDate = new Date(article.data.date).toUTCString();
    const categories = (article.data.tags || []).map(tag => `<category>${tag}</category>`).join('');
    return `
    <item>
      <title><![CDATA[${article.data.title}]]></title>
      <description><![CDATA[${article.data.summary}]]></description>
      <link>${article.data.url}</link>
      <guid isPermaLink="true">${article.data.url}</guid>
      <pubDate>${pubDate}</pubDate>
      <author>SHO</author>
      <dc:creator>SHO</dc:creator>
      ${categories}
    </item>`;
  }).join('');

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>SHO News &amp; Insights</title>
    <description>Daily automated research, AI-powered summaries, and industry updates on business automation, AI agents, and digital solutions.</description>
    <link>${siteNoSlash}</link>
    <atom:link href="${siteNoSlash}/feed.xml" rel="self" type="application/rss+xml" />
    <language>en</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <ttl>60</ttl>
    <generator>Astro</generator>
    <copyright>© ${new Date().getFullYear()} SHO. All rights reserved.</copyright>
    <docs>http://blogs.law.harvard.edu/tech/rss</docs>
    <image>
      <url>${siteNoSlash}/apple-touch-icon.png</url>
      <title>SHO News &amp; Insights</title>
      <link>${siteNoSlash}</link>
      <width>180</width>
      <height>180</height>
    </image>
    ${itemsXml}
  </channel>
</rss>`;

  return new Response(rssXml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}