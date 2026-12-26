
import fs from 'fs';
import path from 'path';

// Treatment pages are the top-level keys of TREATMENT_DETAILS
const treatments = fs.readFileSync(path.join(process.cwd(), 'treatments.ts'), 'utf8');
const treatmentRoutes = [...treatments.matchAll(/^  '([a-z-]+)': \{$/gm)].map(match => `/treatments/${match[1]}`);

const baseUrl = 'https://loftybeautyparlor.com';
const staticRoutes = [
    '',
    '/services',
    '/about',
    '/gallery',
    '/contact',
    '/booking',
    '/ai-consultant',
    ...treatmentRoutes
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
