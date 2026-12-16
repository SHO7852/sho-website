import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const news = await getCollection('news');
  news.sort((a, b) => new Date(b.data.date).getTime() - new Date(a.data.date).getTime());

  return rss({
    title: 'SHO News & Insights',
    description: 'Daily automated research, AI-powered summaries, and industry updates on business automation, AI agents, and digital solutions.',
    site: context.site,
    items: news.map((article) => ({
      title: article.data.title,
      description: article.data.summary,
      link: article.data.url,
      pubDate: new Date(article.data.date),
      guid: article.data.url,
      categories: article.data.tags || [],
    })),
    customData: `<language>en-IN</language>
<lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
<atom:link href="${context.site}feed.xml" rel="self" type="application/rss+xml" />`,
  });
}