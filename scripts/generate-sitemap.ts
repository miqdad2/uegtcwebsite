import fs from 'fs';
import path from 'path';
import { products } from '../src/data/products';
import { solutions } from '../src/data/solutions';

const BASE_URL = 'https://uegtc.com';

const staticPages = [
    '',
    '/about',
    '/products',
    '/solutions',
    '/projects',
    '/partners',
    '/contact',
];

const generateSitemap = () => {
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${staticPages
            .map((route) => {
                return `
  <url>
    <loc>${BASE_URL}${route}</loc>
    <changefreq>weekly</changefreq>
    <priority>${route === '' ? '1.0' : '0.8'}</priority>
  </url>`;
            })
            .join('')}
  ${products
            .map((product) => {
                return `
  <url>
    <loc>${BASE_URL}/products/${product.slug}</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`;
            })
            .join('')}
  ${solutions
            .map((solution) => {
                return `
  <url>
    <loc>${BASE_URL}/solutions/${solution.slug}</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`;
            })
            .join('')}
</urlset>`;

    const publicDir = path.resolve(process.cwd(), 'public');
    // Ensure public dir exists
    if (!fs.existsSync(publicDir)) {
        fs.mkdirSync(publicDir);
    }

    fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), xml.trim());
    console.log('✅ Sitemap generated successfully at public/sitemap.xml');
};

generateSitemap();
