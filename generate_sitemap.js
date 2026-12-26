
import fs from 'fs';
import path from 'path';

// Only list URLs that really open: treatments have no pages of their own yet.
const baseUrl = 'https://loftybeautyparlor.com';
const staticRoutes = [
    '',
    '/services',
    '/about',
    '/gallery',
    '/contact',
    '/booking',
    '/ai-consultant'
];

let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

// Static Routes
staticRoutes.forEach(route => {
    sitemap += `
  <url>
    <loc>${baseUrl}${route}</loc>
    <changefreq>weekly</changefreq>
    <priority>${route === '' ? '1.0' : '0.8'}</priority>
  </url>`;
});

sitemap += `
</urlset>`;

fs.writeFileSync(path.join(process.cwd(), 'public', 'sitemap.xml'), sitemap);
console.log(`Generated sitemap.xml with ${staticRoutes.length} URLs.`);
