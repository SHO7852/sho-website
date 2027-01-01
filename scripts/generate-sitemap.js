#!/usr/bin/env node
// Generate dynamic sitemap.xml with actual content dates
// Runs after astro build

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const siteUrl = 'https://sho-business-website.sahihaioye7852.workers.dev';
const distDir = path.join(__dirname, '../dist');
const contentDir = path.join(__dirname, '../src/content/news');

// Actual content modification dates (from git history)
// These should be updated only when page content actually changes
const pageLastmod = {
  '/': '2026-12-10',
  '/services': '2026-12-11',
  '/contact': '2026-12-11',
};

// Read all news markdown files and extract dates
function getNewsDates() {
  const files = fs.readdirSync(contentDir).filter(f => f.endsWith('.md'));
  const dates = [];

  for (const file of files) {
    const content = fs.readFileSync(path.join(contentDir, file), 'utf-8');
    const match = content.match(/^date:\s*['"]?(\d{4}-\d{2}-\d{2})['"]?/m);
    if (match) {
      dates.push(match[1]);
    }
  }

  return dates;
}

// Get the latest date from news, or fallback
function getLatestNewsDate(newsDates) {
  if (newsDates.length === 0) {
    return pageLastmod['/']; // Fallback to home page date
  }
  return newsDates.sort().reverse()[0]; // Latest date
}

// Generate sitemap XML
function generateSitemap(latestNewsDate) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
    <lastmod>${pageLastmod['/']}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${siteUrl}/services</loc>
    <lastmod>${pageLastmod['/services']}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${siteUrl}/contact</loc>
    <lastmod>${pageLastmod['/contact']}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${siteUrl}/news</loc>
    <lastmod>${latestNewsDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>${siteUrl}/feed.xml</loc>
    <lastmod>${latestNewsDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.5</priority>
  </url>
  <url>
    <loc>${siteUrl}/feed.atom</loc>
    <lastmod>${latestNewsDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.5</priority>
  </url>
  <url>
    <loc>${siteUrl}/feed.json</loc>
    <lastmod>${latestNewsDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.5</priority>
  </url>
</urlset>`;
}

// Main
const newsDates = getNewsDates();
const latestNewsDate = getLatestNewsDate(newsDates);
const sitemap = generateSitemap(latestNewsDate);

const outputPath = path.join(distDir, 'sitemap.xml');
fs.writeFileSync(outputPath, sitemap);

console.log(`Generated sitemap.xml with latest news date: ${latestNewsDate}`);
console.log(`News dates found: ${newsDates.join(', ') || 'none'}`);
console.log(`Page lastmod dates: ${JSON.stringify(pageLastmod)}`);